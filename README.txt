# Il nostro Natale — Calendario dell'Avvento

## Avvio
1. Estrai la cartella `Calendario_Avvento_2026`.
2. Apri `index.html` con Chrome, Edge, Firefox o Safari.
3. Non serve installare programmi, estensioni o librerie.

## File
- `index.html`: struttura della pagina.
- `css/stile.css`: grafica, layout responsive, animazioni e decorazioni.
- `js/messaggi.js`: i 24 messaggi personali.
- `js/app.js`: apertura pacchi, progressi, neve e salvataggio.

## Funzioni
- 24 pacchetti sempre apribili, senza blocco per data.
- I pacchetti già aperti vengono ricordati tramite `localStorage` sul browser e dispositivo usato.
- La lettera si chiude con il pulsante, cliccando fuori o premendo Esc.
- Layout adattivo per computer, iPad e iPhone.
- Animazioni ridotte quando il dispositivo segnala `prefers-reduced-motion`.
- Nessuna dipendenza esterna e nessuna connessione internet necessaria.

Nota: i progressi salvati su un dispositivo non vengono sincronizzati automaticamente con gli altri dispositivi.


## Blocco dei pacchetti per data (attualmente disattivato)
La funzione `giornoDisponibile(giorno)` è già presente in `js/app.js` e usa il fuso
orario `Europe/Rome`.

Per attivare il blocco:
1. Apri `js/app.js` con un editor di testo.
2. Cerca la sezione `BLOCCO GIORNALIERO — ATTUALMENTE DISATTIVATO PER I TEST`.
3. Rimuovi i tre `//` davanti alle righe `if`, `mostraToast` e `return`.
4. Salva il file.

Il 1 dicembre si apre il pacchetto 1, il 2 dicembre i pacchetti 1 e 2, e così via.
Dal 24 dicembre in poi tutti i pacchetti sono disponibili. Prima di dicembre restano
bloccati. L'orario viene calcolato con il fuso italiano `Europe/Rome`, anche se il
dispositivo è impostato su un altro fuso orario.

Durante i test il controllo resta commentato, quindi tutti i 24 pacchetti sono apribili.


## Aspetto dei pacchetti
I pacchetti hanno leggere variazioni di scala per creare una composizione meno rigida.
Le variazioni non modificano le celle della griglia e sono attenuate sugli schermi piccoli.
Il coperchio è un elemento separato: al primo tocco si stacca e cade, mentre il corpo
del pacco conserva le proprie dimensioni.

## Nota sui test
La sintassi JavaScript viene verificata con Node.js e lo ZIP viene controllato.
La compatibilità responsive è impostata tramite media query, ma va completata con
prove manuali su Safari iOS e sui browser desktop reali.


## Vista dall’alto e messaggi dentro i pacchi
I pacchi hanno colori e motivi diversi e dimensioni assegnate in base alla lunghezza del messaggio. Il testo è già dentro la scatola, sotto il coperchio. Al tocco il coperchio con il fiocco cade di lato; non si apre alcuna finestra o scheda separata.


Revisione grafica: 24 palette diverse, otto texture decorative, nastri metallici, fiocchi tridimensionali e griglia densa ad incastro. I pacchi lunghi hanno più superficie; il testo è sempre visibile per intero senza scorrimento interno.


## Revisione estetica dei regali
- 24 palette cromatiche diverse, con contrasti più vivaci.
- 8 texture decorative: damasco, stelle, righe, pois, rami, losanghe, neve e tartan.
- Nastri incrociati metallici, bordi rialzati, riflessi e fiocchi tridimensionali.
- Disposizione a incastro con `grid-auto-flow: dense`.
- Numero del giorno sempre visibile, anche a pacco chiuso.
- Interno del regalo beige/avorio, con testo scuro e font serif più grande.
- Nessuna barra di scorrimento nel messaggio. Le confezioni più lunghe occupano più spazio.


## Ultimo aggiornamento responsive e 3D
- Regali più grandi su desktop e tablet, con più righe/colonne assegnate ai testi lunghi.
- Su smartphone i 24 pacchi sono disposti in una sola colonna verticale, dal numero 1 al 24.
- Ogni regalo occupa tutta la larghezza dello schermo e aumenta in altezza in base alla lunghezza del messaggio.
- Fiocchi più pieni e lucidi, coperchi con spessore, ombre e riflessi più marcati.
- Numerazione portata sopra il coperchio con livello visivo superiore, sempre leggibile anche a regalo chiuso.


