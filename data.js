/* Frasario, grammatica e dialoghi. Il vocabolario è in vocab.js. */
window.SLO_DATA = {
phraseGroups: [
{ id:"presentarsi", name:"Presentarsi", phrases:`
Kako ti je ime?|Come ti chiami?
Ime mi je Marco.|Mi chiamo Marco.
Me veseli.|Piacere.
Od kod si?|Di dove sei?
Sem iz Italije.|Sono italiano/a (vengo dall'Italia).
Kje živiš?|Dove vivi?
Živim v Trstu.|Vivo a Trieste.
Kako si?|Come stai?
Kako ste?|Come sta? (formale)
Dobro, hvala. In ti?|Bene, grazie. E tu?
Koliko si star?|Quanti anni hai?
Star sem trideset let.|Ho trent'anni. (uomo; donna: Stara sem)
Kaj delaš?|Che lavoro fai?
Sem študent.|Sono studente.` },
{ id:"capirsi", name:"Capirsi", phrases:`
Ne razumem.|Non capisco.
Govorite italijansko?|Parla italiano?
Govoriš angleško?|Parli inglese?
Malo govorim slovensko.|Parlo un po' di sloveno.
Učim se slovensko.|Sto imparando lo sloveno.
Lahko ponovite, prosim?|Può ripetere, per favore?
Počasneje, prosim.|Più lentamente, per favore.
Kaj pomeni ta beseda?|Cosa significa questa parola?
Kako se reče po slovensko?|Come si dice in sloveno?
Ne vem.|Non lo so.` },
{ id:"ristorante", name:"Al ristorante e al bar", phrases:`
Mizo za dva, prosim.|Un tavolo per due, per favore.
Jedilni list, prosim.|Il menù, per favore.
Kaj priporočate?|Cosa consiglia?
Rad bi kavo.|Vorrei un caffè. (uomo; donna: Rada bi)
Kozarec vode, prosim.|Un bicchiere d'acqua, per favore.
Še eno pivo, prosim.|Un'altra birra, per favore.
Sem vegetarijanec.|Sono vegetariano.
Dober tek!|Buon appetito!
Bilo je odlično.|Era ottimo.
Račun, prosim.|Il conto, per favore.
Lahko plačam s kartico?|Posso pagare con la carta?` },
{ id:"ingiro", name:"In giro e trasporti", phrases:`
Kje je postaja?|Dov'è la stazione?
Kje je stranišče?|Dov'è il bagno?
Kako pridem do centra?|Come arrivo in centro?
Je daleč?|È lontano?
Pojdite naravnost.|Vada dritto.
Zavijte levo.|Giri a sinistra.
Zavijte desno.|Giri a destra.
Eno vozovnico za Ljubljano, prosim.|Un biglietto per Lubiana, per favore.
Kdaj odpelje vlak?|Quando parte il treno?
Izgubil sem se.|Mi sono perso. (donna: Izgubila sem se)
Kje je najbližji bankomat?|Dov'è il bancomat più vicino?` },
{ id:"albergo", name:"In albergo", phrases:`
Imam rezervacijo.|Ho una prenotazione.
Ali imate prosto sobo?|Avete una camera libera?
Za koliko noči?|Per quante notti?
Za dve noči.|Per due notti.
Je zajtrk vključen?|La colazione è inclusa?
Kakšno je geslo za wifi?|Qual è la password del wifi?` },
{ id:"negozi", name:"Fare acquisti", phrases:`
Koliko stane?|Quanto costa?
Predrago je.|È troppo caro.
Samo gledam.|Sto solo guardando.
Imate kruh?|Avete del pane?
Vzamem to.|Prendo questo.
To je vse, hvala.|È tutto, grazie.` },
{ id:"emergenze", name:"Emergenze e salute", phrases:`
Na pomoč!|Aiuto!
Pokličite zdravnika!|Chiamate un medico!
Pokličite policijo!|Chiamate la polizia!
Slabo mi je.|Mi sento male.
Boli me glava.|Mi fa male la testa.
Kje je lekarna?|Dov'è la farmacia?
Potrebujem pomoč.|Ho bisogno di aiuto.` },
{ id:"chiacchiere", name:"Chiacchiere e auguri", phrases:`
Koliko je ura?|Che ore sono?
Ura je tri.|Sono le tre.
Kakšno je vreme?|Che tempo fa?
Danes je lepo vreme.|Oggi è bel tempo.
Dežuje.|Piove.
Se vidimo jutri!|Ci vediamo domani!
Rad te imam.|Ti voglio bene / Ti amo. (donna: Rada te imam)
Vse najboljše!|Tanti auguri!
Srečno!|Buona fortuna!
Vesel božič!|Buon Natale!
Srečno novo leto!|Felice anno nuovo!` }
],

grammar: [
{ id:"pronuncia", name:"Alfabeto e pronuncia", level:"A1", html:`
<p>Lo sloveno si legge <b>quasi sempre come si scrive</b>. L'alfabeto ha 25 lettere: niente <i>q, w, x, y</i>, ma ci sono tre lettere col "cappuccio" (strešica).</p>
<table class="g"><tr><th>Lettera</th><th>Suono</th><th>Esempio</th></tr>
<tr><td>č</td><td>come <i>ci</i> in "cena"</td><td>čaj (tè)</td></tr>
<tr><td>š</td><td>come <i>sc</i> in "scena"</td><td>šola (scuola)</td></tr>
<tr><td>ž</td><td>come la <i>j</i> francese di "jour"</td><td>žena (moglie)</td></tr>
<tr><td>c</td><td>sempre come <i>z</i> in "zio"</td><td>cesta (strada)</td></tr>
<tr><td>j</td><td>come <i>i</i> in "ieri"</td><td>jabolko (mela)</td></tr>
<tr><td>h</td><td>aspirata, come in tedesco "Bach"</td><td>hiša (casa)</td></tr>
<tr><td>g</td><td>sempre dura, come in "gatto"</td><td>gora (montagna)</td></tr>
<tr><td>s</td><td>sempre sorda, come in "sole"</td><td>sir (formaggio)</td></tr>
<tr><td>z</td><td>come <i>s</i> di "rosa"</td><td>zima (inverno)</td></tr>
<tr><td>v</td><td>a fine parola o prima di consonante suona circa come <i>u</i></td><td>avto ≈ "auto"</td></tr>
<tr><td>l</td><td>a fine parola spesso suona <i>u</i></td><td>videl ≈ "videu"</td></tr></table>
<p class="tip">L'accento cade in posizioni diverse e non si scrive: impara ogni parola ascoltandola. Le vocali <b>e</b> e <b>o</b> possono essere aperte o chiuse, come in italiano.</p>`,
quiz:[["Come si legge 'č' in 'čaj'?",["come ci in cena","come k","come z in zio"],0],["Come si pronuncia la 'c' in 'cesta'?",["come z in zio","come c in casa","come ci in cena"],0],["Quante lettere ha l'alfabeto sloveno?",["25","21","26"],0]]},

{ id:"pronomi", drill:"duale", name:"Pronomi e il duale", level:"A1", html:`
<p>Lo sloveno ha, oltre a singolare e plurale, il <b>duale</b>: una forma apposta per <b>due</b> persone o cose. È una delle poche lingue al mondo che lo usa ancora ogni giorno.</p>
<table class="g"><tr><th></th><th>Singolare</th><th>Duale (2)</th><th>Plurale (3+)</th></tr>
<tr><td>1ª</td><td>jaz (io)</td><td>midva (noi due, m.)<br>medve (f.)</td><td>mi (noi)</td></tr>
<tr><td>2ª</td><td>ti (tu)</td><td>vidva (voi due, m.)<br>vedve (f.)</td><td>vi (voi / Lei)</td></tr>
<tr><td>3ª</td><td>on, ona, ono</td><td>onadva (loro due, m.)<br>onidve (f.)</td><td>oni, one, ona</td></tr></table>
<p class="tip">Come in italiano, il pronome soggetto si omette spesso: <i>Govorim slovensko</i> = (io) parlo sloveno. Il <b>vi</b> si usa anche come forma di cortesia (Lei).</p>`,
quiz:[["Come si dice 'noi due' (due uomini)?",["midva","mi","vidva"],0],["Il pronome di cortesia (Lei) è…",["vi","ona","ti"],0],["'Ona' significa…",["lei","loro due","noi"],0]]},

{ id:"biti", drill:"coniuga", name:"Il verbo biti (essere)", level:"A1", html:`
<table class="g"><tr><th></th><th>Singolare</th><th>Duale</th><th>Plurale</th></tr>
<tr><td>1ª</td><td>sem</td><td>sva</td><td>smo</td></tr>
<tr><td>2ª</td><td>si</td><td>sta</td><td>ste</td></tr>
<tr><td>3ª</td><td>je</td><td>sta</td><td>so</td></tr></table>
<p><b>Negazione</b>: si aggiunge <b>ni-</b>: nisem, nisi, <b>ni</b>, nisva, nista, nista, nismo, niste, niso.</p>
<p>Esempi: <i>Sem utrujen.</i> = Sono stanco. · <i>Ni doma.</i> = Non è a casa. · <i>Smo v Ljubljani.</i> = Siamo a Lubiana.</p>
<p class="tip">Per fare una domanda basta l'intonazione: <i>Si utrujen?</i> = Sei stanco?</p>`,
quiz:[["'Loro (3+) sono' si dice…",["so","sta","ste"],0],["'Non sono' si dice…",["nisem","ne sem","nism"],0],["'Noi due siamo' si dice…",["sva","smo","sta"],0]]},

{ id:"presente", drill:"coniuga", name:"Il presente dei verbi", level:"A1", html:`
<p>I verbi si dividono in tre gruppi secondo la 1ª persona: <b>-am</b>, <b>-im</b>, <b>-em</b>. Le desinenze poi sono regolari.</p>
<table class="g"><tr><th></th><th>delati (lavorare)</th><th>govoriti (parlare)</th><th>pisati (scrivere)</th></tr>
<tr><td>jaz</td><td>delam</td><td>govorim</td><td>pišem</td></tr>
<tr><td>ti</td><td>delaš</td><td>govoriš</td><td>pišeš</td></tr>
<tr><td>on/ona</td><td>dela</td><td>govori</td><td>piše</td></tr>
<tr><td>midva</td><td>delava</td><td>govoriva</td><td>piševa</td></tr>
<tr><td>vidva/onadva</td><td>delata</td><td>govorita</td><td>pišeta</td></tr>
<tr><td>mi</td><td>delamo</td><td>govorimo</td><td>pišemo</td></tr>
<tr><td>vi</td><td>delate</td><td>govorite</td><td>pišete</td></tr>
<tr><td>oni</td><td>delajo</td><td>govorijo</td><td>pišejo</td></tr></table>
<p class="tip">Trucco: la desinenza <b>-š</b> è sempre "tu", <b>-mo</b> sempre "noi", <b>-te</b> sempre "voi".</p>`,
quiz:[["'Parliamo' si dice…",["govorimo","govorite","govorijo"],0],["'Lavori' (tu) si dice…",["delaš","dela","delam"],0],["'Scrivono' (3+) si dice…",["pišejo","pišete","pišeta"],0]]},

{ id:"genere", name:"Genere e aggettivi", level:"A1", html:`
<p>I nomi hanno tre generi. Di solito si riconoscono dalla fine:</p>
<table class="g"><tr><th>Genere</th><th>Finale tipico</th><th>Esempio</th></tr>
<tr><td>maschile</td><td>consonante</td><td>grad (castello)</td></tr>
<tr><td>femminile</td><td>-a</td><td>hiša (casa)</td></tr>
<tr><td>neutro</td><td>-o / -e</td><td>mesto (città), morje (mare)</td></tr></table>
<p>L'aggettivo si accorda: <i>nov grad</i>, <i>nova hiša</i>, <i>novo mesto</i>.</p>
<p class="tip">Eccezioni da ricordare: <b>dekle</b> (ragazza) è neutro, <b>vas</b> (villaggio) e <b>noč</b> (notte) sono femminili, <b>oče</b> (padre) è maschile.</p>`,
quiz:[["'Mesto' (città) è…",["neutro","maschile","femminile"],0],["'Una casa nuova' si dice…",["nova hiša","nov hiša","novo hiša"],0],["Di che genere è 'grad'?",["maschile","femminile","neutro"],0]]},

{ id:"casi", drill:"casi", name:"I sei casi", level:"A2", html:`
<p>Il ruolo di un nome nella frase cambia la sua desinenza. I casi sono sei; ognuno risponde a una domanda.</p>
<table class="g"><tr><th>Caso</th><th>Domanda</th><th>hiša (casa)</th></tr>
<tr><td>1 nominativo (imenovalnik)</td><td>kdo? kaj?</td><td>hiša</td></tr>
<tr><td>2 genitivo (rodilnik)</td><td>koga? česa?</td><td>hiše</td></tr>
<tr><td>3 dativo (dajalnik)</td><td>komu? čemu?</td><td>hiši</td></tr>
<tr><td>4 accusativo (tožilnik)</td><td>koga? kaj?</td><td>hišo</td></tr>
<tr><td>5 locativo (mestnik)</td><td>o kom? o čem?</td><td>(v) hiši</td></tr>
<tr><td>6 strumentale (orodnik)</td><td>s kom? s čim?</td><td>(s) hišo</td></tr></table>
<p>Esempi: <i>Vidim hišo.</i> (acc.) = Vedo la casa · <i>Sem v hiši.</i> (loc.) = Sono in casa · <i>Kava z mlekom</i> (strum.) = caffè con latte.</p>
<p class="tip">Partenza pratica: impara prima l'<b>accusativo</b> (oggetto) e il <b>locativo</b> (dove sei). Nei femminili in -a l'accusativo è semplicemente <b>-o</b>: kava → kavo.</p>`,
quiz:[["'Vorrei un caffè': Rad bi …",["kavo","kava","kavi"],0],["'Sono in casa': Sem v …",["hiši","hiša","hišo"],0],["Quanti casi ha lo sloveno?",["6","4","7"],0]]},

{ id:"negazione", drill:"casi", name:"Negazione e genitivo", level:"A2", html:`
<p>Si nega mettendo <b>ne</b> davanti al verbo: <i>Ne razumem</i> = non capisco. Alcuni verbi hanno una forma negativa propria: <b>nisem</b> (non sono), <b>nimam</b> (non ho), <b>nočem</b> (non voglio).</p>
<p><b>Regola importante</b>: dopo un verbo negato l'oggetto va al <b>genitivo</b>.</p>
<table class="g"><tr><th>Positivo (accusativo)</th><th>Negativo (genitivo)</th></tr>
<tr><td>Imam avto.</td><td>Nimam avta.</td></tr>
<tr><td>Pijem kavo.</td><td>Ne pijem kave.</td></tr>
<tr><td>Vidim mesto.</td><td>Ne vidim mesta.</td></tr></table>`,
quiz:[["'Non ho l'auto': Nimam …",["avta","avto","avtom"],0],["'Non bevo caffè': Ne pijem …",["kave","kavo","kava"],0],["'Non voglio' si dice…",["nočem","ne hočem","nimam"],0]]},

{ id:"passato", drill:"tempi", name:"Il passato", level:"A2", html:`
<p>Il passato è facile: <b>biti</b> al presente + participio in <b>-l</b>, che si accorda col genere.</p>
<table class="g"><tr><th></th><th>Uomo</th><th>Donna</th></tr>
<tr><td>io ho lavorato</td><td>delal sem</td><td>delala sem</td></tr>
<tr><td>tu hai lavorato</td><td>delal si</td><td>delala si</td></tr>
<tr><td>lui/lei ha lavorato</td><td>delal je</td><td>delala je</td></tr>
<tr><td>noi abbiamo lavorato</td><td>delali smo</td><td>delale smo</td></tr></table>
<p>Si forma togliendo <b>-ti</b> dall'infinito e aggiungendo <b>-l</b>: govoriti → govoril, piti → pil. Irregolari utili: iti → <b>šel</b>, jesti → <b>jedel</b>.</p>
<p class="tip">Le forme sem/si/je… vanno in seconda posizione nella frase: <i>Včeraj sem bil v Ljubljani</i> = Ieri sono stato a Lubiana.</p>`,
quiz:[["'Ho parlato' (donna)",["govorila sem","govoril sem","govorim"],0],["Participio passato di 'iti' (andare), maschile",["šel","itel","grel"],0],["'Abbiamo lavorato' (uomini)",["delali smo","delal smo","delamo"],0]]},

{ id:"futuro", drill:"tempi", name:"Il futuro", level:"A2", html:`
<p>Il futuro usa le forme di <b>bom</b> + il participio in -l.</p>
<table class="g"><tr><th></th><th>Singolare</th><th>Duale</th><th>Plurale</th></tr>
<tr><td>1ª</td><td>bom</td><td>bova</td><td>bomo</td></tr>
<tr><td>2ª</td><td>boš</td><td>bosta</td><td>boste</td></tr>
<tr><td>3ª</td><td>bo</td><td>bosta</td><td>bodo</td></tr></table>
<p>Esempi: <i>Jutri bom delal.</i> = Domani lavorerò · <i>Bo deževalo.</i> = Pioverà · Da solo: <i>Doma bom.</i> = Sarò a casa.</p>`,
quiz:[["'Lavorerò' (uomo)",["delal bom","bom delam","delam bo"],0],["'Saranno' (3+)",["bodo","bomo","boste"],0],["'Tu sarai'",["boš","bo","bom"],0]]},

{ id:"numeri2", drill:"numeri", name:"Numeri e nomi", level:"A2", html:`
<p>Dopo un numero il nome cambia forma: è una delle regole più tipiche dello sloveno.</p>
<table class="g"><tr><th>Quantità</th><th>Forma</th><th>Esempio</th></tr>
<tr><td>1</td><td>singolare</td><td>en avto</td></tr>
<tr><td>2</td><td>duale</td><td>dva avta</td></tr>
<tr><td>3–4</td><td>plurale</td><td>trije / štirje avti</td></tr>
<tr><td>5 e oltre</td><td>genitivo plurale</td><td>pet avtov</td></tr></table>
<p>Vale anche per i femminili: <i>ena hiša, dve hiši, tri hiše, pet hiš</i>.</p>`,
quiz:[["'Due auto'",["dva avta","dva avti","dva avtov"],0],["'Cinque auto'",["pet avtov","pet avti","pet avta"],0],["'Tre case'",["tri hiše","tri hiš","tri hiši"],0]]},

{ id:"domande2", name:"Fare domande", level:"A1", html:`
<p>Per una domanda sì/no si mette <b>Ali</b> (o, parlando, <b>A</b>) all'inizio, oppure basta l'intonazione.</p>
<p><i>Ali govoriš italijansko?</i> = Parli italiano? · <i>A greš z nami?</i> = Vieni con noi?</p>
<p>Con le parole interrogative: <i>Kje je postaja?</i> · <i>Koliko stane?</i> · <i>Kam greš?</i> (moto) vs <i>Kje si?</i> (stato).</p>
<p class="tip">Attenzione: <b>kje</b> = dove (stato in luogo), <b>kam</b> = dove (moto a luogo). In italiano è la stessa parola!</p>`,
quiz:[["'Dove vai?'",["Kam greš?","Kje greš?","Kdaj greš?"],0],["Particella per domande sì/no",["Ali","Ker","Kaj"],0],["'Dove sei?'",["Kje si?","Kam si?","Kdo si?"],0]]},

{ id:"preposizioni", drill:"prepo", name:"Preposizioni e casi", level:"A2", html:`
<p>In sloveno ogni preposizione "vuole" un caso preciso. Impararle insieme al caso è il trucco per parlare bene.</p>
<table class="g"><tr><th>Caso</th><th>Preposizioni</th><th>Esempio</th></tr>
<tr><td>genitivo</td><td>iz, od, do, brez, blizu, zaradi, poleg</td><td>iz Italije, brez sladkorja</td></tr>
<tr><td>dativo</td><td>k / h, proti, kljub</td><td>grem k zdravniku</td></tr>
<tr><td>accusativo</td><td>v, na (moto), za, čez, skozi</td><td>grem v šolo</td></tr>
<tr><td>locativo</td><td>v, na (stato), pri, o, po, ob</td><td>sem v šoli</td></tr>
<tr><td>strumentale</td><td>z / s, pred, za, pod, nad, med</td><td>kava z mlekom</td></tr></table>
<p><b>v / na</b>: col locativo indicano dove sei, con l'accusativo dove vai. <i>Sem v hiši</i> (sono in casa) · <i>Grem v hišo</i> (entro in casa).</p>
<p class="tip"><b>z</b> diventa <b>s</b> davanti a p, t, k, c, č, s, š, f, h: <i>s prijateljem, s kavo</i>. <b>k</b> diventa <b>h</b> davanti a k e g: <i>h Katji</i>.</p>`,
quiz:[["'Senza zucchero': brez …",["sladkorja","sladkor","sladkorjem"],0],["'Vado a scuola': Grem v …",["šolo","šoli","šola"],0],["'Con un amico': … prijateljem",["s","z","k"],0]]},

{ id:"aspetto", name:"L'aspetto verbale", level:"B1", html:`
<p>Quasi ogni verbo sloveno ha due "versioni": <b>imperfettiva</b> (azione in corso, ripetuta, abituale) e <b>perfettiva</b> (azione conclusa, un risultato). In italiano la differenza la fanno i tempi (leggevo / ho letto); in sloveno la fa il verbo stesso.</p>
<table class="g"><tr><th>Imperfettivo</th><th>Perfettivo</th><th>Significato</th></tr>
<tr><td>pisati</td><td>napisati</td><td>scrivere</td></tr>
<tr><td>brati</td><td>prebrati</td><td>leggere</td></tr>
<tr><td>kupovati</td><td>kupiti</td><td>comprare</td></tr>
<tr><td>dajati</td><td>dati</td><td>dare</td></tr>
<tr><td>vračati se</td><td>vrniti se</td><td>tornare</td></tr></table>
<p><i>Vsak dan berem časopis.</i> = Ogni giorno leggo il giornale (abitudine, imperf.).<br><i>Prebral sem knjigo.</i> = Ho letto il libro (tutto, perf.).</p>
<p class="tip">Il perfettivo al presente ha spesso valore di futuro o di condizione: <i>Ko napišem pismo, pridem.</i> = Quando avrò scritto la lettera, vengo. Per le azioni ripetute si usa sempre l'imperfettivo.</p>`,
quiz:[["'Ogni giorno compro il pane': Vsak dan … kruh",["kupujem","kupim","kupil"],0],["'Ho letto tutto il libro': … sem knjigo",["Prebral","Bral","Berem"],0],["Il perfettivo indica…",["un'azione conclusa","un'abitudine","un'azione in corso"],0]]},

{ id:"condizionale", name:"Il condizionale (bi)", level:"B1", html:`
<p>Il condizionale è facilissimo: participio in <b>-l</b> + la particella invariabile <b>bi</b>.</p>
<table class="g"><tr><th>Italiano</th><th>Uomo</th><th>Donna</th></tr>
<tr><td>vorrei (lett. "volentieri avrei")</td><td>rad bi</td><td>rada bi</td></tr>
<tr><td>andrei</td><td>šel bi</td><td>šla bi</td></tr>
<tr><td>compreremmo</td><td>kupili bi</td><td>kupile bi</td></tr></table>
<p><i>Rad bi kavo.</i> = Vorrei un caffè · <i>Kaj bi rad?</i> = Cosa vorresti?</p>
<p><b>Periodo ipotetico</b>: <b>če bi</b> + participio, poi <b>bi</b> + participio. <i>Če bi imel čas, bi šel v kino.</i> = Se avessi tempo, andrei al cinema.</p>
<p class="tip">Niente congiuntivo! Dove l'italiano usa "se avessi", lo sloveno usa semplicemente <b>če bi imel</b>.</p>`,
quiz:[["'Vorrei' (donna)",["rada bi","rad bi","bi rada sem"],0],["'Se avessi tempo': Če … čas",["bi imel","imam","bom imel"],0],["La particella del condizionale è…",["bi","bo","bil"],0]]},
],
/* DIALOGHI: righe "a" = l'altro personaggio; righe "you" = scegli tu (la prima opzione è quella giusta, l'app le mescola) */
dialogues: [
{ id:"bar", name:"Al bar", level:"A1", who:"Natakar (cameriere)", lines:[
 {a:"Dober dan! Kaj boste?", it:"Buongiorno! Cosa prende?"},
 {you:[["Kavo z mlekom, prosim.","Un caffè con latte, per favore."],["Nasvidenje!","Arrivederci!"],["Ne razumem kave.","Non capisco il caffè."]]},
 {a:"Želite še kaj?", it:"Desidera altro?"},
 {you:[["Ne, hvala. To je vse.","No, grazie. È tutto."],["Da, sem iz Italije.","Sì, sono dall'Italia."],["Dober tek!","Buon appetito!"]]},
 {a:"Izvolite. To bo dva evra.", it:"Ecco a lei. Sono due euro."},
 {you:[["Lahko plačam s kartico?","Posso pagare con la carta?"],["Koliko je ura?","Che ore sono?"],["Lahko noč!","Buonanotte!"]]},
 {a:"Seveda. Hvala in lep dan!", it:"Certo. Grazie e buona giornata!"},
 {you:[["Hvala, enako!","Grazie, altrettanto!"],["Dobro jutro!","Buongiorno! (al mattino presto)"],["Na pomoč!","Aiuto!"]]}
]},
{ id:"conoscersi", name:"Conoscere qualcuno", level:"A1", who:"Ana", lines:[
 {a:"Živjo! Jaz sem Ana. Kako ti je ime?", it:"Ciao! Io sono Ana. Come ti chiami?"},
 {you:[["Živjo, jaz sem Marco.","Ciao, io sono Marco."],["Star sem trideset let.","Ho trent'anni."],["Ime ji je Ana.","Lei si chiama Ana."]]},
 {a:"Me veseli! Od kod si?", it:"Piacere! Di dove sei?"},
 {you:[["Sem iz Italije, iz Trsta.","Sono italiano, di Trieste."],["Grem v Italijo.","Vado in Italia."],["V Trstu je lepo vreme.","A Trieste fa bel tempo."]]},
 {a:"Super! Govoriš zelo dobro slovensko.", it:"Fantastico! Parli molto bene sloveno."},
 {you:[["Hvala, učim se že eno leto.","Grazie, studio già da un anno."],["Ne, nimam brata.","No, non ho un fratello."],["Oprostite, kje je stranišče?","Mi scusi, dov'è il bagno?"]]},
 {a:"Kaj delaš v Ljubljani?", it:"Cosa fai a Lubiana?"},
 {you:[["Tukaj delam, sem inženir.","Lavoro qui, sono ingegnere."],["Ljubljana je mesto.","Lubiana è una città."],["Delala bom jutri.","Lavorerò domani."]]},
 {a:"Se še kdaj vidimo?", it:"Ci rivediamo qualche volta?"},
 {you:[["Z veseljem! Tukaj je moja številka.","Volentieri! Ecco il mio numero."],["Ne vem, kje je postaja.","Non so dov'è la stazione."],["Dober tek!","Buon appetito!"]]}
]},
{ id:"ristorante", name:"Al ristorante", level:"A2", who:"Natakar (cameriere)", lines:[
 {a:"Dober večer. Imate rezervacijo?", it:"Buonasera. Avete una prenotazione?"},
 {you:[["Da, na ime Rossi, za dve osebi.","Sì, a nome Rossi, per due persone."],["Ne, hvala, sem sit.","No, grazie, sono sazio."],["Dober dan, kje je vlak?","Buongiorno, dov'è il treno?"]]},
 {a:"Izvolite, tukaj je vaša miza. Jedilni list?", it:"Prego, ecco il vostro tavolo. Il menù?"},
 {you:[["Da, prosim. Kaj priporočate?","Sì, per favore. Cosa consiglia?"],["Ne, jedilni list je moder.","No, il menù è blu."],["Račun, prosim.","Il conto, per favore."]]},
 {a:"Danes priporočam postrv iz Soče.", it:"Oggi consiglio la trota dell'Isonzo."},
 {you:[["Odlično, vzamem postrv.","Ottimo, prendo la trota."],["Sem žejen, hvala.","Ho sete, grazie."],["Postrv je na mizi?","La trota è sul tavolo?"]]},
 {a:"In za pijačo?", it:"E da bere?"},
 {you:[["Kozarec belega vina, prosim.","Un bicchiere di vino bianco, per favore."],["Pijem vsak dan.","Bevo ogni giorno."],["Ne pijem kruha.","Non bevo pane."]]},
 {a:"Je bilo vse v redu?", it:"Era tutto a posto?"},
 {you:[["Da, bilo je odlično. Račun, prosim.","Sì, era ottimo. Il conto, per favore."],["Dobrodošli!","Benvenuti!"],["Ne razumem, kje je hotel.","Non capisco, dov'è l'albergo."]]}
]},
{ id:"indicazioni", name:"Chiedere indicazioni", level:"A2", who:"Passante", lines:[
 {a:"Ali potrebujete pomoč?", it:"Ha bisogno di aiuto?"},
 {you:[["Da, prosim. Kje je železniška postaja?","Sì, grazie. Dov'è la stazione ferroviaria?"],["Ne, sem iz Italije.","No, sono italiano."],["Da, imam dve sestri.","Sì, ho due sorelle."]]},
 {a:"Pojdite naravnost do semaforja, potem zavijte levo.", it:"Vada dritto fino al semaforo, poi giri a sinistra."},
 {you:[["Je daleč?","È lontano?"],["Kdaj je semafor?","Quando è il semaforo?"],["Levo je rdeče.","La sinistra è rossa."]]},
 {a:"Ne, približno pet minut peš.", it:"No, circa cinque minuti a piedi."},
 {you:[["Najlepša hvala!","Grazie mille!"],["Pet minut je ura.","Cinque minuti sono un'ora."],["Prosim, pet evrov.","Ecco, cinque euro."]]},
 {a:"Ni za kaj. Srečno pot!", it:"Di niente. Buon viaggio!"},
 {you:[["Nasvidenje!","Arrivederci!"],["Lahko noč, mama!","Buonanotte, mamma!"],["Na pomoč!","Aiuto!"]]}
]},
{ id:"albergo", name:"In albergo", level:"A2", who:"Receptor (receptionist)", lines:[
 {a:"Dober dan, izvolite.", it:"Buongiorno, prego."},
 {you:[["Dober dan. Imam rezervacijo na ime Bianchi.","Buongiorno. Ho una prenotazione a nome Bianchi."],["Rad bi kavo s sladkorjem.","Vorrei un caffè con zucchero."],["Kje živiš?","Dove vivi?"]]},
 {a:"Da, dvoposteljna soba za tri noči. Vaš dokument, prosim.", it:"Sì, camera doppia per tre notti. Il suo documento, per favore."},
 {you:[["Izvolite, moja osebna izkaznica.","Ecco la mia carta d'identità."],["Nimam sobe.","Non ho una camera."],["Tri noči je dolgo.","Tre notti è lungo."]]},
 {a:"Hvala. Vaša soba je številka 214, v drugem nadstropju.", it:"Grazie. La sua camera è la 214, al secondo piano."},
 {you:[["Je zajtrk vključen?","La colazione è inclusa?"],["Moja soba je zelena.","La mia camera è verde."],["Drugo nadstropje je morje.","Il secondo piano è il mare."]]},
 {a:"Da, zajtrk je od sedmih do desetih.", it:"Sì, la colazione è dalle sette alle dieci."},
 {you:[["Super. Kakšno je geslo za wifi?","Perfetto. Qual è la password del wifi?"],["Sedem je število.","Sette è un numero."],["Deset evrov, prosim.","Dieci euro, per favore."]]},
 {a:"Geslo je na kartici. Prijetno bivanje!", it:"La password è sulla tessera. Buon soggiorno!"},
 {you:[["Hvala lepa!","Grazie mille!"],["Na zdravje!","Salute!"],["Oprosti, mama.","Scusa, mamma."]]}
]},
{ id:"mercato", name:"Al mercato", level:"A2", who:"Prodajalka (venditrice)", lines:[
 {a:"Dober dan! Kaj bo danes?", it:"Buongiorno! Cosa le do oggi?"},
 {you:[["Kilogram jabolk, prosim.","Un chilo di mele, per favore."],["Kilogram je težek.","Un chilo è pesante."],["Jabolka so pri teti.","Le mele sono dalla zia."]]},
 {a:"Izvolite. Še kaj?", it:"Ecco. Altro?"},
 {you:[["Ja, pol kile paradižnika.","Sì, mezzo chilo di pomodori."],["Paradižnik je rdeč.","Il pomodoro è rosso."],["Ne, sem utrujen.","No, sono stanco."]]},
 {a:"To bo skupaj štiri evre petdeset.", it:"In tutto sono quattro euro e cinquanta."},
 {you:[["Izvolite, pet evrov.","Ecco, cinque euro."],["Štiri jabolka.","Quattro mele."],["Samo gledam.","Sto solo guardando."]]},
 {a:"Petdeset centov nazaj. Hvala in lep dan!", it:"Cinquanta centesimi di resto. Grazie e buona giornata!"},
 {you:[["Hvala, enako!","Grazie, altrettanto!"],["Dober večer!","Buonasera!"],["Na pomoč!","Aiuto!"]]}
]},
{ id:"stazione", name:"Alla stazione", level:"A2", who:"Blagajničarka (bigliettaia)", lines:[
 {a:"Dober dan, kam potujete?", it:"Buongiorno, dove va?"},
 {you:[["V Ljubljano, prosim. Eno vozovnico.","A Lubiana, per favore. Un biglietto."],["Potujem z mamo.","Viaggio con la mamma."],["Iz Ljubljane sem.","Sono di Lubiana."]]},
 {a:"Enosmerno ali povratno?", it:"Solo andata o andata e ritorno?"},
 {you:[["Povratno, prosim.","Andata e ritorno, per favore."],["Desno, prosim.","A destra, per favore."],["Naravnost.","Dritto."]]},
 {a:"To bo dvanajst evrov. Vlak odpelje ob desetih s tretjega tira.", it:"Sono dodici euro. Il treno parte alle dieci dal binario tre."},
 {you:[["Ali moram prestopiti?","Devo cambiare treno?"],["Tir je zelen.","Il binario è verde."],["Dvanajst let.","Dodici anni."]]},
 {a:"Ne, vlak je direkten.", it:"No, il treno è diretto."},
 {you:[["Odlično, hvala!","Ottimo, grazie!"],["Lahko noč!","Buonanotte!"],["Vlak je lačen.","Il treno ha fame."]]}
]},
{ id:"medico", name:"Dal medico", level:"B1", who:"Zdravnica (dottoressa)", lines:[
 {a:"Dober dan. Kaj vam je?", it:"Buongiorno. Che cos'ha?"},
 {you:[["Boli me grlo in imam vročino.","Ho mal di gola e la febbre."],["Imam rezervacijo za dve osebi.","Ho una prenotazione per due."],["Rad bi pivo.","Vorrei una birra."]]},
 {a:"Od kdaj?", it:"Da quando?"},
 {you:[["Od včeraj zvečer.","Da ieri sera."],["Do jutri.","Fino a domani."],["Ob petih grem.","Vado alle cinque."]]},
 {a:"Ali kašljate?", it:"Ha la tosse?"},
 {you:[["Malo, predvsem ponoči.","Un po', soprattutto di notte."],["Ne, kašelj je moder.","No, la tosse è blu."],["Da, kašljam na avtobus.","Sì, tossisco sull'autobus."]]},
 {a:"Mislim, da je to gripa. Tukaj je recept. Pijte veliko tekočine in počivajte.", it:"Penso sia influenza. Ecco la ricetta. Beva molti liquidi e riposi."},
 {you:[["Kolikokrat na dan moram vzeti tablete?","Quante volte al giorno devo prendere le compresse?"],["Kje je plaža?","Dov'è la spiaggia?"],["Gripa je lepa.","L'influenza è bella."]]},
 {a:"Trikrat na dan, po jedi.", it:"Tre volte al giorno, dopo i pasti."},
 {you:[["Razumem. Hvala, nasvidenje.","Capisco. Grazie, arrivederci."],["Dober tek!","Buon appetito!"],["Na zdravje!","Salute!"]]}
]},
{ id:"telefono", name:"Prenotare al telefono", level:"B1", who:"Gostilna Pri Lojzetu", lines:[
 {a:"Gostilna Pri Lojzetu, dober dan.", it:"Trattoria Da Lojze, buongiorno."},
 {you:[["Dober dan. Rad bi rezerviral mizo za petek.","Buongiorno. Vorrei prenotare un tavolo per venerdì."],["Kdo je Lojze?","Chi è Lojze?"],["Petek je dober dan.","Venerdì è un buon giorno."]]},
 {a:"Za koliko oseb in ob kateri uri?", it:"Per quante persone e a che ora?"},
 {you:[["Za štiri osebe, ob osmih zvečer.","Per quattro persone, alle otto di sera."],["Štiri ure.","Quattro ore."],["Oseba je zvečer.","La persona è di sera."]]},
 {a:"Žal ob osmih nimamo prostora. Lahko ob pol devetih?", it:"Purtroppo alle otto non abbiamo posto. Va bene alle otto e mezza?"},
 {you:[["Da, ob pol devetih je v redu.","Sì, alle otto e mezza va bene."],["Ne, osem je pol.","No, otto è metà."],["Pol mize, prosim.","Mezzo tavolo, per favore."]]},
 {a:"Na katero ime?", it:"A che nome?"},
 {you:[["Na ime Ferrari.","A nome Ferrari."],["Ime mi je petek.","Mi chiamo venerdì."],["Nimam imena.","Non ho un nome."]]},
 {a:"Odlično, se vidimo v petek. Nasvidenje!", it:"Perfetto, ci vediamo venerdì. Arrivederci!"},
 {you:[["Hvala, nasvidenje!","Grazie, arrivederci!"],["Se vidimo včeraj!","Ci vediamo ieri!"],["Dobro jutro!","Buongiorno!"]]}
]}
]
};
