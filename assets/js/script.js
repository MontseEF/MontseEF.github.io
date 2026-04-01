document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");
  const langToggle = document.getElementById("langToggle");

  function setTheme(isDark) {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    setTheme(savedTheme === "dark");
  }

  themeToggle?.addEventListener("click", () => {
    const isDarkNow = !document.documentElement.classList.contains("dark");
    setTheme(isDarkNow);
  });

  const translations = {
    es: {
      "nav.home": "Inicio",
      "nav.about": "Sobre mí",
      "nav.experience": "Experiencia",
      "nav.projects": "Proyectos",
      "nav.contact": "Contacto",

      "hero.badge": "Disponible para oportunidades",
      "hero.title": "Música, contenido y exploración digital.",
      "hero.text":
        "Soy una apasionada por la música, el descubrimiento de artistas y la forma en que la música puede comunicarse de manera cercana, auténtica y creativa a través de lo digital.",
      "hero.projects": "Ver proyectos",
      "hero.cv": "Descargar CV",

      "about.title": "Sobre mí",
      "about.p1":
        "Me interesa la música, el descubrimiento de artistas y la manera en que se construye una identidad a través del contenido digital. Siempre estoy escuchando sonidos nuevos, armando playlists y observando cómo una propuesta musical puede conectar con distintas personas.",
      "about.p2":
        "Además de mi interés por la curaduría y la comunicación, cuento con experiencia en atención al cliente, procesos administrativos y trabajo con sistemas, lo que me ha permitido desarrollar organización, adaptabilidad y una forma de trabajo ordenada. También he complementado mi perfil con formación en desarrollo web, inteligencia artificial y programación en Python.",

      "experience.title": "Experiencia & Educación",
      "experience.work": "Experiencia",
      "experience.education": "Educación",

      "job1.dates": "Sep 2024 — Ene 2025",
      "job1.title": "Asistente Administrativa",
      "job1.company": "Falabella",
      "job1.description":
        "Elaboración de informes administrativos, apoyo en inventarios, uso de Atlas y atención a clientes en procesos de distribución y devoluciones.",

      "job2.dates": "Jun 2019 — Jul 2024",
      "job2.title": "Administrativa y Vendedora",
      "job2.company": "Ferretería Zona Franca",
      "job2.description":
        "Gestión de facturación, pagos a proveedores, atención a clientes, ventas técnicas, control de stock y seguimiento administrativo.",

      "job3.dates": "Jun 2019 — Ago 2019",
      "job3.title": "Asistente de Atención",
      "job3.company": "Integramédica",
      "job3.description":
        "Atención a clientes, venta de bonos médicos, manejo de SAP y coordinación de agendas médicas.",

      "education1.date": "2025 — actual",
      "education1.title": "Bootcamp Python",
      "education1.company": "Talento Digital para Chile",
      "education1.description": "En curso.",

      "education2.date": "2025",
      "education2.title": "Bootcamp Inteligencia Artificial",
      "education2.company": "Samsung Innovation Campus",
      "education2.description": "Formación certificada de 260 horas.",

      "education3.date": "2025",
      "education3.title": "Bootcamp Desarrollo Web Full Stack",
      "education3.company": "Universidad del Desarrollo",
      "education3.description": "Formación certificada de 280 horas.",

      "education4.date": "2019",
      "education4.title": "Inglés A2",
      "education4.company":
        "Cambridge Assessment English - Instituto Chileno Británico de Cultura",
      "education4.description":
        "Certificación Cambridge English – ESOL International.",

      "education5.date": "2017 — 2018",
      "education5.title": "Técnico en Administración de Empresas",
      "education5.company": "Colegio San Cayetano",
      "education5.description": "Mención en Recursos Humanos.",

      "projects.title": "Proyectos",
      "project1.title": "Generador Musical Random",
      "project1.description":
        "Proyecto interactivo para explorar combinaciones y estilos musicales.",
      "project2.title": "Contenido musical en TikTok",
      "project2.description":
        "Espacio de descubrimiento, recomendaciones y contenido en torno a la música.",
      "project3.title": "Sitio web en desarrollo",
      "project3.description":
        "Proyecto en construcción para una propuesta vinculada a música y presencia digital.",
      "project3.coming": "Próximamente",

      "contact.title": "Contacto",
      "contact.text":
        "Si quieres contactarme para una oportunidad, colaboración o proyecto relacionado con música y contenido, puedes hacerlo directamente a través de estos medios.",
    },

    en: {
      "nav.home": "Home",
      "nav.about": "About Me",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.contact": "Contact",

      "hero.badge": "Available for opportunities",
      "hero.title": "Music, content, and digital exploration.",
      "hero.text":
        "I’m interested in music curation, artist discovery, and the way music can be communicated in a close, authentic, and creative way through digital spaces.",
      "hero.projects": "View projects",
      "hero.cv": "Download CV",

      "about.title": "About Me",
      "about.p1":
        "I’m interested in music, artist discovery, and the way identity can be built through digital content. I’m always listening to new sounds, creating playlists, and observing how a musical proposal can connect with different people.",
      "about.p2":
        "In addition to my interest in curation and communication, I have experience in customer service, administrative processes, and systems work, which has allowed me to develop organization, adaptability, and a structured way of working. I have also strengthened my profile through training in web development, artificial intelligence, and Python programming.",

      "experience.title": "Experience & Education",
      "experience.work": "Experience",
      "experience.education": "Education",

      "job1.dates": "Sep 2024 — Jan 2025",
      "job1.title": "Administrative Assistant",
      "job1.company": "Falabella",
      "job1.description":
        "Preparation of administrative reports, inventory support, Atlas system usage, and customer service in distribution and returns processes.",

      "job2.dates": "Jun 2019 — Jul 2024",
      "job2.title": "Administrative Assistant and Sales Associate",
      "job2.company": "Ferretería Zona Franca",
      "job2.description":
        "Invoice management, supplier payments, customer service, technical sales, stock control, and administrative follow-up.",

      "job3.dates": "Jun 2019 — Aug 2019",
      "job3.title": "Customer Service Assistant",
      "job3.company": "Integramédica",
      "job3.description":
        "Customer service, medical voucher sales, SAP usage, and medical schedule coordination.",

      "education1.date": "2025 — current",
      "education1.title": "Python Bootcamp",
      "education1.company": "Talento Digital para Chile",
      "education1.description": "In progress.",

      "education2.date": "2025",
      "education2.title": "Artificial Intelligence Bootcamp",
      "education2.company": "Samsung Innovation Campus",
      "education2.description": "260-hour certified training.",

      "education3.date": "2025",
      "education3.title": "Full Stack Web Development Bootcamp",
      "education3.company": "Universidad del Desarrollo",
      "education3.description": "280-hour certified training.",

      "education4.date": "2019",
      "education4.title": "English A2",
      "education4.company":
        "Cambridge Assessment English - Instituto Chileno Británico de Cultura",
      "education4.description":
        "Cambridge English Certification – ESOL International.",

      "education5.date": "2017 — 2018",
      "education5.title": "Technical Degree in Business Administration",
      "education5.company": "Colegio San Cayetano",
      "education5.description": "Specialization in Human Resources.",

      "projects.title": "Projects",
      "project1.title": "Random Music Generator",
      "project1.description":
        "Interactive project to explore combinations and musical styles.",
      "project2.title": "Music Content on TikTok",
      "project2.description":
        "A space for discovery, recommendations, and music-related content.",
      "project3.title": "Website in Development",
      "project3.description":
        "Project currently under construction for a concept related to music and digital presence.",
      "project3.coming": "Coming soon",

      "contact.title": "Contact",
      "contact.text":
        "If you’d like to contact me for an opportunity, collaboration, or project related to music and content, you can do so directly through these channels.",
    },
  };

  function applyLanguage(lang) {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      if (translations[lang] && translations[lang][key]) {
        element.textContent = translations[lang][key];
      }
    });

    if (langToggle) {
      langToggle.innerHTML = `
        <span class="material-symbols-outlined text-sm">translate</span>
        ${lang === "es" ? "EN/ES" : "ES/EN"}
      `;
    }

    localStorage.setItem("language", lang);
  }

  let currentLang = localStorage.getItem("language") || "es";
  applyLanguage(currentLang);

  langToggle?.addEventListener("click", () => {
    currentLang = currentLang === "es" ? "en" : "es";
    applyLanguage(currentLang);
  });
});