## Ultimo ritocco tipografico e impaginazione
- Le parole non vengono più sillabate o spezzate a metà: disattivati hyphens e word-break aggressivi.
- Le confezioni sono più differenziate per larghezza e altezza, con spazio aggiuntivo per i messaggi.
- Su smartphone rimane l'ordine verticale dal regalo 1 al 24, con altezze diverse in base al testo.
- La frase guida "Tocca un regalo per togliere il coperchio e leggere il pensiero che c’è dentro." è collocata sopra la griglia dei regali.


## Revisione 3
- Testi con parole intere: disattivate sillabazione e interruzioni dentro le parole.
- Aumentata ulteriormente l'area interna dei pacchi lunghi, con altezze maggiori anche su smartphone.
- Pacchi in ordine decorativo misto, mantenendo il numero originale visibile.
- Pacco 24 evidenziato al centro della composizione desktop.
- La firma "Fatto con amore per te" è stata spostata in alto; il footer è nascosto e non contiene scritte.


## Correzione bug visualizzazione regali
La versione precedente tentava di collegare l'evento al pulsante di reset anche se
quel pulsante non è presente nella pagina. Questo causava un errore JavaScript
all'avvio e impediva la creazione dei 24 regali. Il collegamento ora è facoltativo,
quindi la griglia viene generata anche quando il pulsante reset non esiste.


## Correzione finale
- Ripristinato il solo pulsante "Ricomincia", piccolo e discreto, in fondo alla pagina.
- Aggiunta una nuova disposizione dei pacchi, diversa dalla precedente.
- I pacchi 2, 7, 9, 10, 11, 12 e 13 hanno una superficie molto più ampia, con ulteriore altezza su smartphone.
- Le parole possono andare a capo tra gli spazi, ma non vengono sillabate; l'overflow del testo non viene nascosto.


## Correzione sovrapposizione pacchi
La sovrapposizione era dovuta a regole CSS accumulate tra le revisioni: alcuni
pacchi avevano un'altezza minima/forzata maggiore dello spazio assegnato dalla
griglia. Il layout è stato normalizzato: ogni pacco ora si dimensiona sulle
celle che occupa, senza min-height che possa invadere le righe successive.
Desktop usa 12 colonne, tablet 8 colonne e smartphone una colonna verticale.


## Atmosfera natalizia in stile baita
- Il piano dei regali (solo il riquadro del calendario) ora è una superficie di assi di legno marrone caldo, con venature, nodi e bordi da tavola.
- Lo sfondo generale della stanza non è stato modificato.
- Aggiunti un filo di lucine calde, piccoli dettagli di neve e decorazioni luminose ai bordi.
- La superficie si adatta a desktop, tablet e smartphone senza modificare il layout anti-sovrapposizione.


## Finitura finale dei fiocchi
- Ogni regalo riceve una delle sette varianti di fiocco, assegnata in modo stabile dal numero.
- Varianti in oro champagne, rosso rubino, verde abete, argento/perla, rame rosato, blu ghiaccio e viola ametista.
- Anelli, nodi, riflessi e ombre hanno forme e finiture diverse per evitare l'effetto copia-incolla.
- Il piano dei regali resta quello in legno caldo stile baita, con le lucine e le decorazioni aggiunte nella revisione precedente.


## Revisione baita integrata
- Rimossa la superficie a scheda/pannello dietro i pacchi: il calendario è trasparente.
- La parete interna della stanza è ora interamente composta da assi marroni, con venature e nodi del legno.
- Aggiunta una luce ambrata diffusa dal camino, senza modificare lo sfondo esterno della pagina.
- Decorazioni natalizie verticali lungo i lati, ghirlande e dettagli luminosi distribuiti nella stanza.
- Albero, camino, candele e mensole sono valorizzati da ombre e luce calda.
- Layout e comportamento responsive dei regali restano invariati.


## Luce dinamica del camino
- La fiamma ora varia delicatamente intensità e forma con animazioni CSS.
- Un alone ambrato si muove sulla parete nell'angolo del camino e si diffonde sul legno.
- Il bagliore ambientale della stanza segue le variazioni della fiamma.
- I pacchi e il loro layout non vengono animati né modificati da questo effetto.
- Su dispositivi con movimento ridotto, le animazioni vengono disattivate.


## Regolazione luce camino — ambra calda
La luce è stata resa molto più intensa e chiaramente gialla/oro e arancione:
- nucleo giallo miele vicino al camino e alone arancione caldo sulle assi;
- bagliore concentrato nell'angolo del camino, esteso su parete e pavimento;
- pulsazione più visibile e irregolare per simulare il tremolio delle fiamme;
- eliminati i toni rosati/rossi da tramonto dall'effetto luminoso;
- pacchi, griglia, decorazioni e responsive invariati.
