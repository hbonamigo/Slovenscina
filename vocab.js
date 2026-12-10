/* VOCABOLARIO – percorso a tappe (l'ordine qui è l'ordine del percorso).
   Una riga per parola:  sloveno | italiano | nota | grammatica | esempio sloveno = traduzione
   I campi vuoti si lasciano vuoti (es. "kruh|pane||m, pl. kruhi|Kupim kruh. = Compro il pane.") */
window.SLO_VOCAB = [
{ id:"saluti", name:"Saluti e base", level:"A1", desc:"Le prime parole per ogni giorno", words:`
Zdravo|Ciao|saluto neutro, va bene sempre||Zdravo, kako si? = Ciao, come stai?
Živjo|Ciao|informale, tra amici
Dober dan|Buongiorno|si usa tutto il giorno
Dobro jutro|Buongiorno (mattina presto)
Dober večer|Buonasera
Lahko noč|Buonanotte
Nasvidenje|Arrivederci
Adijo|Ciao (congedo)|informale
Hvala|Grazie
Hvala lepa|Grazie mille
Prosim|Per favore / Prego||| Kavo, prosim. = Un caffè, per favore.
Ni za kaj|Di niente
Oprostite|Mi scusi|formale
Oprosti|Scusa|informale
Da|Sì
Ne|No
Ja|Sì|colloquiale, molto usato
Mogoče|Forse
V redu|Va bene
Dobrodošli|Benvenuti
Na zdravje|Salute! (brindisi)
Izvolite|Ecco a lei / Prego|quando si porge qualcosa
Seveda|Certo
Žal|Purtroppo||| Žal ne morem. = Purtroppo non posso.` },

{ id:"domande", name:"Parole per domandare", level:"A1", desc:"Chi, cosa, dove, quando…", words:`
kdo|chi|||Kdo je to? = Chi è?
kaj|cosa|||Kaj delaš? = Cosa fai?
kje|dove (stato)|stato in luogo||Kje si? = Dove sei?
kam|dove (moto)|moto a luogo||Kam greš? = Dove vai?
od kod|da dove|||Od kod si? = Di dove sei?
kdaj|quando|||Kdaj prideš? = Quando arrivi?
zakaj|perché (domanda)|||Zakaj se smeješ? = Perché ridi?
ker|perché (risposta)|||Ne grem, ker sem bolan. = Non vado perché sono malato.
kako|come|||Kako se reče? = Come si dice?
koliko|quanto|||Koliko stane? = Quanto costa?
kateri|quale|f. katera, n. katero||Kateri avtobus? = Quale autobus?
čigav|di chi|f. čigava||Čigav je ta telefon? = Di chi è questo telefono?
kakšen|che tipo di / com'è|f. kakšna||Kakšno je vreme? = Che tempo fa?
ali|(particella di domanda)|si mette all'inizio delle domande sì/no||Ali govoriš slovensko? = Parli sloveno?` },

{ id:"numeri", name:"Numeri", level:"A1", desc:"Contare da zero a un milione", words:`
nič|zero
ena|uno|contando si dice ena; con un nome en/ena/eno
dva|due|f./n. dve
tri|tre|m. trije
štiri|quattro|m. štirje
pet|cinque
šest|sei
sedem|sette
osem|otto
devet|nove
deset|dieci
enajst|undici
dvanajst|dodici
trinajst|tredici
petnajst|quindici
dvajset|venti
enaindvajset|ventuno|si dice al contrario: "uno-e-venti", come in tedesco
trideset|trenta
štirideset|quaranta
petdeset|cinquanta
šestdeset|sessanta
sedemdeset|settanta
osemdeset|ottanta
devetdeset|novanta
sto|cento
dvesto|duecento
tisoč|mille
milijon|milione
prvi|primo|f. prva
drugi|secondo|f. druga
tretji|terzo|f. tretja
pol|mezzo / metà|||pol kile = mezzo chilo
številka|numero (di telefono, scarpe…)||f, pl. številke|Kakšna je tvoja številka? = Qual è il tuo numero?` },

{ id:"famiglia", name:"Famiglia e persone", level:"A1", desc:"Parenti, amici, persone", words:`
družina|famiglia||f, pl. družine|Moja družina je velika. = La mia famiglia è grande.
mama|mamma||f, pl. mame|Mama kuha kosilo. = La mamma cucina il pranzo.
oče|padre||m, pl. očetje|Moj oče dela v banki. = Mio padre lavora in banca.
ati|papà|affettuoso|m
sin|figlio||m, pl. sinovi|Imam enega sina. = Ho un figlio.
hči|figlia||f, pl. hčere|Njuna hči živi v Mariboru. = La loro figlia vive a Maribor.
brat|fratello||m, pl. bratje|Moj brat je star dvajset let. = Mio fratello ha vent'anni.
sestra|sorella||f, pl. sestre|Imam dve sestri. = Ho due sorelle.
dedek|nonno||m, pl. dedki|Dedek bere časopis. = Il nonno legge il giornale.
babica|nonna||f, pl. babice|Babica peče potico. = La nonna fa la potica.
mož|marito||m, pl. možje|Moj mož je Slovenec. = Mio marito è sloveno.
žena|moglie||f, pl. žene
otrok|bambino / figlio||m, pl. otroci|Otroci se igrajo zunaj. = I bambini giocano fuori.
starši|genitori|solo plurale|m pl.|Moji starši živijo v Kopru. = I miei genitori vivono a Capodistria.
stric|zio||m, pl. strici
teta|zia||f, pl. tete
bratranec|cugino||m, pl. bratranci
sestrična|cugina||f, pl. sestrične
prijatelj|amico|f. prijateljica|m, pl. prijatelji|Grem ven s prijatelji. = Esco con gli amici.
fant|ragazzo / fidanzato||m, pl. fantje
dekle|ragazza|è neutro!|n, pl. dekleta
punca|ragazza / fidanzata|colloquiale|f, pl. punce
človek|persona||m, pl. ljudje|Tukaj je veliko ljudi. = Qui c'è molta gente.
moški|uomo|si declina come un aggettivo|m, pl. moški
ženska|donna||f, pl. ženske
sosed|vicino di casa|f. soseda|m, pl. sosedje|Naš sosed je zelo prijazen. = Il nostro vicino è molto gentile.
gospod|signore||m, pl. gospodje|Dober dan, gospod Novak. = Buongiorno, signor Novak.
gospa|signora||f, pl. gospe` },

{ id:"cibo", name:"Cibo e bevande", level:"A1", desc:"Al bar, al mercato, a tavola", words:`
kruh|pane||m, pl. kruhi|Kupim kruh in mleko. = Compro pane e latte.
voda|acqua||f, pl. vode|Kozarec vode, prosim. = Un bicchiere d'acqua, per favore.
mleko|latte||n|Kava z mlekom. = Caffè con latte.
kava|caffè||f, pl. kave|Zjutraj pijem kavo. = La mattina bevo il caffè.
čaj|tè||m, pl. čaji|Rada pijem čaj. = Mi piace bere il tè (donna).
vino|vino||n, pl. vina|To vino je odlično. = Questo vino è ottimo.
pivo|birra||n, pl. piva|Dve pivi, prosim. = Due birre, per favore.
sok|succo||m, pl. soki
sir|formaggio||m, pl. siri
meso|carne||n|Ne jem mesa. = Non mangio carne.
riba|pesce||f, pl. ribe|V petek jemo ribo. = Il venerdì mangiamo pesce.
piščanec|pollo||m, pl. piščanci
jajce|uovo||n, pl. jajca|Za zajtrk jem jajca. = A colazione mangio uova.
sadje|frutta|collettivo|n
zelenjava|verdura|collettivo|f
krompir|patate|collettivo|m|Krompir je kuhan. = Le patate sono lesse.
juha|zuppa / minestra||f, pl. juhe|Juha je vroča. = La zuppa è calda.
solata|insalata||f, pl. solate
riž|riso||m
testenine|pasta|solo plurale|f pl.|Danes kuham testenine. = Oggi cucino la pasta.
sladkor|zucchero||m|Kava brez sladkorja. = Caffè senza zucchero.
sol|sale|femminile!|f
maslo|burro||n
sladoled|gelato||m, pl. sladoledi|Gremo na sladoled? = Andiamo a prendere un gelato?
torta|torta||f, pl. torte
sladica|dolce (dessert)||f, pl. sladice
zajtrk|colazione||m, pl. zajtrki
kosilo|pranzo||n, pl. kosila|Kosilo je ob enih. = Il pranzo è all'una.
večerja|cena||f, pl. večerje
kozarec|bicchiere||m, pl. kozarci
skodelica|tazza||f, pl. skodelice
krožnik|piatto||m, pl. krožniki
potica|potica|dolce tradizionale arrotolato|f, pl. potice
kranjska klobasa|salsiccia di Carniola|specialità IGP slovena|f` },

{ id:"colori", name:"Colori", level:"A1", desc:"Aggettivi di colore", words:`
barva|colore||f, pl. barve|Katera je tvoja najljubša barva? = Qual è il tuo colore preferito?
rdeč|rosso|f. rdeča, n. rdeče||Rdeče vino, prosim. = Vino rosso, per favore.
moder|blu|f. modra||Nebo je modro. = Il cielo è blu.
zelen|verde|f. zelena
rumen|giallo|f. rumena
črn|nero|f. črna||Pijem črno kavo. = Bevo il caffè nero.
bel|bianco|f. bela||Kozarec belega vina. = Un bicchiere di vino bianco.
siv|grigio|f. siva
rjav|marrone|f. rjava
oranžen|arancione|f. oranžna
roza|rosa|invariabile
vijoličen|viola|f. vijolična
svetel|chiaro|f. svetla||svetlo modra = azzurro chiaro
temen|scuro|f. temna` },

{ id:"casa", name:"Casa", level:"A1", desc:"Stanze e oggetti", words:`
hiša|casa (edificio)||f, pl. hiše|Živimo v stari hiši. = Viviamo in una casa vecchia.
dom|casa (focolare)||m, pl. domovi|Grem domov. = Vado a casa.
doma|a casa (stato)|avverbio||Danes sem doma. = Oggi sono a casa.
stanovanje|appartamento||n, pl. stanovanja
soba|stanza||f, pl. sobe
kuhinja|cucina||f, pl. kuhinje|Mama je v kuhinji. = La mamma è in cucina.
kopalnica|bagno||f, pl. kopalnice
spalnica|camera da letto||f, pl. spalnice
dnevna soba|soggiorno||f
vrata|porta|solo plurale|n pl.|Zapri vrata, prosim. = Chiudi la porta, per favore.
okno|finestra||n, pl. okna|Odpri okno! = Apri la finestra!
miza|tavolo||f, pl. mize
stol|sedia||m, pl. stoli
postelja|letto||f, pl. postelje
ključ|chiave||m, pl. ključi|Kje so moji ključi? = Dove sono le mie chiavi?
luč|luce||f, pl. luči|Ugasni luč. = Spegni la luce.
vrt|giardino||m, pl. vrtovi
tla|pavimento|solo plurale|n pl.
stena|parete||f, pl. stene
nadstropje|piano (di un edificio)||n, pl. nadstropja|Živim v drugem nadstropju. = Vivo al secondo piano.` },

{ id:"tempo", name:"Tempo e calendario", level:"A1", desc:"Giorni, mesi, stagioni", words:`
danes|oggi
jutri|domani|||Se vidimo jutri. = Ci vediamo domani.
včeraj|ieri
zdaj|adesso
pozneje|più tardi
vedno|sempre
nikoli|mai|con la negazione||Nikoli ne pijem kave. = Non bevo mai caffè.
ura|ora / orologio||f, pl. ure|Koliko je ura? = Che ore sono?
dan|giorno||m, pl. dnevi|Lep dan! = Buona giornata!
teden|settimana||m, pl. tedni
mesec|mese||m, pl. meseci
leto|anno||n, pl. leta
jutro|mattina||n, pl. jutra
popoldne|pomeriggio|anche avverbio: di pomeriggio|n
večer|sera||m, pl. večeri
noč|notte||f, pl. noči
ponedeljek|lunedì||m|V ponedeljek delam. = Lunedì lavoro.
torek|martedì||m
sreda|mercoledì||f|V sredo grem v kino. = Mercoledì vado al cinema.
četrtek|giovedì||m
petek|venerdì||m
sobota|sabato||f
nedelja|domenica||f|V nedeljo počivam. = La domenica riposo.
januar|gennaio||m
februar|febbraio||m
marec|marzo||m
april|aprile||m
maj|maggio||m
junij|giugno||m
julij|luglio||m
avgust|agosto||m
september|settembre||m
oktober|ottobre||m
november|novembre||m
december|dicembre||m|Decembra je mraz. = A dicembre fa freddo.
pomlad|primavera||f
poletje|estate||n|Poleti gremo na morje. = D'estate andiamo al mare.
jesen|autunno||f
zima|inverno||f|Pozimi smučamo. = D'inverno sciamo.` },

{ id:"verbi", name:"Verbi essenziali", level:"A1", desc:"Infinito e io (1ª persona)", words:`
biti|essere|jaz sem = io sono||Sem utrujen. = Sono stanco.
imeti|avere|imam = ho; nimam = non ho||Imam vprašanje. = Ho una domanda.
iti|andare|grem = vado||Grem v trgovino. = Vado al negozio.
priti|venire / arrivare|pridem = vengo||Pridem ob šestih. = Arrivo alle sei.
delati|lavorare / fare|delam||Delam v pisarni. = Lavoro in ufficio.
govoriti|parlare|govorim||Govorim malo slovensko. = Parlo un po' di sloveno.
razumeti|capire|razumem||Ne razumem. = Non capisco.
vedeti|sapere|vem = so||Ne vem. = Non lo so.
znati|saper fare|znam||Znam plavati. = So nuotare.
hoteti|volere|hočem; nočem = non voglio
morati|dovere|moram||Moram iti. = Devo andare.
jesti|mangiare|jem||Kaj ješ? = Cosa mangi?
piti|bere|pijem
spati|dormire|spim||Otrok spi. = Il bambino dorme.
brati|leggere|berem||Berem knjigo. = Leggo un libro.
pisati|scrivere|pišem||Pišem pismo. = Scrivo una lettera.
videti|vedere|vidim||Vidiš goro? = Vedi la montagna?
slišati|sentire (udire)|slišim
kupiti|comprare|kupim
plačati|pagare|plačam
živeti|vivere / abitare|živim||Živim v Ljubljani. = Vivo a Lubiana.
potovati|viaggiare|potujem||Rad potujem. = Mi piace viaggiare.
učiti se|studiare / imparare|učim se||Učim se slovensko. = Imparo lo sloveno.
poznati|conoscere|poznam||Poznaš Ano? = Conosci Ana?
čakati|aspettare|čakam||Čakam avtobus. = Aspetto l'autobus.
odpreti|aprire|odprem
zapreti|chiudere|zaprem
kuhati|cucinare|kuham
misliti|pensare|mislim||Mislim, da ima prav. = Penso che abbia ragione.
igrati|giocare / suonare|igram||Igram kitaro. = Suono la chitarra.
imeti rad|amare / piacere|rad imam (donna: rada imam)||Rad imam čokolado. = Mi piace il cioccolato.` },

{ id:"aggettivi", name:"Aggettivi comuni", level:"A1", desc:"Descrivere cose e persone", words:`
velik|grande|f. velika||Ljubljana ni velika. = Lubiana non è grande.
majhen|piccolo|f. majhna||Imam majhno stanovanje. = Ho un appartamento piccolo.
dober|buono|f. dobra
slab|cattivo / scarso|f. slaba
lep|bello|f. lepa||Lep dan! = Buona giornata!
grd|brutto|f. grda
nov|nuovo|f. nova||To je nov avto. = È una macchina nuova.
star|vecchio|f. stara
mlad|giovane|f. mlada
vroč|caldo (molto)|f. vroča
mrzel|freddo|f. mrzla||Voda je mrzla. = L'acqua è fredda.
topel|tiepido / caldo|f. topla
drag|caro|f. draga||Predrago je. = È troppo caro.
poceni|economico|invariabile
hiter|veloce|f. hitra
počasen|lento|f. počasna
lahek|leggero / facile|f. lahka
težek|pesante / difficile|f. težka||Slovenščina ni težka! = Lo sloveno non è difficile!
dolg|lungo|f. dolga
kratek|corto / breve|f. kratka
srečen|felice / fortunato|f. srečna
utrujen|stanco|f. utrujena
lačen|affamato|f. lačna||Lačen sem. = Ho fame.
žejen|assetato|f. žejna||Žejna sem. = Ho sete (donna).
poln|pieno|f. polna
prazen|vuoto|f. prazna
odprt|aperto|f. odprta||Trgovina je odprta. = Il negozio è aperto.
zaprt|chiuso|f. zaprta` },

{ id:"paesi", name:"Paesi e lingue", level:"A1", desc:"Nazionalità, lingue, città", words:`
Slovenija|Slovenia||f|Slovenija je lepa. = La Slovenia è bella.
Italija|Italia||f|Sem iz Italije. = Vengo dall'Italia.
Hrvaška|Croazia||f
Avstrija|Austria||f
Madžarska|Ungheria||f
Nemčija|Germania||f
Francija|Francia||f
Španija|Spagna||f
Evropa|Europa||f
Slovenec|sloveno (persona)|f. Slovenka|m, pl. Slovenci
Italijan|italiano (persona)|f. Italijanka|m, pl. Italijani|Sem Italijan. = Sono italiano.
slovenski|sloveno (aggettivo)|f. slovenska||slovenska hrana = cucina slovena
italijanski|italiano (aggettivo)|f. italijanska
slovenščina|lingua slovena||f|Slovenščina ima dvojino. = Lo sloveno ha il duale.
italijanščina|lingua italiana||f
angleščina|lingua inglese||f
nemščina|lingua tedesca||f
slovensko|in sloveno (avverbio)|||Govoriš slovensko? = Parli sloveno?
italijansko|in italiano (avverbio)
Ljubljana|Lubiana||f|V Ljubljani je veliko študentov. = A Lubiana ci sono molti studenti.
Trst|Trieste||m|Živim v Trstu. = Vivo a Trieste.
Gorica|Gorizia||f
Koper|Capodistria||m
Piran|Pirano||m
Benetke|Venezia|solo plurale|f pl.
Rim|Roma||m` },

{ id:"corpo", name:"Corpo e salute", level:"A2", desc:"Parti del corpo, dal medico", words:`
telo|corpo||n, pl. telesa
glava|testa||f, pl. glave|Boli me glava. = Mi fa male la testa.
obraz|viso||m, pl. obrazi
oko|occhio||n, pl. oči|Ima modre oči. = Ha gli occhi azzurri.
uho|orecchio||n, pl. ušesa
nos|naso||m, pl. nosovi
usta|bocca|solo plurale|n pl.
zob|dente||m, pl. zobje|Bolijo me zobje. = Mi fanno male i denti.
lasje|capelli|plurale|m pl.|Ima dolge lase. = Ha i capelli lunghi.
vrat|collo||m, pl. vratovi
grlo|gola||n|Boli me grlo. = Ho mal di gola.
rama|spalla||f, pl. rame
roka|mano / braccio||f, pl. roke|Umij si roke! = Lavati le mani!
prst|dito||m, pl. prsti
noga|piede / gamba||f, pl. noge
koleno|ginocchio||n, pl. kolena
hrbet|schiena||m, pl. hrbti
trebuh|pancia||m, pl. trebuhi
srce|cuore||n, pl. srca
zdravnik|medico|f. zdravnica|m, pl. zdravniki|Moram k zdravniku. = Devo andare dal medico.
lekarna|farmacia||f, pl. lekarne
zdravilo|medicina||n, pl. zdravila
bolan|malato|f. bolna||Danes sem bolan. = Oggi sono malato.
zdrav|sano|f. zdrava
boleti|far male|boli me… = mi fa male…` },

{ id:"citta", name:"Città e trasporti", level:"A2", desc:"Muoversi in Slovenia", words:`
mesto|città||n, pl. mesta|Ljubljana je glavno mesto. = Lubiana è la capitale.
vas|paese / villaggio||f, pl. vasi
ulica|via||f, pl. ulice|Na kateri ulici živiš? = In che via abiti?
cesta|strada||f, pl. ceste
trg|piazza||m, pl. trgi
postaja|stazione / fermata||f, pl. postaje|Avtobusna postaja je blizu. = La stazione degli autobus è vicina.
avtobus|autobus||m, pl. avtobusi|Grem z avtobusom. = Vado in autobus.
vlak|treno||m, pl. vlaki
letališče|aeroporto||n, pl. letališča
avto|auto||m, pl. avti|Avto je na parkirišču. = L'auto è al parcheggio.
kolo|bicicletta||n, pl. kolesa|V službo grem s kolesom. = Vado al lavoro in bici.
taksi|taxi||m
hotel|albergo||m, pl. hoteli
trgovina|negozio||f, pl. trgovine
banka|banca||f, pl. banke
pošta|posta||f, pl. pošte
cerkev|chiesa||f, pl. cerkve
grad|castello||m, pl. gradovi|Ljubljanski grad je na hribu. = Il castello di Lubiana è sulla collina.
most|ponte||m, pl. mostovi
knjižnica|biblioteca||f, pl. knjižnice
park|parco||m, pl. parki
kavarna|caffè (locale)||f, pl. kavarne
gostilna|trattoria||f, pl. gostilne|Gremo na kosilo v gostilno. = Andiamo a pranzo in trattoria.
stranišče|bagno (WC)||n, pl. stranišča
semafor|semaforo||m, pl. semaforji
križišče|incrocio||n, pl. križišča
zemljevid|cartina||m, pl. zemljevidi
vozovnica|biglietto (trasporti)||f, pl. vozovnice
levo|a sinistra|||Zavijte levo. = Giri a sinistra.
desno|a destra
naravnost|dritto
blizu|vicino
daleč|lontano|||Ni daleč. = Non è lontano.` },

{ id:"natura", name:"Natura e meteo", level:"A2", desc:"Paesaggi, animali, tempo", words:`
vreme|tempo (meteo)||n|Kakšno je vreme? = Che tempo fa?
sonce|sole||n|Sonce sije. = Splende il sole.
dež|pioggia||m|Dežuje. = Piove.
sneg|neve||m|Sneži. = Nevica.
veter|vento||m, pl. vetrovi|Piha veter. = Tira vento.
oblak|nuvola||m, pl. oblaki
nebo|cielo||n
toplo|fa caldo|||Danes je toplo. = Oggi fa caldo.
hladno|fa fresco / freddo
mraz|freddo intenso||m|Zunaj je mraz. = Fuori fa freddo.
morje|mare||n, pl. morja|Gremo na morje. = Andiamo al mare.
gora|montagna||f, pl. gore|Triglav je najvišja gora. = Il Triglav è la montagna più alta.
hrib|collina||m, pl. hribi
jezero|lago||n, pl. jezera|Blejsko jezero = il lago di Bled
reka|fiume||f, pl. reke
gozd|bosco||m, pl. gozdovi
jama|grotta||f, pl. jame|Postojnska jama = le grotte di Postumia
drevo|albero||n, pl. drevesa
roža|fiore||f, pl. rože
travnik|prato||m, pl. travniki
pes|cane||m, pl. psi|Imam psa. = Ho un cane.
mačka|gatto||f, pl. mačke
ptič|uccello||m, pl. ptiči
konj|cavallo||m, pl. konji
krava|mucca||f, pl. krave
medved|orso||m, pl. medvedi|V Sloveniji živijo medvedi. = In Slovenia vivono gli orsi.
čebela|ape||f, pl. čebele|Slovenci so znani čebelarji. = Gli sloveni sono noti apicoltori.` },

{ id:"lavoro", name:"Lavoro e scuola", level:"A2", desc:"Ufficio, studio, oggetti", words:`
služba|lavoro (impiego)||f, pl. službe|Grem v službo. = Vado al lavoro.
delo|lavoro (attività)||n, pl. dela
pisarna|ufficio||f, pl. pisarne
sodelavec|collega|f. sodelavka|m, pl. sodelavci
šef|capo|f. šefica|m, pl. šefi
šola|scuola||f, pl. šole|Otroci so v šoli. = I bambini sono a scuola.
univerza|università||f, pl. univerze
učitelj|insegnante|f. učiteljica|m, pl. učitelji
študent|studente|f. študentka|m, pl. študenti
razred|classe||m, pl. razredi
knjiga|libro||f, pl. knjige|Ta knjiga je zanimiva. = Questo libro è interessante.
zvezek|quaderno||m, pl. zvezki
svinčnik|matita||m, pl. svinčniki
pisalo|penna||n, pl. pisala
denar|soldi||m|Nimam denarja. = Non ho soldi.
sestanek|riunione||m, pl. sestanki|Sestanek je ob devetih. = La riunione è alle nove.
vprašanje|domanda||n, pl. vprašanja
odgovor|risposta||m, pl. odgovori
jezik|lingua||m, pl. jeziki
beseda|parola||f, pl. besede|Kaj pomeni ta beseda? = Cosa significa questa parola?
stavek|frase||m, pl. stavki
izpit|esame||m, pl. izpiti|Jutri imam izpit. = Domani ho un esame.
naloga|compito||f, pl. naloge
domača naloga|compiti per casa||f` },

{ id:"vestiti", name:"Vestiti", level:"A2", desc:"Abbigliamento e accessori", words:`
obleka|vestito / abito||f, pl. obleke|Ta obleka ti lepo pristaja. = Questo vestito ti sta bene.
majica|maglietta||f, pl. majice
srajca|camicia||f, pl. srajce
hlače|pantaloni|solo plurale|f pl.|Kupil sem nove hlače. = Ho comprato dei pantaloni nuovi.
krilo|gonna||n, pl. krila
jakna|giacca / giubbotto||f, pl. jakne
plašč|cappotto||m, pl. plašči
pulover|maglione||m, pl. puloverji
čevlji|scarpe|sing. čevelj|m pl.|Ti čevlji so udobni. = Queste scarpe sono comode.
nogavice|calze||f pl.
kapa|berretto||f, pl. kape
klobuk|cappello||m, pl. klobuki
šal|sciarpa||m, pl. šali
rokavice|guanti||f pl.
pas|cintura||m, pl. pasovi
torba|borsa||f, pl. torbe
nahrbtnik|zaino||m, pl. nahrbtniki
očala|occhiali|solo plurale|n pl.
dežnik|ombrello||m, pl. dežniki|Vzemi dežnik! = Prendi l'ombrello!
kopalke|costume da bagno||f pl.
velikost|taglia||f, pl. velikosti|Katero velikost imate? = Che taglia porta?
obleči|mettersi (un vestito)|oblečem||Obleci jakno, zunaj je mraz. = Mettiti la giacca, fuori fa freddo.
sleči|togliersi|slečem
nositi|portare / indossare|nosim
poskusiti|provare|poskusim||Lahko poskusim? = Posso provarlo?` },

{ id:"fruttaverdura", name:"Frutta e verdura", level:"A2", desc:"Al mercato", words:`
jabolko|mela||n, pl. jabolka|Kilogram jabolk, prosim. = Un chilo di mele, per favore.
hruška|pera||f, pl. hruške
banana|banana||f, pl. banane
pomaranča|arancia||f, pl. pomaranče
limona|limone||f, pl. limone
grozdje|uva|collettivo|n
jagoda|fragola||f, pl. jagode
češnja|ciliegia||f, pl. češnje
breskev|pesca||f, pl. breskve
marelica|albicocca||f, pl. marelice
sliva|prugna||f, pl. slive
lubenica|anguria||f, pl. lubenice
oreh|noce||m, pl. orehi|Potica z orehi = potica alle noci
paradižnik|pomodoro||m, pl. paradižniki
kumara|cetriolo||f, pl. kumare
čebula|cipolla||f, pl. čebule
česen|aglio||m
korenje|carote|collettivo|n
paprika|peperone||f, pl. paprike
zelje|cavolo / crauti||n|Kislo zelje = crauti
fižol|fagioli||m
grah|piselli||m
goba|fungo||f, pl. gobe
buča|zucca||f, pl. buče|Bučno olje = olio di semi di zucca
bučka|zucchina||f, pl. bučke
jajčevec|melanzana||m, pl. jajčevci
špinača|spinaci||f
tržnica|mercato||f, pl. tržnice|Ob sobotah grem na tržnico. = Il sabato vado al mercato.
kilogram|chilogrammo|colloquiale: kila||Pol kile paradižnika. = Mezzo chilo di pomodori.` },

{ id:"professioni", name:"Professioni", level:"A2", desc:"Che lavoro fai?", words:`
zdravnik|medico|f. zdravnica|m, pl. zdravniki
medicinska sestra|infermiera||f
odvetnik|avvocato|f. odvetnica|m, pl. odvetniki
inženir|ingegnere|f. inženirka|m, pl. inženirji|Sem inženir. = Sono ingegnere.
kuhar|cuoco|f. kuharica|m, pl. kuharji
natakar|cameriere|f. natakarica|m, pl. natakarji|Natakar, račun prosim! = Cameriere, il conto per favore!
prodajalec|commesso|f. prodajalka|m, pl. prodajalci
voznik|autista|f. voznica|m, pl. vozniki
policist|poliziotto|f. policistka|m, pl. policisti
gasilec|pompiere||m, pl. gasilci
kmet|contadino|f. kmetica|m, pl. kmetje
delavec|operaio / lavoratore|f. delavka|m, pl. delavci
novinar|giornalista|f. novinarka|m, pl. novinarji
programer|programmatore|f. programerka|m, pl. programerji
frizer|parrucchiere|f. frizerka|m, pl. frizerji
zobozdravnik|dentista|f. zobozdravnica|m, pl. zobozdravniki
uradnik|impiegato (pubblico)|f. uradnica|m, pl. uradniki
igralec|attore|f. igralka|m, pl. igralci
pevec|cantante|f. pevka|m, pl. pevci
pisatelj|scrittore|f. pisateljica|m, pl. pisatelji|Cankar je znan slovenski pisatelj. = Cankar è un noto scrittore sloveno.
slikar|pittore|f. slikarka|m, pl. slikarji
mehanik|meccanico||m, pl. mehaniki
pek|fornaio||m, pl. peki
mesar|macellaio||m, pl. mesarji
upokojenec|pensionato|f. upokojenka|m, pl. upokojenci
brezposeln|disoccupato|f. brezposelna` },

{ id:"negozi", name:"Negozi e soldi", level:"A2", desc:"Fare acquisti e pagare", words:`
evro|euro||m, pl. evri|To stane pet evrov. = Costa cinque euro.
cent|centesimo||m, pl. centi
cena|prezzo||f, pl. cene
račun|conto / scontrino / fattura||m, pl. računi
blagajna|cassa||f, pl. blagajne|Plačate na blagajni. = Pagate alla cassa.
kartica|carta (di credito)||f, pl. kartice
gotovina|contanti||f|Plačam z gotovino. = Pago in contanti.
drobiž|spiccioli||m
kovanec|moneta||m, pl. kovanci
bankovec|banconota||m, pl. bankovci
bankomat|bancomat||m, pl. bankomati
popust|sconto||m, pl. popusti|Ali imate popust za študente? = Avete uno sconto per studenti?
razprodaja|saldi||f, pl. razprodaje
pekarna|panetteria||f, pl. pekarne
mesnica|macelleria||f, pl. mesnice
knjigarna|libreria||f, pl. knjigarne
vrečka|sacchetto||f, pl. vrečke|Ali potrebujete vrečko? = Le serve un sacchetto?
kupec|cliente / acquirente||m, pl. kupci
stati|costare|stane = costa||Koliko stane? = Quanto costa?
zapraviti|spendere (sprecare)|zapravim
varčevati|risparmiare|varčujem
menjati|cambiare (soldi, cose)|menjam
vrniti|restituire|vrnem||Ali lahko vrnem to majico? = Posso restituire questa maglietta?` },

{ id:"tempolibero", name:"Tempo libero e sport", level:"A2", desc:"Hobby, sport, uscite", words:`
prosti čas|tempo libero||m|Kaj delaš v prostem času? = Cosa fai nel tempo libero?
hobi|hobby||m, pl. hobiji
šport|sport||m, pl. športi
nogomet|calcio||m
košarka|pallacanestro||f
smučanje|sci||n|Smučanje je v Sloveniji zelo priljubljeno. = Lo sci è molto popolare in Slovenia.
smučati|sciare|smučam
plavati|nuotare|plavam
teči|correre|tečem
kolesariti|andare in bici|kolesarim
planinariti|fare escursioni in montagna|planinarim||Ob vikendih planinarim. = Nel weekend vado in montagna.
hoditi|camminare / frequentare|hodim
plesati|ballare|plešem
pesem|canzone / poesia||f, pl. pesmi
glasba|musica||f|Kakšno glasbo poslušaš? = Che musica ascolti?
poslušati|ascoltare|poslušam
film|film||m, pl. filmi
kino|cinema||m|Gremo v kino? = Andiamo al cinema?
gledališče|teatro||n, pl. gledališča
koncert|concerto||m, pl. koncerti
muzej|museo||m, pl. muzeji
razstava|mostra||f, pl. razstave
izlet|gita||m, pl. izleti|V nedeljo gremo na izlet. = Domenica andiamo in gita.
tekma|partita / gara||f, pl. tekme
zmagati|vincere|zmagam
izgubiti|perdere|izgubim
risati|disegnare|rišem
fotografirati|fotografare|fotografiram
vikend|fine settimana||m, pl. vikendi` },

{ id:"emozioni", name:"Emozioni e carattere", level:"A2", desc:"Come ti senti, come sei", words:`
vesel|allegro / contento|f. vesela||Vesel sem, da si tukaj. = Sono contento che tu sia qui.
žalosten|triste|f. žalostna
jezen|arrabbiato|f. jezna
zaskrbljen|preoccupato|f. zaskrbljena
prestrašen|spaventato|f. prestrašena
presenečen|sorpreso|f. presenečena
zaljubljen|innamorato|f. zaljubljena
osamljen|solo / solitario|f. osamljena
ponosen|orgoglioso|f. ponosna
nervozen|nervoso|f. nervozna
miren|calmo|f. mirna
prijazen|gentile|f. prijazna||Hvala, zelo ste prijazni. = Grazie, è molto gentile.
nesramen|maleducato|f. nesramna
pameten|intelligente|f. pametna
neumen|stupido|f. neumna
len|pigro|f. lena
priden|diligente / bravo|f. pridna
smešen|buffo / divertente|f. smešna
resen|serio|f. resna
sramežljiv|timido|f. sramežljiva
zgovoren|chiacchierone|f. zgovorna
pošten|onesto|f. poštena
radoveden|curioso|f. radovedna
potrpežljiv|paziente|f. potrpežljiva
sreča|felicità / fortuna||f|Veliko sreče! = Tanta fortuna!
strah|paura||m|Strah me je. = Ho paura.
ljubezen|amore||f
jeza|rabbia||f
dolgčas|noia||m|Dolgčas mi je. = Mi annoio.
čustvo|emozione||n, pl. čustva` },

{ id:"verbi2", name:"Verbi di tutti i giorni", level:"A2", desc:"Routine, azioni, movimento", words:`
začeti|cominciare|začnem||Film se začne ob osmih. = Il film comincia alle otto.
končati|finire|končam
vprašati|chiedere (domandare)|vprašam
odgovoriti|rispondere|odgovorim
pomagati|aiutare|pomagam||Ti lahko pomagam? = Posso aiutarti?
iskati|cercare|iščem||Iščem ključe. = Cerco le chiavi.
najti|trovare|najdem
dati|dare|dam
vzeti|prendere|vzamem||Vzamem to. = Prendo questo.
prinesti|portare (qui)|prinesem||Prinesi mi vodo, prosim. = Portami l'acqua, per favore.
vrniti se|tornare|vrnem se||Vrnem se ob sedmih. = Torno alle sette.
ostati|restare|ostanem
sedeti|stare seduto|sedim
stati|stare in piedi|stojim
vstati|alzarsi|vstanem||Vstanem ob šestih. = Mi alzo alle sei.
zbuditi se|svegliarsi|zbudim se
umiti se|lavarsi|umijem se
tuširati se|farsi la doccia|tuširam se
voziti|guidare|vozim
peljati se|andare (con un mezzo)|peljem se||Peljem se z vlakom. = Vado in treno.
leteti|volare|letim
poklicati|chiamare (telefonare)|pokličem||Pokliči me jutri. = Chiamami domani.
poslati|inviare|pošljem
srečati|incontrare|srečam
obiskati|visitare / andare a trovare|obiščem||Obiskala bom babico. = Andrò a trovare la nonna.
pozabiti|dimenticare|pozabim
spomniti se|ricordarsi|spomnim se
upati|sperare|upam
verjeti|credere|verjamem
želeti|desiderare|želim||Kaj želite? = Cosa desidera?
potrebovati|aver bisogno|potrebujem||Potrebujem pomoč. = Ho bisogno di aiuto.
smeti|potere (permesso)|smem||Smem vstopiti? = Posso entrare?` },

{ id:"preposizioni", name:"Preposizioni", level:"A2", desc:"Ognuna vuole il suo caso", words:`
v|in (+ locativo: stato; + accusativo: moto)|||Sem v Ljubljani. Grem v Ljubljano. = Sono a Lubiana. Vado a Lubiana.
na|su / a (+ loc. stato; + acc. moto)|||Sem na morju. Grem na morje. = Sono al mare. Vado al mare.
iz|da / fuori da (+ genitivo)|||Sem iz Italije. = Vengo dall'Italia.
z / s|con (+ strumentale)|s davanti a p, t, k, c, č, s, š, f, h||Kava z mlekom. = Caffè con latte.
k / h|verso / da (+ dativo)|h davanti a k e g||Grem k zdravniku. = Vado dal medico.
pri|presso / da (+ locativo)|||Sem pri zdravniku. = Sono dal medico.
po|dopo / per (+ locativo)|||Po kosilu grem spat. = Dopo pranzo vado a dormire.
o|di / su (argomento) (+ locativo)|||Govoriva o filmu. = Parliamo del film.
ob|alle (ore) / lungo (+ locativo)|||Ob petih. = Alle cinque.
za|per / dietro|||Darilo za mamo. = Un regalo per la mamma.
pred|davanti a / prima di|||Pred hišo je avto. = Davanti alla casa c'è un'auto.
med|tra / durante|||Med tednom delam. = Durante la settimana lavoro.
nad|sopra
pod|sotto|||Mačka je pod mizo. = Il gatto è sotto il tavolo.
brez|senza (+ genitivo)|||Čaj brez sladkorja. = Tè senza zucchero.
do|fino a (+ genitivo)|||Do jutri! = A domani!
od|da (+ genitivo)|||Od ponedeljka do petka. = Da lunedì a venerdì.
čez|tra (tempo) / attraverso (+ accusativo)|||Čez eno uro. = Tra un'ora.
okoli|intorno a (+ genitivo)
poleg|accanto a (+ genitivo)
zaradi|a causa di (+ genitivo)|||Zaradi dežja ostanem doma. = A causa della pioggia resto a casa.
proti|verso / contro (+ dativo)
skozi|attraverso (+ accusativo)
namesto|invece di (+ genitivo)
kljub|nonostante (+ dativo)` },

{ id:"tempo2", name:"Quando? Espressioni di tempo", level:"A2", desc:"Ore, frequenza, passato e futuro", words:`
minuta|minuto||f, pl. minute|Pet minut, prosim. = Cinque minuti, per favore.
sekunda|secondo||f, pl. sekunde
četrt|quarto (d'ora)|||Četrt na tri. = Le due e un quarto.
zgodaj|presto (di buon'ora)
pozno|tardi|||Prepozno je. = È troppo tardi.
kmalu|presto (fra poco)
takoj|subito
včasih|a volte
pogosto|spesso
redko|raramente
vsak dan|ogni giorno
zjutraj|di mattina
dopoldne|in mattinata
opoldne|a mezzogiorno
zvečer|di sera
ponoči|di notte
letos|quest'anno
lani|l'anno scorso
prejšnji teden|la settimana scorsa
naslednji teden|la settimana prossima
pojutrišnjem|dopodomani
predvčerajšnjim|l'altro ieri
koledar|calendario||m, pl. koledarji
rojstni dan|compleanno||m|Kdaj imaš rojstni dan? = Quando è il tuo compleanno?
praznik|festa / festività||m, pl. prazniki
že|già|||Že vem. = Lo so già.
še|ancora|||Še eno pivo. = Un'altra birra.` },

{ id:"viaggi", name:"Viaggi e vacanze", level:"B1", desc:"Partire, dormire, visitare", words:`
potovanje|viaggio||n, pl. potovanja|Srečno pot! = Buon viaggio!
počitnice|vacanze|solo plurale|f pl.|Kam greš na počitnice? = Dove vai in vacanza?
dopust|ferie||m|Avgusta sem na dopustu. = Ad agosto sono in ferie.
letalo|aereo||n, pl. letala
let|volo||m, pl. leti|Let ima zamudo. = Il volo è in ritardo.
prtljaga|bagaglio||f
kovček|valigia||m, pl. kovčki
potni list|passaporto||m, pl. potni listi
osebna izkaznica|carta d'identità||f
meja|confine||f, pl. meje
odhod|partenza||m, pl. odhodi
prihod|arrivo||m, pl. prihodi
zamuda|ritardo||f, pl. zamude
rezervacija|prenotazione||f, pl. rezervacije
nastanitev|alloggio||f, pl. nastanitve
turist|turista|f. turistka|m, pl. turisti
vodič|guida (persona o libro)||m, pl. vodiči
znamenitost|attrazione turistica||f, pl. znamenitosti
razgled|panorama||m, pl. razgledi|Z gradu je lep razgled. = Dal castello c'è un bel panorama.
plaža|spiaggia||f, pl. plaže
kamp|campeggio||m, pl. kampi
šotor|tenda||m, pl. šotori
vinjeta|vignetta autostradale|in Slovenia è obbligatoria|f, pl. vinjete|Ne pozabi kupiti vinjete! = Non dimenticare di comprare la vignetta!
avtocesta|autostrada||f, pl. avtoceste
bencinski servis|distributore di benzina||m
parkirišče|parcheggio||n, pl. parkirišča
najeti|noleggiare / affittare|najamem||Najeli smo avto. = Abbiamo noleggiato un'auto.
rezervirati|prenotare|rezerviram
zamuditi|perdere (un mezzo) / fare tardi|zamudim||Zamudil sem vlak. = Ho perso il treno.
prispeti|arrivare|prispem
spakirati|fare la valigia|spakiram` },

{ id:"tecnologia", name:"Tecnologia e comunicazione", level:"B1", desc:"Telefono, computer, internet", words:`
prenosnik|computer portatile||m, pl. prenosniki
mobitel|cellulare||m, pl. mobiteli|Mobitel se mi je izpraznil. = Mi si è scaricato il cellulare.
zaslon|schermo||m, pl. zasloni
tipkovnica|tastiera||f, pl. tipkovnice
miška|mouse||f, pl. miške
splet|web / internet||m
spletna stran|sito web||f
e-pošta|e-mail (posta elettronica)||f|Pošlji mi e-pošto. = Mandami un'e-mail.
sporočilo|messaggio||n, pl. sporočila|Dobil sem tvoje sporočilo. = Ho ricevuto il tuo messaggio.
geslo|password||n, pl. gesla
uporabnik|utente||m, pl. uporabniki
aplikacija|app||f, pl. aplikacije
datoteka|file||f, pl. datoteke
mapa|cartella||f, pl. mape
polnilec|caricatore||m, pl. polnilci|Imaš polnilec? = Hai un caricatore?
baterija|batteria||f, pl. baterije
omrežje|rete||n, pl. omrežja
povezava|connessione / link||f, pl. povezave
posodobitev|aggiornamento||f, pl. posodobitve
natisniti|stampare|natisnem
prenesti|scaricare / trasferire|prenesem
shraniti|salvare|shranim||Ne pozabi shraniti datoteke. = Non dimenticare di salvare il file.
izbrisati|cancellare|izbrišem
klikniti|cliccare|kliknem
napolniti|ricaricare|napolnim` },

{ id:"casa2", name:"Casa e faccende", level:"B1", desc:"Mobili, elettrodomestici, pulizie", words:`
pohištvo|mobili||n
omara|armadio||f, pl. omare
kavč|divano||m, pl. kavči
polica|scaffale / mensola||f, pl. police
preproga|tappeto||f, pl. preproge
ogledalo|specchio||n, pl. ogledala
svetilka|lampada||f, pl. svetilke
hladilnik|frigorifero||m, pl. hladilniki|Mleko je v hladilniku. = Il latte è nel frigorifero.
pečica|forno||f, pl. pečice
štedilnik|fornello / cucina||m, pl. štedilniki
pomivalni stroj|lavastoviglie||m
pralni stroj|lavatrice||m
sesalnik|aspirapolvere||m, pl. sesalniki
smeti|spazzatura|solo plurale|f pl.|Odnesi smeti, prosim. = Porta fuori la spazzatura, per favore.
stopnice|scale|solo plurale|f pl.
dvigalo|ascensore||n, pl. dvigala
balkon|balcone||m, pl. balkoni
klet|cantina||f, pl. kleti
streha|tetto||f, pl. strehe
najemnina|affitto||f, pl. najemnine|Najemnina je previsoka. = L'affitto è troppo alto.
selitev|trasloco||f, pl. selitve
pospraviti|riordinare|pospravim||Pospravi svojo sobo! = Metti in ordine la tua stanza!
pomivati posodo|lavare i piatti|pomivam posodo
prati perilo|fare il bucato|perem perilo
likati|stirare|likam
sesati|passare l'aspirapolvere|sesam
preseliti se|traslocare|preselim se` },

{ id:"salute2", name:"Salute e benessere", level:"B1", desc:"Sintomi, visite, cure", words:`
bolečina|dolore||f, pl. bolečine
vročina|febbre||f|Imam vročino. = Ho la febbre.
prehlad|raffreddore||m|Prehlajen sem. = Sono raffreddato.
gripa|influenza||f
kašelj|tosse||m
glavobol|mal di testa||m
alergija|allergia||f, pl. alergije|Imam alergijo na oreške. = Sono allergico alla frutta secca.
rana|ferita||f, pl. rane
recept|ricetta (medica o di cucina)||m, pl. recepti
tableta|compressa||f, pl. tablete
pregled|visita / controllo||m, pl. pregledi
ambulanta|ambulatorio||f, pl. ambulante
urgenca|pronto soccorso||f
rešilec|ambulanza||m, pl. rešilci
zavarovanje|assicurazione||n, pl. zavarovanja
zdravstvena kartica|tessera sanitaria||f
kri|sangue||f
pritisk|pressione||m
poškodba|infortunio||f, pl. poškodbe
počutiti se|sentirsi|počutim se||Kako se počutiš? = Come ti senti?
kašljati|tossire|kašljam
kihati|starnutire|kiham
zlomiti si|rompersi (un osso)|zlomim si||Zlomil si je nogo. = Si è rotto la gamba.
zdraviti|curare|zdravim
naročiti se|prendere appuntamento|naročim se||Rad bi se naročil pri zdravniku. = Vorrei prendere un appuntamento dal medico.
počivati|riposare|počivam` },

{ id:"lavoro2", name:"Mondo del lavoro", level:"B1", desc:"Contratti, colloqui, carriera", words:`
podjetje|azienda||n, pl. podjetja|Delam v majhnem podjetju. = Lavoro in una piccola azienda.
delodajalec|datore di lavoro||m, pl. delodajalci
zaposlen|occupato / dipendente|f. zaposlena
plača|stipendio||f, pl. plače
pogodba|contratto||f, pl. pogodbe
prošnja|domanda (di lavoro)||f, pl. prošnje
razgovor|colloquio||m, pl. razgovori|Jutri imam razgovor za službo. = Domani ho un colloquio di lavoro.
izkušnje|esperienza (lavorativa)|plurale|f pl.
življenjepis|curriculum||m, pl. življenjepisi
bolniška|malattia (congedo)||f|Danes sem na bolniški. = Oggi sono in malattia.
nadure|straordinari||f pl.
rok|scadenza / termine||m, pl. roki
projekt|progetto||m, pl. projekti
poročilo|relazione / rapporto||n, pl. poročila
stranka|cliente / partito politico||f, pl. stranke
dobiček|profitto||m, pl. dobički
zaposliti|assumere|zaposlim
odpustiti|licenziare|odpustim
upokojiti se|andare in pensione|upokojim se
napredovati|fare carriera / essere promosso|napredujem
predstaviti|presentare|predstavim||Naj se predstavim. = Permettetemi di presentarmi.
dogovoriti se|accordarsi|dogovorim se||Dogovorimo se za sestanek. = Mettiamoci d'accordo per una riunione.` },

{ id:"societa", name:"Società e notizie", level:"B1", desc:"Media, politica, cultura", words:`
novice|notizie||f pl.|Ali si slišal novice? = Hai sentito le notizie?
časopis|giornale||m, pl. časopisi
revija|rivista||f, pl. revije
članek|articolo||m, pl. članki
televizija|televisione||f
vlada|governo||f, pl. vlade
država|stato / paese||f, pl. države
predsednik|presidente|f. predsednica|m, pl. predsedniki
zakon|legge / matrimonio||m, pl. zakoni
volitve|elezioni||f pl.
občina|comune||f, pl. občine
prebivalec|abitante||m, pl. prebivalci|Slovenija ima dva milijona prebivalcev. = La Slovenia ha due milioni di abitanti.
družba|società / compagnia||f, pl. družbe
gospodarstvo|economia||n
kultura|cultura||f
zgodovina|storia||f
vera|fede / religione||f
problem|problema||m, pl. problemi
rešitev|soluzione||f, pl. rešitve
mnenje|opinione||n, pl. mnenja|Po mojem mnenju… = Secondo me…
strinjati se|essere d'accordo|strinjam se||Strinjam se s tabo. = Sono d'accordo con te.
razpravljati|discutere|razpravljam
voliti|votare|volim` },

{ id:"ambiente", name:"Ambiente e clima", level:"B1", desc:"Natura, energia, fenomeni", words:`
okolje|ambiente||n
podnebje|clima||n
narava|natura||f|Slovenci imajo radi naravo. = Gli sloveni amano la natura.
onesnaženje|inquinamento||n
odpadki|rifiuti||m pl.
ločevanje odpadkov|raccolta differenziata||n
recikliranje|riciclo||n
energija|energia||f
elektrika|elettricità||f
ogrevanje|riscaldamento||n
zrak|aria||m|Svež zrak = aria fresca
zemlja|terra / suolo||f
žival|animale||f, pl. živali
rastlina|pianta||f, pl. rastline
nevihta|temporale||f, pl. nevihte
toča|grandine||f
megla|nebbia||f|Zjutraj je megla. = La mattina c'è nebbia.
burja|bora (vento)||f|Na Krasu piha burja. = Sul Carso soffia la bora.
poplava|alluvione||f, pl. poplave
suša|siccità||f
potres|terremoto||m, pl. potresi
temperatura|temperatura||f, pl. temperature
zaščititi|proteggere|zaščitim
ločevati|separare / differenziare|ločujem||Doma ločujemo odpadke. = A casa facciamo la differenziata.` },

{ id:"aspetto", name:"Verbi: coppie di aspetto", level:"B1", desc:"Imperfettivo (azione in corso) e perfettivo (azione conclusa)", words:`
narediti|fare (perf.)|imperf.: delati||Naredil sem nalogo. = Ho fatto il compito.
napisati|scrivere (perf.)|imperf.: pisati||Napisala sem pismo. = Ho scritto (finito) la lettera.
prebrati|leggere tutto (perf.)|imperf.: brati
popiti|bere tutto (perf.)|imperf.: piti
pojesti|mangiare tutto (perf.)|imperf.: jesti||Pojej juho! = Finisci la zuppa!
kupovati|comprare (imperf.)|perf.: kupiti||Ob sobotah kupujem na tržnici. = Il sabato faccio la spesa al mercato.
plačevati|pagare (imperf.)|perf.: plačati
odpirati|aprire (imperf.)|perf.: odpreti
zapirati|chiudere (imperf.)|perf.: zapreti||Trgovine zapirajo ob osmih. = I negozi chiudono alle otto.
dajati|dare (imperf.)|perf.: dati
jemati|prendere (imperf.)|perf.: vzeti
prihajati|arrivare (imperf.)|perf.: priti
oditi|andarsene (perf.)|imperf.: odhajati||Vlak je že odšel. = Il treno è già partito.
vračati se|tornare (imperf.)|perf.: vrniti se
začenjati|cominciare (imperf.)|perf.: začeti
naučiti se|imparare (perf.)|imperf.: učiti se||Naučil sem se slovensko. = Ho imparato lo sloveno.
skuhati|cucinare (perf.)|imperf.: kuhati
pogledati|guardare (un attimo) (perf.)|imperf.: gledati||Poglej! = Guarda!
klicati|chiamare (imperf.)|perf.: poklicati
pošiljati|inviare (imperf.)|perf.: poslati
pozabljati|dimenticare (imperf.)|perf.: pozabiti
spoznati|conoscere (fare conoscenza) (perf.)|imperf.: spoznavati||Lepo te je spoznati. = Piacere di conoscerti.
odločiti se|decidere (perf.)|imperf.: odločati se
sprejeti|accettare / ricevere (perf.)|imperf.: sprejemati` },

{ id:"connettivi", name:"Connettivi e avverbi", level:"B1", desc:"Per costruire frasi lunghe", words:`
in|e|||Kruh in mleko. = Pane e latte.
ali|o / oppure|anche: particella di domanda
ampak|ma|||Rad bi šel, ampak nimam časa. = Vorrei andare, ma non ho tempo.
toda|ma (più formale)
vendar|tuttavia
zato|perciò|||Dežuje, zato ostanem doma. = Piove, perciò resto a casa.
torej|quindi / dunque
če|se|||Če imaš čas, pridi. = Se hai tempo, vieni.
ko|quando (non nelle domande)|||Ko pridem domov, te pokličem. = Quando arrivo a casa ti chiamo.
čeprav|sebbene / anche se|||Čeprav je mraz, grem ven. = Anche se fa freddo, esco.
medtem ko|mentre
preden|prima che / prima di|||Preden greš, me pokliči. = Prima di andare, chiamami.
da|che (congiunzione)|||Mislim, da ima prav. = Penso che abbia ragione.
potem|poi / dopo
nato|in seguito
najprej|prima di tutto
na koncu|alla fine
šele|solo / non prima di|||Pridem šele jutri. = Arrivo solo domani.
spet|di nuovo
skoraj|quasi
verjetno|probabilmente
res|davvero / vero|||Res? = Davvero?
tudi|anche|||Tudi jaz. = Anch'io.
niti|nemmeno
samo|solo / soltanto
predvsem|soprattutto
na primer|per esempio
kljub temu|nonostante ciò` },

{ id:"idiomi", name:"Espressioni colloquiali", level:"B1", desc:"Per parlare come un locale", words:`
Ni problema|Nessun problema
Kar naprej|Avanti / Entri pure / Prego, continui
Daj no!|Dai! / Ma va'!
Saj res|Ah già / È vero
Bomo videli|Vedremo
Kaj pa vem|Che ne so
Ni panike|Niente panico
Vseeno mi je|Per me è uguale
Itak|Ovvio / Comunque|molto colloquiale
Kako gre?|Come va?
Gre|Va / Si fa / Ok
Škoda|Peccato|||Škoda, da ne moreš priti. = Peccato che tu non possa venire.
Pazi!|Attento!
Mudi se mi|Ho fretta
Kaj se dogaja?|Che succede?
Lepo te je videti|Che bello vederti
Kar tako|Così, senza motivo
Pa kaj?|E allora?
Ni šans|Non c'è verso / Impossibile|colloquiale
Enako|Altrettanto|risposta a "lep dan!"
Dober tek|Buon appetito
Srečno|Buona fortuna / Ciao (congedo)
Hvala za vse|Grazie di tutto
Vse bo v redu|Andrà tutto bene` }
];
