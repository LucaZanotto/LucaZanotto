// Mobile navigation
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
});

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Projects data
// NOTE: Use link: null when there is no external link.
const projects = [
  {
    title: "Design and evaluation of a Machine Learning pipeline for automated gait classification",
    desc: "Master’s thesis focused on the design, implementation, and validation of an advanced Machine Learning pipeline for automated classification of human gait in healthy subjects and individuals affected by neurological and genetic disorders, particularly Cerebral Palsy and Down syndrome. The work covers the entire gait analysis data processing workflow, from data handling, cleaning, and normalization of biomechanical signals, to the engineering of a wide set of spatiotemporal, kinematic, and dynamic features, including symmetry indices, waveform similarity measures, and energetic parameters. The pipeline also includes feature selection and dimensionality reduction procedures, training, optimization, and systematic comparison of multiple supervised classification models, using cross-validation strategies and overfitting control. Model performance is evaluated using standard metrics (accuracy, precision, recall, F1-score, ROC-AUC) and statistical analyses, assessing the impact of different experimental configurations and control group compositions. The final goal is to develop a robust, interpretable, and computationally efficient system with potential clinical applicability as an objective support tool for diagnosis, gait pattern characterization, and long-term monitoring of disease progression.",
    tags: ["Python", "Machine Learning", "Gait Analysis"],
    link: null
  },
  {
    title: "Motion analysis in dancers for technical improvement and injury prevention",
    desc: "The project analyzed movements of female dancers with different experience levels (La Scala Academy, pre-academic training, and amateur level) during plié, grand plié, and tendu executions. The ankle joint angle was monitored to identify differences between groups and to define a reference standard based on the movement of the most experienced dancer. Data analysis was performed using MATLAB, with the aim of supporting both technical improvement and injury prevention. This thesis work led to a peer-reviewed scientific publication, available at: https://ieeexplore.ieee.org/document/10164042",
    tags: ["MATLAB", "Data Analysis", "Biomechanics"],
    link: "https://ieeexplore.ieee.org/document/10164042"
  },
  {
    title: "Biomechanical analysis of basketball free throws using motion capture and simulation",
    desc: "The project involved recording a basketball free throw using two synchronized cameras, with markers placed on the athlete’s body. After frame extraction, markers were identified and the movement reconstructed using MOKKA and OpenSim. Two techniques were analyzed and compared: standard free throw and free throw with raised leg, evaluating the associated biomechanical parameters.",
    tags: ["Motion Capture", "Mokka", "OpenSim", "Biomechanics"],
    link: null
  },
  {
    title: "Deep learning for vocal tract segmentation from MRI data",
    desc: "Computer vision project based on a dataset of annotated MRI images of the vocal tract. A U-Net neural network was implemented and trained for automatic segmentation of the main anatomical components (upper and lower lip, soft palate, tongue, head, esophagus, and background). The goal was to evaluate the network’s accuracy in detailed anatomical reconstruction to support clinical and research studies.",
    tags: ["Python", "TensorFlow", "Keras", "Deep Learning"],
    link: null
  },
  {
    title: "Machine learning model for urban flood prediction",
    desc: "Study of several machine learning models trained on a dataset containing city topology information, historical rainfall data, and records of urban flooding events. The objective was to develop a predictive system capable of estimating the probability of flooding in specific urban areas based on weather conditions and territorial morphology.",
    tags: ["Python", "Machine Learning", "Scikit-learn"],
    link: null
  },
  {
    title: "Automatic segmentation of cardiac ventricles from MRI images",
    desc: "Application of image processing techniques for automatic segmentation of cardiac ventricles from MRI sequences. The project was developed in MATLAB with the aim of supporting quantification and analysis of cardiac structures for diagnostic and research purposes.",
    tags: ["MATLAB", "Image Processing", "Medical Imaging"],
    link: null
  },
  {
    title: "EEG signal analysis and hypnogram extraction for sleep studies",
    desc: "Processing of EEG signals recorded during sleep using MATLAB, applying signal processing techniques for automatic extraction of the hypnogram. The project enabled identification and classification of different sleep stages to support clinical and research analyses.",
    tags: ["MATLAB", "Signal Processing", "EEG"],
    link: null
  },
  {
    title: "Development of a federated learning application mockup for medical data analysis and clinical decision support",
    desc: "Development of a demonstrative mockup for a federated learning system applied to the healthcare domain. The goal was to showcase a platform capable of integrating functionalities for patients, clinicians, and technicians, simulating distributed training of predictive models to support clinical decision-making, without using real data.",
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
        <button class="toggle-btn" data-target="desc-${i}">Read more</button>
      </div>
      <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    `;
    grid.appendChild(card);
  });

  // "Read more" buttons listener
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);

      document.querySelectorAll('.desc').forEach(desc => {
        if (desc !== target) desc.classList.add('hidden');
      });

      document.querySelectorAll('.toggle-btn').forEach(b => {
        if (b !== btn) b.textContent = "Read more";
      });

      target.classList.toggle('hidden');
      btn.textContent = target.classList.contains('hidden') ? "Read more" : "Hide";
    });
  });
}

// Contact form (Formspree)
const formEl = document.getElementById('contactForm');
if (formEl) {
  const statusEl = document.getElementById('formStatus');

  formEl.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!formEl.checkValidity()) {
      formEl.reportValidity();
      return;
    }

    const submitBtn = formEl.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    if (statusEl) statusEl.textContent = 'Sending...';

    try {
      const data = new FormData(formEl);
      const gotcha = data.get('_gotcha');
      if (gotcha) {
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
        if (statusEl) statusEl.textContent = 'Thank you! I will get back to you soon.';
      } else {
        let msg = 'Something went wrong. Please try again later.';
        try {
          const err = await res.json();
          if (err?.errors?.length) {
            msg = err.errors.map(e => e.message).join(' ');
          }
        } catch(_) {}
        if (statusEl) statusEl.textContent = msg;
      }
    } catch {
      if (statusEl) statusEl.textContent = 'Network error. Please check your connection and try again.';
    } finally {
      submitBtn.disabled = false;
    }
  });
}
