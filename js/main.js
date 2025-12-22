// Mobile nav
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
});

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Projects data (edit with your real projects)
// NOTE: Use link: null when there is no external link.
const projects = [
  {
    title: "Progettazione e valutazione di una pipeline di Machine Learning per la classificazione automatica del cammino",
    desc: "Tesi magistrale incentrata sulla progettazione, implementazione e validazione di una pipeline avanzata di Machine Learning per la classificazione automatica del cammino umano in soggetti sani e affetti da patologie neurologiche e genetiche, in particolare Paralisi Cerebrale e Sindrome di Down. Il lavoro comprende l’intero flusso di analisi dei dati di gait analysis acquisiti in laboratorio, dalla gestione, pulizia e normalizzazione dei segnali biomeccanici, all’ingegnerizzazione di un ampio set di feature spaziotemporali, cinematiche e dinamiche, includendo indici di simmetria, misure di similarità tra forme d’onda e parametri energetici. La pipeline prevede inoltre procedure di selezione e riduzione della dimensionalità, l’addestramento, l’ottimizzazione e il confronto sistematico di diversi modelli di classificazione supervisionata, con strategie di validazione incrociata e controllo del rischio di overfitting. Le prestazioni dei modelli vengono valutate tramite metriche standard (accuracy, precision, recall, F1-score, ROC-AUC) e analisi statistiche, analizzando l’impatto delle diverse configurazioni sperimentali e della composizione dei gruppi di controllo. L’obiettivo finale è sviluppare un sistema robusto, interpretabile ed efficiente dal punto di vista computazionale, con potenziale applicabilità clinica come strumento di supporto oggettivo alla diagnosi, alla caratterizzazione dei pattern di cammino e al monitoraggio dell’evoluzione delle patologie nel tempo.",
    tags: ["Python", "Machine Learning", "Gait Analysis"],
    link: null
  },
  {
    title: "Analisi del movimento nei ballerini per il perfezionamento del gesto artistico e la prevenzione degli infortuni",
    desc: "Il progetto ha analizzato i movimenti di ballerine con diversi livelli di esperienza (Accademia della Scala, formazione pre-accademica e livello amatoriale) durante l’esecuzione di plié, grand plié e tendu. L’angolo della caviglia è stato monitorato per individuare differenze tra i gruppi e definire uno standard di riferimento basato sul movimento della ballerina più esperta. L’attività è stata realizzata mediante tecniche di analisi dei dati in MATLAB, con l’obiettivo di supportare sia il perfezionamento tecnico sia la prevenzione degli infortuni. Il lavoro di tesi a portato alla pubblicazione su una rivista scientifica peer-reviewed, consultabile al seguente link: https://ieeexplore.ieee.org/document/10164042",
    tags: ["MATLAB", "Data Analysis", "Biomechanics"],
    link: "https://ieeexplore.ieee.org/document/10164042"
  },
  {
    title: "Analisi biomeccanica del tiro libero nel basket tramite motion capture e simulazione",
    desc: "Il progetto ha previsto la registrazione di un tiro libero tramite due videocamere sincronizzate, con marker applicati al corpo dell’atleta. Dopo l’estrazione dei frame, i marker sono stati identificati e il movimento ricostruito utilizzando MOKKA e OpenSim. Sono stati analizzati e confrontati due movimenti: tiro libero classico e tiro libero con gamba alzata, valutando i parametri biomeccanici associati.",
    tags: ["Motion Capture", "Mokka", "OpenSim", "Biomechanics"],
    link: null
  },
  {
    title: "Deep learning per la segmentazione del tratto vocale da dati MRI",
    desc: "Progetto di visione artificiale basato su un dataset di immagini MRI del tratto vocale già annotate. È stata implementata e addestrata una rete U-Net per la segmentazione automatica delle principali componenti anatomiche (labbro superiore e inferiore, palato molle, lingua, testa, esofago e sfondo). L’obiettivo era valutare l’accuratezza della rete nella ricostruzione dettagliata delle strutture anatomiche a supporto di studi clinici e di ricerca.",
    tags: ["Python", "TensorFlow", "Keras", "Deep Learning"],
    link: null
  },
  {
    title: "Modello di machine learning per la previsione delle inondazioni urbane",
    desc: "Studio di diversi modelli di machine learning addestrati su un dataset contenente informazioni topologiche di una città, dati storici di precipitazioni e registrazioni di allagamenti stradali. L’obiettivo era sviluppare un sistema predittivo capace di stimare la probabilità di inondazione di specifiche aree urbane in funzione delle condizioni meteo e della morfologia del territorio.",
    tags: ["Python", "Machine Learning", "Scikit-learn"],
    link: null
  },
  {
    title: "Segmentazione automatica dei ventricoli cardiaci da immagini MRI",
    desc: "Applicazione di tecniche di analisi delle immagini per la segmentazione automatica dei ventricoli cardiaci da sequenze MRI. Il progetto è stato sviluppato in MATLAB con l’obiettivo di supportare la quantificazione e lo studio delle strutture cardiache a fini diagnostici e di ricerca.",
    tags: ["MATLAB", "Image Processing", "Medical Imaging"],
    link: null
  },
  {
    title: "Analisi dei segnali EEG ed estrazione dell’ipnogramma per studi sul sonno",
    desc: "Elaborazione di segnali EEG registrati durante il sonno tramite MATLAB, con applicazione di tecniche di signal processing per l’estrazione automatica dell’ipnogramma. Il progetto ha permesso di identificare e classificare le diverse fasi del sonno a supporto di analisi cliniche e di ricerca.",
    tags: ["MATLAB", "Signal Processing", "EEG"],
    link: null
  },
  {
    title: "Sviluppo di un mockup di applicazione di federated learning per l’analisi di dati medici e il supporto alle decisioni cliniche",
    desc: "Realizzazione di un mockup dimostrativo per un sistema di federated learning applicato all’ambito sanitario. L’obiettivo era mostrare il funzionamento di una piattaforma capace di integrare funzionalità per pazienti, medici e tecnici, simulando l’allenamento distribuito di modelli predittivi a supporto delle decisioni cliniche, senza utilizzare dati reali.",
    tags: ["Python", "Federated Learning", "Machine Learning"],
    link: null
  }
];

