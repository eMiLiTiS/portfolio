// Año en el footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// Tema oscuro / claro
const body = document.body;
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    body.classList.add("dark");
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        body.classList.toggle("dark");
        localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
    });
}

// Animaciones fade-in al hacer scroll
const fadeEls = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.2 }
);

fadeEls.forEach((el) => observer.observe(el));

// ---------------------------
// SISTEMA DE IDIOMA ES / EN
// ---------------------------

// Botón de cambio de idioma
const langToggle = document.getElementById("lang-toggle");

const translations = {
    es: {
        "title": "Emilio Cócera Beltrán | Portfolio",
        "logo": "Emilio.dev",

        "nav-home": "Inicio",
        "nav-about": "Sobre mí",
        "nav-projects": "Proyectos",
        "nav-skills": "Habilidades",
        "nav-contact": "Contacto",

        "hero-kicker": "Desarrollador Web Junior",
        "hero-title": "Hola, soy Emilio Cócera.",
        "hero-subtitle": "Me especializo en desarrollo Frontend y diseño UI limpio y moderno. Busco mis primeras prácticas en empresa para aprender, aportar valor y crecer como profesional.",
        "btn-projects": "Ver proyectos",
        "btn-contact": "Contactar",
        "cv-es": "Descargar CV (ES)",
        "cv-en": "Descargar CV (EN)",
        "cv-online": "Ver CV online",
        "cv-title": "Currículum",
        "cv-online": "Ver CV online",


        "about-title": "Sobre mí",
        "about-subtitle": "Un poco de mi historia y motivación.",
        "about-p1": "Soy un desarrollador web junior con interés especial en el Frontend y el diseño de interfaces claras, modernas e intuitivas. Actualmente estoy estudiando Desarrollo de Aplicaciones Web y busco una oportunidad de prácticas en empresa que pueda convertirse en una relación laboral a largo plazo.",
        "about-p2": "Viví durante varios años en Vancouver (Canadá), lo que me permitió mejorar mi inglés, acostumbrarme a entornos multiculturales y desarrollar una mentalidad muy abierta y flexible.",
        "about-p3": "También participé como voluntario durante un año en el West End – Coal Harbour Community Policing Centre en Vancouver, lo que reforzó mis habilidades de comunicación, responsabilidad y trabajo en equipo.",

        "projects-title": "Proyectos",
        "projects-subtitle": "Algunos proyectos que reflejan mi forma de trabajar.",

        "p1-title": "Jhon Florez Peluqueros",
        "p1-desc": "Sitio web moderno para una peluquería, con enfoque en la imagen de marca, reservas online y una experiencia visual atractiva.",
        "p1-tech": "HTML · CSS · JavaScript",
        "p1-view": "Ver sitio",

        "p2-title": "Valencia Tierra de Aventuras",
        "p2-desc": "Página web para actividades de aventura, pensada para mostrar servicios, transmitir emoción y ser fácilmente usable en móvil.",
        "p2-tech": "HTML · CSS · JavaScript",
        "p2-view": "Ver sitio",

        "skills-title": "Habilidades",
        "skills-subtitle": "Tecnologías con las que trabajo.",
        "skill-html": "HTML5",
        "skill-css": "CSS3",
        "skill-js": "JavaScript",
        "skill-php": "PHP",
        "skill-sql": "SQL / MySQL",
        "skill-pma": "phpMyAdmin",
        "skill-git": "Git & GitHub",
        "skill-figma": "Figma",
        "skill-linux": "Linux / Bash",

        "contact-title": "Contacto",
        "contact-subtitle": "Si te encaja mi perfil, estaré encantado de hablar.",
        "contact-email-btn": "Escríbeme por email",
        "contact-whatsapp-btn": "Escríbeme por WhatsApp",

        "footer-text": "© Emilio Cócera Beltrán. Todos los derechos reservados.",
        "footer-legal": "Aviso legal",
        "footer-privacy": "Política de privacidad",
        "footer-cookies": "Política de cookies"
    },

    en: {
        "title": "Emilio Cocera Beltrán | Portfolio",
        "logo": "Emilio.dev",

        "nav-home": "Home",
        "nav-about": "About me",
        "nav-projects": "Projects",
        "nav-skills": "Skills",
        "nav-contact": "Contact",

        "hero-kicker": "Junior Web Developer",
        "hero-title": "Hi, I'm Emilio Cócera.",
        "hero-subtitle": "I specialize in Frontend development and clean, modern UI design. I am looking for my first internship where I can learn, contribute, and grow professionally.",
        "btn-projects": "View projects",
        "btn-contact": "Get in touch",
        "cv-es": "Download CV (ES)",
        "cv-en": "Download CV (EN)",
        "cv-online": "View online CV",
        "cv-title": "Curriculum",
        "cv-online": "View online CV",


        "about-title": "About me",
        "about-subtitle": "A bit about my background and motivation.",
        "about-p1": "I am a junior web developer with a special interest in Frontend development and the creation of clean, modern, and intuitive user interfaces. I am currently studying Web Application Development and looking for an internship that could become a long-term professional opportunity.",
        "about-p2": "I lived for several years in Vancouver (Canada), which allowed me to improve my English, adapt to multicultural environments, and develop an open and flexible mindset.",
        "about-p3": "I also volunteered for one year at the West End – Coal Harbour Community Policing Centre in Vancouver, strengthening my communication, responsibility, and teamwork skills.",

        "projects-title": "Projects",
        "projects-subtitle": "Some projects that reflect my way of working.",

        "p1-title": "Jhon Florez Peluqueros",
        "p1-desc": "Modern website for a hair salon, focused on brand identity, online booking, and an attractive visual experience.",
        "p1-tech": "HTML · CSS · JavaScript",
        "p1-view": "View site",

        "p2-title": "Valencia Tierra de Aventuras",
        "p2-desc": "Website for adventure activities, designed to showcase services, convey excitement, and be fully mobile-friendly.",
        "p2-tech": "HTML · CSS · JavaScript",
        "p2-view": "View site",

        "skills-title": "Skills",
        "skills-subtitle": "Technologies I work with.",
        "skill-html": "HTML5",
        "skill-css": "CSS3",
        "skill-js": "JavaScript",
        "skill-php": "PHP",
        "skill-sql": "SQL / MySQL",
        "skill-pma": "phpMyAdmin",
        "skill-git": "Git & GitHub",
        "skill-figma": "Figma",
        "skill-linux": "Linux / Bash",

        "contact-title": "Contact",
        "contact-subtitle": "If my profile matches what you're looking for, I'd be happy to talk.",
        "contact-email-btn": "Email me",
        "contact-whatsapp-btn": "Message me on WhatsApp",

        "footer-text": "© Emilio Cócera Beltrán. All rights reserved.",
        "footer-legal": "Legal notice",
        "footer-privacy": "Privacy policy",
        "footer-cookies": "Cookies policy"
    }
};


