// Mobile nav
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
});

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Datos de proyectos (edita con tus proyectos reales)
const projects = [
  {
  title: "Diseño y evaluación de una pipeline de Machine Learning para la clasificación automática de la marcha",
  desc: "Proyecto de tesis de máster centrado en el diseño, implementación y evaluación de una pipeline de Machine Learning para la clasificación automática de la marcha humana (Parálisis Cerebral y Síndrome de Down). El trabajo incluye la extracción de características biomecánicas a partir de datos de análisis de la marcha, el entrenamiento y la comparación de diferentes modelos de clasificación, y la evaluación de su rendimiento. El objetivo es desarrollar un sistema preciso, interpretable y computacionalmente eficiente, con posibles aplicaciones clínicas para apoyar el diagnóstico y el seguimiento de trastornos de la marcha.",
  tags: ["Python", "Machine Learning", "Gait Analysis"],
  link: "#"
  },
  {
    title: "Análisis del movimiento en bailarines para mejorar el rendimiento artístico y la prevención de lesiones",
    desc: "Análisis de movimientos realizados por bailarinas con distintos niveles de experiencia (Accademia della Scala, formación preacadémica y nivel amateur) durante plié, grand plié y tendu. Se monitorizó el ángulo del tobillo para identificar diferencias entre grupos y definir un estándar de referencia basado en el movimiento de la bailarina más experimentada. El proyecto se llevó a cabo con técnicas de análisis de datos en MATLAB para apoyar tanto la mejora técnica como la prevención de lesiones.",
    tags: ["MATLAB", "Análisis de datos", "Biomecánica"],
    link: "https://ieeexplore.ieee.org/document/10164042"
  },
  {
    title: "Análisis biomecánico del tiro libre en baloncesto mediante motion capture y simulación",
    desc: "Registro de un tiro libre con dos cámaras sincronizadas y marcadores corporales. Tras la extracción de fotogramas, se identificaron los marcadores y se reconstruyó el movimiento con MOKKA y OpenSim. Se analizaron y compararon dos variantes: tiro libre clásico y tiro libre con la pierna elevada, evaluando los parámetros biomecánicos asociados.",
    tags: ["Motion Capture", "Mokka", "OpenSim", "Biomecánica"],
    link: "#"
  },
  {
    title: "Deep learning para la segmentación del tracto vocal a partir de datos de RM",
    desc: "Proyecto de visión por computador basado en un conjunto de imágenes de RM del tracto vocal ya anotadas. Se implementó y entrenó una U-Net para la segmentación automática de las principales estructuras anatómicas (labio superior e inferior, paladar blando, lengua, cabeza, esófago y fondo), evaluando la precisión del modelo para aplicaciones clínicas y de investigación.",
    tags: ["Python", "TensorFlow", "Keras", "Deep Learning"],
    link: "#"
  },
  {
    title: "Modelo de machine learning para la predicción de inundaciones urbanas",
    desc: "Evaluación de varios modelos de machine learning entrenados con un dataset que incluye información topológica de la ciudad, datos históricos de precipitaciones y registros de calles anegadas. El objetivo fue construir un sistema predictivo capaz de estimar la probabilidad de inundación en áreas urbanas específicas en función de las condiciones meteorológicas y la morfología del terreno.",
    tags: ["Python", "Machine Learning", "Scikit-learn"],
    link: "#"
  },
  {
    title: "Segmentación automática de ventrículos cardíacos en imágenes de RM",
    desc: "Aplicación de técnicas de análisis de imágenes para segmentar automáticamente los ventrículos cardíacos en secuencias de RM. Desarrollado en MATLAB para apoyar la cuantificación y el estudio de estructuras cardíacas con fines diagnósticos y de investigación.",
    tags: ["MATLAB", "Procesamiento de imágenes", "Imágenes médicas"],
    link: "#"
  },
  {
    title: "Análisis de señales EEG y extracción del hipnograma para estudios del sueño",
    desc: "Procesamiento de señales EEG registradas durante el sueño en MATLAB, aplicando técnicas de procesamiento de señal para la extracción automática del hipnograma. El flujo permitió identificar y clasificar las fases del sueño en apoyo a análisis clínicos y de investigación.",
    tags: ["MATLAB", "Procesamiento de señal", "EEG"],
    link: "#"
  },
  {
    title: "Desarrollo de un mockup de aplicación de federated learning para análisis de datos médicos y soporte a la decisión clínica",
    desc: "Mockup demostrativo de una plataforma sanitaria basada en federated learning. El objetivo fue mostrar un sistema con funciones para pacientes, médicos y técnicos, simulando el entrenamiento distribuido de modelos predictivos para el soporte a la decisión clínica, sin usar datos reales.",
    tags: ["Python", "Federated Learning", "Machine Learning"],
    link: "#"
  }
];

// Render de proyectos
const grid = document.getElementById('projectGrid');
if (grid) {
  projects.forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div>
        <h3><a href="${p.link}" target="_blank" rel="noopener">${p.title}</a></h3>
        <p class="desc hidden" id="desc-${i}">${p.desc}</p>
        <button class="toggle-btn" data-target="desc-${i}">Leer más</button>
      </div>
      <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    `;
    grid.appendChild(card);
  });

  // Botones "Leer más"
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);

      // Cierra otras descripciones abiertas
      document.querySelectorAll('.desc').forEach(desc => {
        if (desc !== target) desc.classList.add('hidden');
      });

      // Restablece el texto de otros botones
      document.querySelectorAll('.toggle-btn').forEach(b => {
        if (b !== btn) b.textContent = "Leer más";
      });

      // Alterna la descripción seleccionada
      target.classList.toggle('hidden');
      btn.textContent = target.classList.contains('hidden') ? "Leer más" : "Ocultar";
    });
  });
}

// Formulario de contacto (Formspree)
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
    if (statusEl) statusEl.textContent = 'Enviando...';

    try {
      const data = new FormData(formEl);

      // Honeypot opcional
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
        if (statusEl) statusEl.textContent = '¡Gracias! Te responderé lo antes posible.';
      } else {
        let msg = 'Vaya, algo salió mal. Inténtalo de nuevo más tarde.';
        try {
          const err = await res.json();
          if (err && err.errors && err.errors.length) {
            msg = err.errors.map(e => e.message).join(' ');
          }
        } catch(_) {}
        if (statusEl) statusEl.textContent = msg;
      }
    } catch (err) {
      if (statusEl) statusEl.textContent = 'Error de red. Comprueba tu conexión e inténtalo de nuevo.';
    } finally {
      submitBtn.disabled = false;
    }
  });
}