// Render projects
const grid = document.getElementById('projectGrid');
if (grid) {
  projects.forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'card';

    const titleHTML = p.link
      ? `<a href="${p.link}" target="_blank" rel="noopener">${p.title}</a>`
      : p.title;

    card.innerHTML = `
      <div>
        <h3>${titleHTML}</h3>
        <p class="desc hidden" id="desc-${i}">${p.desc}</p>
        <button class="toggle-btn" data-target="desc-${i}">Scopri di più</button>
      </div>
      <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    `;
    grid.appendChild(card);
  });

  // Listener per pulsanti "Scopri di più"
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);

      // Chiude tutte le altre descrizioni aperte
      document.querySelectorAll('.desc').forEach(desc => {
        if (desc !== target) {
          desc.classList.add('hidden');
        }
      });

      // Reset testo dei pulsanti
      document.querySelectorAll('.toggle-btn').forEach(b => {
        if (b !== btn) b.textContent = "Scopri di più";
      });

      // Mostra/nasconde la descrizione selezionata
      target.classList.toggle('hidden');
      btn.textContent = target.classList.contains('hidden') ? "Scopri di più" : "Nascondi";
    });
  });
}

// Form contatti (Formspree)
const formEl = document.getElementById('contactForm');
if (formEl) {
  const statusEl = document.getElementById('formStatus');

  formEl.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Se i campi HTML5 non sono validi, mostra i messaggi nativi
    if (!formEl.checkValidity()) {
      formEl.reportValidity();
      return;
    }

    const submitBtn = formEl.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    if (statusEl) statusEl.textContent = 'Invio in corso...';

    try {
      const data = new FormData(formEl);

      // opzionale: anti-spam honeypot (se presente nel form)
      const gotcha = data.get('_gotcha');
      if (gotcha) {
        // se il campo nascosto è stato compilato da bot, abort
        submitBtn.disabled = false;
        return;
      }

      const res = await fetch(formEl.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        formEl.reset();
        if (statusEl) statusEl.textContent = 'Grazie! Ti risponderò al più presto.';
      } else {
        // Prova a leggere eventuali errori JSON da Formspree
        let msg = 'Ops, qualcosa è andato storto. Riprova più tardi.';
        try {
          const err = await res.json();
          if (err && err.errors && err.errors.length) {
            msg = err.errors.map(e => e.message).join(' ');
          }
        } catch(_) {}
        if (statusEl) statusEl.textContent = msg;
      }
    } catch (err) {
      if (statusEl) statusEl.textContent = 'Errore di rete. Controlla la connessione e riprova.';
    } finally {
      submitBtn.disabled = false;
    }
  });
}