// const langToggle = document.getElementById("lang-toggle"); ← ya estaba declarada

langToggle.addEventListener("click", () => {
    const currentLang = document.documentElement.lang;
    const newLang = currentLang === "es" ? "en" : "es";

    document.documentElement.lang = newLang;
    updateTexts(newLang);

    langToggle.textContent = newLang === "es" ? "ES / EN" : "EN / ES";
});

function updateTexts(lang) {
    document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        el.textContent = translations[lang][key];
    });
}

// === MODALES LEGALES ===
const modalOverlay = document.getElementById("modal-overlay");
const modalLegal = document.getElementById("modal-legal");
const modalPrivacy = document.getElementById("modal-privacy");
const modalCookies = document.getElementById("modal-cookies");

function openModal(modal) {
    modalOverlay.classList.add("active");
    modal.classList.add("active");
}

function closeModals() {
    modalOverlay.classList.remove("active");
    modalLegal.classList.remove("active");
    modalPrivacy.classList.remove("active");
    modalCookies.classList.remove("active");
}

// Cerrar al clicar en overlay
modalOverlay.addEventListener("click", closeModals);

// Cerrar con botones ✕
document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", closeModals);
});

// Abrir desde footer
document.querySelector("[data-key='footer-legal']").addEventListener("click", (e) => {
    e.preventDefault();
    openModal(modalLegal);
});

document.querySelector("[data-key='footer-privacy']").addEventListener("click", (e) => {
    e.preventDefault();
    openModal(modalPrivacy);
});

document.querySelector("[data-key='footer-cookies']").addEventListener("click", (e) => {
    e.preventDefault();
    openModal(modalCookies);
});

// Cerrar con ESC
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModals();
});
