// js/main-en.js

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
const projects = [
  {
  title: "Design and Evaluation of a Machine Learning Pipeline for Automated Gait Classification",
  desc: "Master’s thesis project focused on the design, implementation, and evaluation of a Machine Learning pipeline for the automated classification of human gait (Cerebral Palsy and Down Syndrome). The work involves the extraction of biomechanical features from gait analysis data, the training and comparison of multiple classification models, and the evaluation of their performance. The goal is to develop an accurate, interpretable, and computationally efficient system, with potential clinical applications for supporting diagnosis and monitoring of gait disorders.",
  tags: ["Python", "Machine Learning", "Gait Analysis"],
  link: "#"
  },  
  {
    title: "Movement analysis in dancers for artistic performance enhancement and injury prevention",
    desc: "Analysis of movements performed by dancers with different experience levels (Accademia della Scala, pre-academic training, and amateur) during plié, grand plié, and tendu. The ankle angle was monitored to identify differences between groups and to define a reference standard based on the most experienced dancer’s movement. The project was carried out using data analysis techniques in MATLAB to support both technical improvement and injury prevention.",
    tags: ["MATLAB", "Data Analysis", "Biomechanics"],
    link: "https://ieeexplore.ieee.org/document/10164042"
  },
  {
    title: "Biomechanical analysis of the basketball free throw via motion capture and simulation",
    desc: "Recording of a free throw using two synchronized cameras with body markers. After frame extraction, markers were identified and the movement was reconstructed with MOKKA and OpenSim. Two variants were analyzed and compared: the classic free throw and the free throw with raised leg, evaluating the related biomechanical parameters.",
    tags: ["Motion Capture", "Mokka", "OpenSim", "Biomechanics"],
    link: "#"
  },
  {
    title: "Deep learning for vocal tract segmentation from MRI data",
    desc: "Computer vision project based on an annotated MRI dataset of the vocal tract. A U-Net network was implemented and trained for automatic segmentation of key anatomical components (upper and lower lip, soft palate, tongue, head, esophagus, and background), assessing the model’s accuracy to support clinical and research applications.",
    tags: ["Python", "TensorFlow", "Keras", "Deep Learning"],
    link: "#"
  },
  {
    title: "Machine learning model for urban flood prediction",
    desc: "Evaluation of several machine learning models trained on a dataset including city topological information, historical rainfall data, and street flooding records. The goal was to build a predictive system estimating the probability of flooding in specific urban areas as a function of weather conditions and terrain morphology.",
    tags: ["Python", "Machine Learning", "Scikit-learn"],
    link: "#"
  },
  {
    title: "Automated segmentation of cardiac ventricles from MRI images",
    desc: "Application of image analysis techniques to automatically segment cardiac ventricles from MRI sequences. Developed in MATLAB to support quantification and investigation of cardiac structures for diagnostic and research purposes.",
    tags: ["MATLAB", "Image Processing", "Medical Imaging"],
    link: "#"
  },
  {
    title: "EEG signal analysis and hypnogram extraction for sleep studies",
    desc: "Processing of sleep EEG signals in MATLAB with signal processing methods for automatic hypnogram extraction. The workflow enabled identification and classification of sleep stages to support clinical and research analyses.",
    tags: ["MATLAB", "Signal Processing", "EEG"],
    link: "#"
  },
  {
    title: "Mockup development of a federated learning application for medical data analysis and clinical decision support",
    desc: "Demonstrative mockup of a healthcare-oriented federated learning platform. The aim was to showcase a system integrating features for patients, physicians, and technicians, simulating distributed training of predictive models for clinical decision support without using real data.",
    tags: ["Python", "Federated Learning", "Machine Learning"],
    link: "#"
  }
];

// Render projects
const grid = document.getElementById('projectGrid');
if (grid) {
  projects.forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div>
        <h3><a href="${p.link}" target="_blank" rel="noopener">${p.title}</a></h3>
        <p class="desc hidden" id="desc-${i}">${p.desc}</p>
        <button class="toggle-btn" data-target="desc-${i}">Read more</button>
      </div>
      <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    `;
    grid.appendChild(card);
  });

  // "Read more" buttons
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);

      // Close other open descriptions
      document.querySelectorAll('.desc').forEach(desc => {
        if (desc !== target) desc.classList.add('hidden');
      });

      // Reset button labels
      document.querySelectorAll('.toggle-btn').forEach(b => {
        if (b !== btn) b.textContent = "Read more";
      });

      // Toggle selected description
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

      // Optional: simple honeypot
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
        if (statusEl) statusEl.textContent = 'Thanks! I will get back to you soon.';
      } else {
        let msg = 'Oops, something went wrong. Please try again later.';
        try {
          const err = await res.json();
          if (err && err.errors && err.errors.length) {
            msg = err.errors.map(e => e.message).join(' ');
          }
        } catch(_) {}
        if (statusEl) statusEl.textContent = msg;
      }
    } catch (err) {
      if (statusEl) statusEl.textContent = 'Network error. Please check your connection and try again.';
    } finally {
      submitBtn.disabled = false;
    }
  });
}
