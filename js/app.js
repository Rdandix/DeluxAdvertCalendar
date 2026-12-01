/* CALENDARIO DELL'AVVENTO — gestione dei pacchi e salvataggio */
(() => {
  "use strict";

  const CHIAVE = "calendarioAvvento_aperti_v1";
  const griglia = document.getElementById("gift-grid");
  const progressi = document.getElementById("progress-number");
  const barra = document.getElementById("progress-fill");
  const reset = document.getElementById("reset-button");
  const neve = document.querySelector(".snow-layer");
  const movimentoRidotto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Ogni regalo ha una combinazione propria di colore principale, ombra e nastro.
  const palette = [
    ["#ff3158","#a90032","#ffe06a"],["#00c982","#006044","#ffd65a"],
    ["#ffbd22","#e45a08","#fff0a0"],["#19bfff","#0755a8","#ffe17b"],
    ["#fff0c2","#c78b35","#ff3864"],["#ff4f9a","#a90058","#ffe36e"],
    ["#a6e52b","#367a13","#ffe15c"],["#ff792e","#a82d12","#ffe36a"],
    ["#ff3e42","#a50020","#fff0a0"],["#00d79a","#00604b","#ffe06a"],
    ["#ffc928","#e66a00","#fff2a3"],["#347cff","#142d9c","#ffe078"],
    ["#ffe0a0","#b66a28","#ff3d59"],["#ed45c2","#7811a6","#ffe36c"],
    ["#b6f02c","#3c7512","#ffdc57"],["#ff8b38","#a8321a","#ffe16c"],
    ["#ff294d","#9b002d","#ffdf65"],["#10d9ad","#006b59","#fff07a"],
    ["#ffca35","#d85b00","#fff1a0"],["#398dff","#172d8f","#ffe27b"],
    ["#fff0c8","#c58c42","#28c77b"],["#fa4d9d","#970052","#ffe06a"],
    ["#c4f23b","#477d0c","#ffdc61"],["#ff8735","#9f2c19","#ffe47b"]
  ];
  const trame = ["damasco","stelle","righe","pois","rami","losanghe","neve","tartan"];

  // Legge i numeri dei pacchi già aperti.
  function carica() {
    try {
      const dati = JSON.parse(localStorage.getItem(CHIAVE) || "[]");
      // Non mostra come già aperti eventuali pacchi futuri salvati durante i test.
      return Array.isArray(dati)
        ? [...new Set(dati.filter(n => Number.isInteger(n) && n >= 1 && n <= 24 && giornoDisponibile(n)))]
        : [];
    } catch (errore) { return []; }
  }
  let aperti = carica();

  // Salva immediatamente lo stato sul dispositivo corrente.
  function salva() {
    try { localStorage.setItem(CHIAVE, JSON.stringify(aperti)); }
    catch (errore) { console.warn("Salvataggio locale non disponibile.", errore); }
  }

  // Assegna più spazio ai messaggi lunghi: niente barre di scorrimento nel pacco.
  function misura(testo) {
    if (testo.length < 85) return "size-short";
    if (testo.length < 155) return "size-medium";
    if (testo.length < 235) return "size-long";
    return "size-extra";
  }

  function elemento(classe) {
    const nodo = document.createElement("span");
    nodo.className = classe;
    nodo.setAttribute("aria-hidden", "true");
    return nodo;
  }

  // Crea il regalo dall'alto: il testo è già stampato sul fondo interno.
  function creaPacchi() {
    const frammento = document.createDocumentFragment();

    // Ordine decorativo: i primi 23 pacchi vengono disposti in modo volutamente irregolare;
    // il pacco 24 viene aggiunto per ultimo e riceve una posizione centrale nella griglia desktop.
    const ordinePacchi = [4, 16, 1, 20, 8, 12, 3, 18, 6, 10, 14, 0, 22, 9, 5, 17, 2, 13, 19, 7, 15, 11, 23, 21];
    ordinePacchi.forEach(indice => {
      const testo = window.messaggiAvvento[indice];
      const giorno = indice + 1;
      const [chiaro, scuro, nastro] = palette[indice];
      const pacco = document.createElement("button");
      pacco.type = "button";
      pacco.className = `gift ${misura(testo)} texture-${trame[indice % trame.length]} bow-style-${((giorno * 7) % 7) + 1}${[2,7,9,10,11,12,13].includes(giorno) ? " gift-large-text" : ""}${giorno === 24 ? " gift-final" : ""}`;
      pacco.dataset.giorno = String(giorno);
      pacco.style.setProperty("--gift-a", chiaro);
      pacco.style.setProperty("--gift-b", scuro);
      pacco.style.setProperty("--gift-ribbon", nastro);
      pacco.setAttribute("aria-label", `Pacchetto ${giorno}: ${testo}`);

      const messaggio = document.createElement("span");
      messaggio.className = "gift-message";
      messaggio.textContent = testo;

      const numero = document.createElement("span");
      numero.className = "number";
      numero.textContent = String(giorno).padStart(2, "0");

      const coperchio = elemento("gift-lid");
      coperchio.append(elemento("lid-ribbon-v"), elemento("lid-ribbon-h"), elemento("lid-bow"));

      pacco.append(
        elemento("pattern"),
        elemento("box-ribbon-v"),
        elemento("box-ribbon-h"),
        messaggio,
        numero,
        coperchio
      );

      // I numeri sono sempre visibili, anche con il regalo chiuso.
      if (aperti.includes(giorno)) {
        pacco.classList.add("opened");
        pacco.setAttribute("aria-label", `Pacchetto ${giorno} aperto: ${testo}`);
      }
      pacco.addEventListener("click", () => apri(giorno, pacco));
      frammento.appendChild(pacco);
    });

    if (griglia) griglia.appendChild(frammento);
    aggiornaProgressi();
  }

  // Data corrente calcolata nel fuso italiano, indipendentemente dal dispositivo.
  function dataItaliana() {
    const parti = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Rome",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date());

    const prendi = tipo => Number(parti.find(p => p.type === tipo).value);
    return {
      anno: prendi("year"),
      mese: prendi("month"),
      giorno: prendi("day")
    };
  }

  // Il pacco N si sblocca il giorno N dicembre 2026 alle 00:00 italiane.
  // Dopo il 24 dicembre 2026 tutti i pacchi restano disponibili.
  function giornoDisponibile(giornoPacco) {
    const oggi = dataItaliana();
    const dataOggi = oggi.anno * 10000 + oggi.mese * 100 + oggi.giorno;
    const dataSblocco = 20261200 + giornoPacco;
    return dataOggi >= dataSblocco;
  }

  function apri(giorno, pacco) {
    if (pacco.classList.contains("opened")) return;

    // Blocco giornaliero attivo: ogni pacco si sblocca a mezzanotte italiana.
    if (!giornoDisponibile(giorno)) {
      window.alert(
        `Questo pacchetto sarà disponibile dal ${String(giorno).padStart(2, "0")} dicembre 2026, dalle 00:00 (ora italiana).`
      );
      return;
    }

    pacco.classList.add("opening", "opened");
    pacco.setAttribute("aria-label", `Pacchetto ${giorno} aperto: ${window.messaggiAvvento[giorno - 1]}`);
    if (!aperti.includes(giorno)) {
      aperti.push(giorno);
      aperti.sort((a,b) => a-b);
      salva();
      aggiornaProgressi();
    }
    window.setTimeout(() => pacco.classList.remove("opening"), movimentoRidotto ? 0 : 350);
  }

  function aggiornaProgressi() {
    progressi.textContent = `${aperti.length}/24`;
    barra.style.width = `${aperti.length / 24 * 100}%`;
  }

  function ricomincia() {
    if (!aperti.length) return;
    if (!window.confirm("Vuoi richiudere tutti i regali? I giorni già raggiunti resteranno disponibili in base alla data italiana.")) return;
    aperti = [];
    salva();
    document.querySelectorAll(".gift.opened").forEach(pacco => {
      pacco.classList.remove("opened","opening");
      const giorno = Number(pacco.dataset.giorno);
      pacco.setAttribute("aria-label", `Pacchetto ${giorno}: ${window.messaggiAvvento[giorno - 1]}`);
    });
    aggiornaProgressi();
  }

  // Neve leggera e limitata per non appesantire i dispositivi mobili.
  function creaNeve() {
    if (movimentoRidotto) return;
    const numeroFiocchi = window.innerWidth < 700 ? 22 : 40;
    const frammento = document.createDocumentFragment();
    for (let i=0; i<numeroFiocchi; i++) {
      const fiocco = elemento("snowflake");
      fiocco.style.left = `${Math.random()*100}%`;
      fiocco.style.opacity = String(.35 + Math.random()*.6);
      fiocco.style.width = fiocco.style.height = `${2 + Math.random()*3}px`;
      fiocco.style.setProperty("--drift", `${-35 + Math.random()*70}px`);
      fiocco.style.animationDuration = `${8 + Math.random()*13}s`;
      fiocco.style.animationDelay = `${-Math.random()*20}s`;
      frammento.appendChild(fiocco);
    }
    neve.appendChild(frammento);
  }

  if (reset) reset.addEventListener("click", ricomincia);
  creaPacchi();
  creaNeve();
})();
