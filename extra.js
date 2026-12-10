/* LETTURE e FALSI AMICI
   Letture: s = frasi [sloveno, italiano]; g = glossario delle forme che compaiono nel testo; q = domande [domanda, opzioni, indice giusta] */
window.SLO_EXTRA = {
readings: [
{ id:"ljubljana", title:"Ljubljana", it:"Lubiana", level:"A1", s:[
 ["Ljubljana je glavno mesto Slovenije.","Lubiana è la capitale della Slovenia."],
 ["Ima približno tristo tisoč prebivalcev.","Ha circa trecentomila abitanti."],
 ["Skozi mesto teče reka Ljubljanica.","Attraverso la città scorre il fiume Ljubljanica."],
 ["Na hribu nad mestom je grad.","Sulla collina sopra la città c'è il castello."],
 ["V centru sta Prešernov trg in Tromostovje.","In centro ci sono piazza Prešeren e il Triplice ponte."],
 ["Simbol mesta je zmaj.","Il simbolo della città è il drago."],
 ["Na Zmajskem mostu so štirje zmaji.","Sul Ponte dei Draghi ci sono quattro draghi."],
 ["Center je zaprt za avtomobile, zato veliko ljudi hodi peš ali se vozi s kolesom.","Il centro è chiuso alle auto, perciò molte persone vanno a piedi o in bicicletta."]],
 g:{glavno:"principale (glavno mesto = capitale)",slovenije:"della Slovenia (genitivo)",ima:"ha",približno:"circa",prebivalcev:"abitanti (gen. plurale)",skozi:"attraverso",teče:"scorre",reka:"fiume",hribu:"collina (locativo)",nad:"sopra",mestom:"città (strumentale)",centru:"centro (locativo)",sta:"sono (duale: sono due!)",tromostovje:"Triplice ponte",simbol:"simbolo",mesta:"della città (genitivo)",zmaj:"drago",zmajskem:"dei draghi (aggettivo)",mostu:"ponte (locativo)",zmaji:"draghi",zaprt:"chiuso",avtomobile:"automobili (accusativo)",ljudi:"persone (genitivo)",hodi:"va, cammina",peš:"a piedi",vozi:"va (con un mezzo)",kolesom:"bicicletta (strumentale)"},
 q:[["Come si chiama il fiume di Lubiana?",["Ljubljanica","Sava","Soča"],0],["Qual è il simbolo della città?",["il drago","l'orso","l'aquila"],0],["Cosa c'è sulla collina sopra la città?",["il castello","una chiesa","un lago"],0]]},

{ id:"bled", title:"Bled", it:"Bled", level:"A2", s:[
 ["Bled je majhno mesto na Gorenjskem.","Bled è una piccola città dell'Alta Carniola."],
 ["Znano je po jezeru z otokom.","È famosa per il lago con l'isola."],
 ["Na otoku stoji cerkev.","Sull'isola sorge una chiesa."],
 ["Do otoka se pripeljemo s pletno, tradicionalnim lesenim čolnom.","Sull'isola si arriva con la pletna, una tradizionale barca di legno."],
 ["V cerkvi je zvon želja.","Nella chiesa c'è la campana dei desideri."],
 ["Nad jezerom na skali stoji Blejski grad.","Sopra il lago, su una roccia, sorge il castello di Bled."],
 ["Tukaj morate poskusiti kremno rezino, znano blejsko sladico.","Qui dovete assaggiare la kremna rezina, il famoso dolce di Bled."]],
 g:{majhno:"piccola",gorenjskem:"Alta Carniola (locativo)",znano:"famosa / nota",jezeru:"lago (locativo)",otokom:"isola (strumentale)",otoku:"isola (locativo)",otoka:"isola (genitivo)",stoji:"sta, sorge",pripeljemo:"arriviamo (con un mezzo)",pletno:"pletna (barca tipica)",tradicionalnim:"tradizionale",lesenim:"di legno",čolnom:"barca (strumentale)",cerkvi:"chiesa (locativo)",zvon:"campana",želja:"dei desideri",jezerom:"lago (strumentale)",skali:"roccia (locativo)",blejski:"di Bled",morate:"dovete",poskusiti:"assaggiare / provare",kremno:"alla crema",rezino:"fetta (rezina)",blejsko:"di Bled"},
 q:[["Come si arriva all'isola?",["con la pletna, una barca di legno","a nuoto","in autobus"],0],["Cosa c'è nella chiesa dell'isola?",["la campana dei desideri","un museo","un ristorante"],0],["Qual è il dolce tipico di Bled?",["la kremna rezina","la potica","il gelato al pistacchio"],0]]},

{ id:"piran", title:"Piran", it:"Pirano", level:"A2", s:[
 ["Piran je staro mesto ob morju.","Pirano è una città antica sul mare."],
 ["Slovenska obala je dolga le približno sedeminštirideset kilometrov.","La costa slovena è lunga solo circa quarantasette chilometri."],
 ["Glavni trg se imenuje Tartinijev trg.","La piazza principale si chiama piazza Tartini."],
 ["Giuseppe Tartini je bil slaven violinist in skladatelj, rojen v Piranu.","Giuseppe Tartini era un famoso violinista e compositore, nato a Pirano."],
 ["V Piranu se slišita slovenščina in italijanščina.","A Pirano si sentono lo sloveno e l'italiano."],
 ["Blizu so soline, kjer še danes pridelujejo sol.","Vicino ci sono le saline, dove ancora oggi si produce il sale."]],
 g:{staro:"antica / vecchia",ob:"presso, lungo",morju:"mare (locativo)",obala:"costa",dolga:"lunga",le:"solo",kilometrov:"chilometri (gen. plurale)",glavni:"principale",imenuje:"si chiama",bil:"era / è stato",slaven:"famoso",skladatelj:"compositore",rojen:"nato",piranu:"Pirano (locativo)",slišita:"si sentono (duale)",soline:"saline",kjer:"dove",še:"ancora",pridelujejo:"producono",sol:"sale"},
 q:[["Come si chiama la piazza principale?",["piazza Tartini","piazza Prešeren","piazza Unità"],0],["Quali lingue si sentono a Pirano?",["sloveno e italiano","sloveno e tedesco","solo sloveno"],0],["Cosa si produce nelle saline?",["sale","vino","olio"],0]]},

{ id:"potica", title:"Potica", it:"La potica", level:"A2", s:[
 ["Potica je tradicionalna slovenska sladica.","La potica è un dolce tradizionale sloveno."],
 ["Pečemo jo predvsem za praznike, za božič in veliko noč.","La prepariamo soprattutto per le feste, a Natale e a Pasqua."],
 ["Testo namažemo z nadevom in ga zvijemo.","Spalmiamo il ripieno sull'impasto e lo arrotoliamo."],
 ["Najbolj znana je orehova potica.","La più famosa è la potica alle noci."],
 ["Obstaja pa več kot osemdeset različnih nadevov.","Ma esistono più di ottanta ripieni diversi."],
 ["Pečemo jo v posebnem okroglem modelu z luknjo na sredini.","La cuociamo in uno stampo rotondo speciale con un buco al centro."]],
 g:{tradicionalna:"tradizionale",pečemo:"cuociamo / inforniamo",jo:"la",predvsem:"soprattutto",praznike:"feste (accusativo)",božič:"Natale",veliko:"grande (velika noč = Pasqua)",noč:"notte (velika noč = Pasqua)",testo:"impasto",namažemo:"spalmiamo",nadevom:"ripieno (strumentale)",ga:"lo",zvijemo:"arrotoliamo",najbolj:"il più",orehova:"alle noci",obstaja:"esiste",pa:"ma / però",več:"più",kot:"di / come",različnih:"diversi (genitivo)",nadevov:"ripieni (gen. plurale)",posebnem:"speciale (locativo)",okroglem:"rotondo (locativo)",modelu:"stampo (locativo)",luknjo:"buco (strumentale)",sredini:"centro (locativo)"},
 q:[["Quando si prepara di solito la potica?",["a Natale e a Pasqua","ogni lunedì","solo d'estate"],0],["Qual è la potica più famosa?",["alle noci","al cioccolato","alla frutta"],0],["In che stampo si cuoce?",["rotondo con un buco al centro","quadrato","senza stampo"],0]]},

{ id:"kurent", title:"Kurentovanje", it:"Il carnevale di Ptuj", level:"B1", s:[
 ["Kurentovanje je najbolj znan slovenski pustni karneval.","Il Kurentovanje è il carnevale più famoso della Slovenia."],
 ["Poteka na Ptuju, v najstarejšem slovenskem mestu.","Si svolge a Ptuj, la città più antica della Slovenia."],
 ["Glavni lik je kurent, ki nosi kožuh iz ovčje kože, rogove in dolg rdeč jezik.","Il personaggio principale è il kurent, che indossa una pelliccia di pecora, corna e una lunga lingua rossa."],
 ["Okoli pasu ima velike zvonce.","Intorno alla vita ha grandi campanacci."],
 ["Ljudje verjamejo, da kurenti s hrupom preženejo zimo in prikličejo pomlad.","La gente crede che i kurenti, con il loro rumore, scaccino l'inverno e richiamino la primavera."],
 ["Leta 2017 so obhode kurentov vpisali na Unescov seznam nesnovne kulturne dediščine.","Nel 2017 i giri dei kurenti sono stati iscritti nella lista UNESCO del patrimonio culturale immateriale."]],
 g:{najbolj:"il più",pustni:"di carnevale",poteka:"si svolge",ptuju:"Ptuj (locativo)",najstarejšem:"il più antico (locativo)",slovenskem:"sloveno (locativo)",lik:"personaggio",nosi:"indossa / porta",kožuh:"pelliccia",ovčje:"di pecora",kože:"pelle (genitivo)",rogove:"corna (accusativo)",dolg:"lungo",jezik:"lingua",okoli:"intorno a",pasu:"vita / cintura (genitivo)",zvonce:"campanacci (accusativo)",verjamejo:"credono",hrupom:"rumore (strumentale)",preženejo:"scacciano",zimo:"inverno (accusativo)",prikličejo:"richiamano",pomlad:"primavera",leta:"nell'anno",obhode:"giri, visite di casa in casa",vpisali:"iscritto",seznam:"lista",nesnovne:"immateriale",kulturne:"culturale",dediščine:"patrimonio (genitivo)"},
 q:[["Dove si svolge il Kurentovanje?",["a Ptuj","a Lubiana","a Pirano"],0],["Cosa porta il kurent intorno alla vita?",["grandi campanacci","una cintura d'oro","dei fiori"],0],["Secondo la tradizione, a cosa serve il rumore?",["a scacciare l'inverno","a celebrare il raccolto","a ricordare una battaglia"],0]]},

{ id:"triglav", title:"Triglav", it:"Il monte Triglav", level:"B1", s:[
 ["Triglav je s 2864 metri najvišja gora v Sloveniji.","Con i suoi 2864 metri il Triglav è la montagna più alta della Slovenia."],
 ["Je tudi narodni simbol in je upodobljen na slovenski zastavi.","È anche un simbolo nazionale ed è raffigurato sulla bandiera slovena."],
 ["Pravijo, da mora pravi Slovenec vsaj enkrat v življenju priti na vrh Triglava.","Si dice che un vero sloveno debba salire almeno una volta nella vita in cima al Triglav."],
 ["Na vrhu stoji Aljažev stolp, majhen kovinski stolp.","In cima c'è la torretta di Aljaž, una piccola torre di metallo."],
 ["Okoli gore je Triglavski narodni park, edini narodni park v Sloveniji.","Intorno alla montagna c'è il Parco nazionale del Triglav, l'unico parco nazionale della Slovenia."],
 ["Planinarjenje je zelo priljubljeno, zato so ob vikendih poti polne ljudi.","L'escursionismo in montagna è molto popolare, perciò nei fine settimana i sentieri sono pieni di gente."]],
 g:{metri:"metri (strumentale)",najvišja:"la più alta",tudi:"anche",narodni:"nazionale",upodobljen:"raffigurato",zastavi:"bandiera (locativo)",pravijo:"dicono",mora:"deve",pravi:"vero",vsaj:"almeno",enkrat:"una volta",življenju:"vita (locativo)",vrh:"cima",vrhu:"cima (locativo)",triglava:"del Triglav (genitivo)",stolp:"torre",kovinski:"di metallo",gore:"montagna (genitivo)",edini:"l'unico",planinarjenje:"escursionismo in montagna",priljubljeno:"popolare",poti:"sentieri",polne:"piene",ljudi:"gente (genitivo)"},
 q:[["Quanto è alto il Triglav?",["2864 metri","1864 metri","3864 metri"],0],["Dove è raffigurato il Triglav?",["sulla bandiera slovena","sulla bandiera italiana","su nessun simbolo"],0],["Cosa c'è in cima?",["la torretta di Aljaž","un grande albergo","una chiesa"],0]]},

{ id:"preseren", title:"France Prešeren", it:"Il poeta nazionale", level:"B1", s:[
 ["France Prešeren je največji slovenski pesnik.","France Prešeren è il più grande poeta sloveno."],
 ["Živel je od leta 1800 do leta 1849.","Visse dal 1800 al 1849."],
 ["Del njegove pesmi Zdravljica je danes slovenska himna.","Una parte della sua poesia Zdravljica è oggi l'inno sloveno."],
 ["Osmega februarja, na dan njegove smrti, praznujemo kulturni praznik.","L'8 febbraio, giorno della sua morte, si celebra la festa della cultura."],
 ["Takrat so muzeji in galerije pogosto brezplačni.","Quel giorno musei e gallerie sono spesso gratuiti."],
 ["Njegov kip stoji na Prešernovem trgu v Ljubljani.","La sua statua si trova in piazza Prešeren a Lubiana."]],
 g:{največji:"il più grande",pesnik:"poeta",živel:"visse",leta:"dall'anno / dell'anno",del:"parte",njegove:"sua (genitivo)",pesmi:"poesia (genitivo)",zdravljica:"Zdravljica (il brindisi)",himna:"inno",osmega:"l'ottavo (genitivo: l'8)",februarja:"di febbraio",smrti:"morte (genitivo)",praznujemo:"festeggiamo",kulturni:"culturale",praznik:"festa",takrat:"allora, quel giorno",muzeji:"musei",galerije:"gallerie",pogosto:"spesso",brezplačni:"gratuiti",njegov:"suo",kip:"statua",prešernovem:"di Prešeren (locativo)",trgu:"piazza (locativo)"},
 q:[["Cos'è oggi una parte della Zdravljica?",["l'inno nazionale","un dolce","un fiume"],0],["Cosa si celebra l'8 febbraio?",["la festa della cultura","la festa nazionale","il Natale"],0],["Dove si trova la sua statua?",["in piazza Prešeren a Lubiana","a Bled","a Pirano"],0]]}
],

/* Falsi amici: [sloveno, sembra l'italiano…, significa davvero, come si dice in sloveno la parola italiana] */
falsi: [
 ["cesta","cesta","strada","košara"],
 ["seno","seno","fieno","prsi"],
 ["rana","rana","ferita","žaba"],
 ["pena","pena","schiuma","kazen / žalost"],
 ["sol","sole","sale","sonce"],
 ["mesto","mesto","città","žalosten"],
 ["kava","cava","caffè","kamnolom"],
 ["letalo","letale","aereo","smrten"],
 ["zima","cima","inverno","vrh"],
 ["vas","vaso","villaggio","vaza"],
 ["kolo","collo","bicicletta / ruota","vrat"],
 ["stol","stola","sedia","šal"],
 ["list","lista","foglio / foglia","seznam"],
 ["rama","ramo","spalla","veja"],
 ["posoda","posate","stoviglie / recipiente","jedilni pribor"],
 ["kos","cosa","pezzo","stvar"],
 ["dom","duomo","casa (focolare)","stolnica"],
 ["pasta","pasta","dentifricio / pasta da spalmare","testenine"],
 ["kamera","camera","videocamera","soba"],
 ["tir","tiro","binario","met"],
 ["pas","passo","cintura","korak"],
 ["dati","dati","dare","podatki"],
 ["tema","tema","buio (anche: tema, argomento)","tema / naloga"],
 ["kaša","cassa","pappa di cereali","blagajna"],
 ["pila","pila","lima (attrezzo)","baterija"],
 ["burja","burla","bora (vento)","šala"]
]
};
