"""Genera gli audio MP3 di tutti i testi sloveni dell'app con una voce neurale.

Uso:  node scripts/list_texts.js > texts.json && python scripts/build_audio.py texts.json

Motori (variabile d'ambiente ENGINE):
  edge  (predefinito) - voci neurali Microsoft tramite la libreria edge-tts. Nessun account.
                        È un servizio non ufficiale: può smettere di funzionare.
  azure               - servizio ufficiale Azure Speech (piano gratuito: 500.000 caratteri al mese).
                        Richiede AZURE_KEY e AZURE_REGION.
Voce (VOICE): sl-SI-RokNeural (uomo, predefinita) oppure sl-SI-PetraNeural (donna).
Con Azure gratuito (F0) il limite è di 20 richieste al minuto: lo script si adegua da solo.
MAX_MINUTES: dopo questo tempo si ferma e salva quello che ha fatto (si riprende alla prossima esecuzione).
Velocità (RATE): es. "-10%" per parlare un po' più lentamente (predefinito).

Crea audio/<hash>.mp3 e audio/index.json. I file già presenti non vengono rigenerati,
quindi le esecuzioni successive creano solo l'audio dei testi nuovi.
"""
import asyncio, json, os, sys, time, unicodedata, urllib.error, urllib.request
from xml.sax.saxutils import escape

OUT = os.path.join(os.path.dirname(__file__), '..', 'audio')
VOICE = os.environ.get('VOICE', 'sl-SI-RokNeural')
RATE = os.environ.get('RATE', '-10%')
ENGINE = os.environ.get('ENGINE', 'edge')
MAX_MINUTES = float(os.environ.get('MAX_MINUTES', '330'))
START = time.time()


def fnv(s: str) -> str:
    """Stesso hash usato dall'app (FNV-1a 32 bit sul testo UTF-8 normalizzato)."""
    h = 0x811C9DC5
    for b in unicodedata.normalize('NFC', s).strip().encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return f'{h:08x}'


async def gen_edge(text, path):
    import edge_tts
    await edge_tts.Communicate(text, VOICE, rate=RATE).save(path)


def gen_azure(text, path):
    key, region = os.environ['AZURE_KEY'], os.environ.get('AZURE_REGION', 'westeurope')
    ssml = (f"<speak version='1.0' xml:lang='sl-SI'><voice name='{VOICE}'>"
            f"<prosody rate='{RATE}'>{escape(text)}</prosody></voice></speak>")
    req = urllib.request.Request(
        f'https://{region}.tts.speech.microsoft.com/cognitiveservices/v1', data=ssml.encode('utf-8'),
        headers={'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml',
                 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'slovenscina-app'})
    with urllib.request.urlopen(req, timeout=60) as r, open(path, 'wb') as f:
        f.write(r.read())


async def main(src):
    texts = json.load(open(src, encoding='utf-8'))
    os.makedirs(OUT, exist_ok=True)
    todo = [(t, os.path.join(OUT, fnv(t) + '.mp3')) for t in texts]
    if os.environ.get('FORCE') != '1':
        todo = [(t, p) for t, p in todo if not os.path.exists(p) or os.path.getsize(p) < 500]
    print(f'{len(texts)} testi, {len(todo)} da generare con {ENGINE} / {VOICE}')
    failed = []
    if ENGINE == 'azure':
        gap = 60 / 19  # piano gratuito: massimo 20 richieste al minuto
        for i, (t, p) in enumerate(todo):
            if time.time() - START > MAX_MINUTES * 60:
                print('Tempo massimo raggiunto: riavvia il workflow per continuare'); break
            t0 = time.time()
            for attempt in range(5):
                try:
                    gen_azure(t, p)
                    if os.path.getsize(p) < 500: raise RuntimeError('file vuoto')
                    break
                except urllib.error.HTTPError as e:
                    if os.path.exists(p): os.remove(p)
                    if e.code in (401, 403):
                        print('Chiave Azure non valida o regione sbagliata (AZURE_KEY / AZURE_REGION).'); sys.exit(1)
                    wait = int(e.headers.get('Retry-After') or 20) if e.code == 429 else 5
                    print(f'  attendo {wait}s (HTTP {e.code})'); time.sleep(wait)
                except Exception as e:
                    if os.path.exists(p): os.remove(p)
                    print('  riprovo:', e); time.sleep(5)
            else:
                failed.append(t); print('ERRORE', t)
            if (i + 1) % 100 == 0: print(f'  {i + 1}/{len(todo)}')
            time.sleep(max(0, gap - (time.time() - t0)))
        todo = []
    sem, done = asyncio.Semaphore(6), 0

    async def one(t, p):
        nonlocal done
        async with sem:
            for attempt in range(4):
                try:
                    if ENGINE == 'azure':
                        await asyncio.to_thread(gen_azure, t, p)
                    else:
                        await gen_edge(t, p)
                    if os.path.getsize(p) < 500:
                        raise RuntimeError('file vuoto')
                    break
                except Exception as e:
                    if os.path.exists(p):
                        os.remove(p)
                    if attempt == 3:
                        failed.append(t)
                        print('ERRORE', t, e)
                    await asyncio.sleep(2 * (attempt + 1))
            done += 1
            if done % 100 == 0:
                print(f'  {done}/{len(todo)}')

    await asyncio.gather(*(one(t, p) for t, p in todo))
    ok = sorted(fnv(t) for t in texts if os.path.exists(os.path.join(OUT, fnv(t) + '.mp3')))
    json.dump(ok, open(os.path.join(OUT, 'index.json'), 'w'), separators=(',', ':'))
    print(f'Fatto: {len(ok)} audio disponibili, {len(failed)} errori')
    if len(ok) == 0:
        sys.exit(1)


if __name__ == '__main__':
    asyncio.run(main(sys.argv[1] if len(sys.argv) > 1 else 'texts.json'))
