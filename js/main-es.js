// Navegación móvil
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
});

// Año en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// Datos de proyectos
// NOTA: Usa link: null cuando no exista un enlace externo.
const projects = [
  {
    title: "Diseño y evaluación de una pipeline de Machine Learning para la clasificación automática de la marcha",
    desc: "Tesis de máster centrada en el diseño, implementación y validación de una pipeline avanzada de Machine Learning para la clasificación automática de la marcha humana en sujetos sanos y en personas con patologías neurológicas y genéticas, en particular Parálisis Cerebral y síndrome de Down. El trabajo abarca todo el flujo de análisis de datos de gait analysis adquiridos en laboratorio, desde la gestión, limpieza y normalización de señales biomecánicas, hasta la ingeniería de un amplio conjunto de características espaciotemporales, cinemáticas y dinámicas, incluyendo índices de simetría, medidas de similitud entre formas de onda y parámetros energéticos. La pipeline incluye además procedimientos de selección y reducción de dimensionalidad, el entrenamiento, la optimización y la comparación sistemática de diferentes modelos de clasificación supervisada, con estrategias de validación cruzada y control del riesgo de sobreajuste. El rendimiento de los modelos se evalúa mediante métricas estándar (accuracy, precision, recall, F1-score, ROC-AUC) y análisis estadísticos, analizando el impacto de las distintas configuraciones experimentales y de la composición de los grupos de control. El objetivo final es desarrollar un sistema robusto, interpretable y computacionalmente eficiente, con potencial aplicabilidad clínica como herramienta de apoyo objetivo al diagnóstico, la caracterización de patrones de marcha y el seguimiento de la evolución de las patologías a lo largo del tiempo.",
    tags: ["Python", "Machine Learning", "Gait Analysis"],
    link: null
  },
  {
    title: "Análisis del movimiento en bailarinas para la mejora técnica y la prevención de lesiones",
    desc: "El proyecto analizó los movimientos de bailarinas con distintos niveles de experiencia (Academia de La Scala, formación preacadémica y nivel amateur) durante la ejecución de plié, grand plié y tendu. El ángulo del tobillo fue monitorizado para identificar diferencias entre los grupos y definir un estándar de referencia basado en el movimiento de la bailarina más experimentada. El análisis de datos se realizó mediante MATLAB, con el objetivo de apoyar tanto la mejora técnica como la prevención de lesiones. Este trabajo de tesis dio lugar a una publicación científica revisada por pares, disponible en: https://ieeexplore.ieee.org/document/10164042",
    tags: ["MATLAB", "Análisis de Datos", "Biomecánica"],
    link: "https://ieeexplore.ieee.org/document/10164042"
  },
  {
    title: "Análisis biomecánico del tiro libre en baloncesto mediante motion capture y simulación",
    desc: "El proyecto consistió en el registro de un tiro libre mediante dos cámaras sincronizadas, con marcadores colocados en el cuerpo del atleta. Tras la extracción de los fotogramas, los marcadores fueron identificados y el movimiento reconstruido utilizando MOKKA y OpenSim. Se analizaron y compararon dos técnicas: tiro libre clásico y tiro libre con la pierna levantada, evaluando los parámetros biomecánicos asociados.",
    tags: ["Motion Capture", "Mokka", "OpenSim", "Biomecánica"],
    link: null
  },
  {
    title: "Deep learning para la segmentación del tracto vocal a partir de datos MRI",
    desc: "Proyecto de visión por computador basado en un conjunto de imágenes MRI del tracto vocal previamente anotadas. Se implementó y entrenó una red neuronal U-Net para la segmentación automática de las principales estructuras anatómicas (labio superior e inferior, paladar blando, lengua, cabeza, esófago y fondo). El objetivo fue evaluar la precisión de la red en la reconstrucción anatómica detallada como apoyo a estudios clínicos y de investigación.",
    tags: ["Python", "TensorFlow", "Keras", "Deep Learning"],
    link: null
  },
  {
    title: "Modelo de machine learning para la predicción de inundaciones urbanas",
    desc: "Estudio de varios modelos de machine learning entrenados con un conjunto de datos que incluye información topológica de una ciudad, datos históricos de precipitaciones y registros de inundaciones urbanas. El objetivo fue desarrollar un sistema predictivo capaz de estimar la probabilidad de inundación en áreas urbanas específicas en función de las condiciones meteorológicas y la morfología del territorio.",
    tags: ["Python", "Machine Learning", "Scikit-learn"],
    link: null
  },
  {
    title: "Segmentación automática de los ventrículos cardíacos a partir de imágenes MRI",
    desc: "Aplicación de técnicas de análisis de imágenes para la segmentación automática de los ventrículos cardíacos a partir de secuencias MRI. El proyecto se desarrolló en MATLAB con el objetivo de apoyar la cuantificación y el estudio de las estructuras cardíacas con fines diagnósticos y de investigación.",
    tags: ["MATLAB", "Procesamiento de Imágenes", "Imagen Médica"],
    link: null
  },
  {
    title: "Análisis de señales EEG y extracción del hipnograma para estudios del sueño",
    desc: "Procesamiento de señales EEG registradas durante el sueño mediante MATLAB, aplicando técnicas de procesamiento de señales para la extracción automática del hipnograma. El proyecto permitió identificar y clasificar las diferentes fases del sueño como apoyo a análisis clínicos y de investigación.",
    tags: ["MATLAB", "Procesamiento de Señales", "EEG"],
    link: null
  },
  {
    title: "Desarrollo de un mockup de aplicación de federated learning para el análisis de datos médicos y el apoyo a decisiones clínicas",
    desc: "Desarrollo de un mockup demostrativo para un sistema de federated learning aplicado al ámbito sanitario. El objetivo fue mostrar el funcionamiento de una plataforma capaz de integrar funcionalidades para pacientes, médicos y técnicos, simulando el entrenamiento distribuido de modelos predictivos para apoyar la toma de decisiones clínicas, sin utilizar datos reales.",
    tags: ["Python", "Federated Learning", "Machine Learning"],
    link: null
  }
];

// Renderizar proyectos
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
        <button class="toggle-btn" data-target="desc-${i}">Ver más</button>
      </div>
      <div class="tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
    `;
    grid.appendChild(card);
  });

  // Listener para botones "Ver más"
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);

      document.querySelectorAll('.desc').forEach(desc => {
        if (desc !== target) desc.classList.add('hidden');
      });

      document.querySelectorAll('.toggle-btn').forEach(b => {
        if (b !== btn) b.textContent = "Ver más";
      });

      target.classList.toggle('hidden');
      btn.textContent = target.classList.contains('hidden') ? "Ver más" : "Ocultar";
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
        let msg = 'Algo salió mal. Inténtalo de nuevo más tarde.';
        try {
          const err = await res.json();
          if (err?.errors?.length) {
            msg = err.errors.map(e => e.message).join(' ');
          }
        } catch(_) {}
        if (statusEl) statusEl.textContent = msg;
      }
    } catch {
      if (statusEl) statusEl.textContent = 'Error de red. Comprueba tu conexión e inténtalo de nuevo.';
    } finally {
      submitBtn.disabled = false;
    }
  });
}
