document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. MENÚ MÓVIL (LÓGICA MEJORADA) ---
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');
    // Seleccionamos los enlaces para cerrar el menú al hacer click
    const menuLinks = document.querySelectorAll('.nav-links a'); 

    if(menuToggle){
        // Abrir/Cerrar menú
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            toggleIcon();
        });
    }

    // CERRAR MENÚ AUTOMÁTICAMENTE al tocar un enlace
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if(window.innerWidth <= 768 && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                toggleIcon();
            }
        });
    });

    // Función auxiliar para cambiar icono (Hamburguesa <-> X)
    function toggleIcon() {
        const icon = menuToggle.querySelector('i');
        if(navLinks.classList.contains('active')){
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    }

    // --- 2. ANIMACIÓN SCROLL ---
    const elementsToAnimate = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    elementsToAnimate.forEach(el => observer.observe(el));


    // --- 3. SISTEMA DE TRADUCCIÓN ---
    const langToggleBtn = document.getElementById('lang-toggle');
    const currentLangSpan = document.getElementById('current-lang');
    
    let currentLang = 'es';

    const translations = {
        es: {
            nav_services: "Servicios",
            nav_pricing: "Planes",
            nav_app: "Descargar App",
            hero_title: "El futuro del mantenimiento<br>en tu hogar",
            hero_subtitle: "Conecta con gasfiteros, electricistas y técnicos certificados en segundos. Gestión inteligente para profesionales.",
            btn_search: "Buscar Técnico",
            btn_demo: "Ver Demo",
            
            // BENEFICIOS
            ben_1_title: "100% Verificados",
            ben_1_desc: "Técnicos certificados con antecedentes revisados.",
            ben_2_title: "Respuesta Rápida",
            ben_2_desc: "Ayuda en minutos, olvídate de esperar días.",
            ben_3_title: "Pagos Seguros",
            ben_3_desc: "Transacciones protegidas sin costos ocultos.",

            services_title: "Servicios Integrados",
            services_subtitle: "Todo lo que necesitas en una sola plataforma.",
            serv_1_title: "Gasfitería",
            serv_1_desc: "Detección de fugas y reparaciones.",
            serv_2_title: "Electricidad",
            serv_2_desc: "Instalaciones certificadas.",
            serv_3_title: "Limpieza",
            serv_3_desc: "Servicio doméstico completo.",
            serv_4_title: "Seguridad",
            serv_4_desc: "Cámaras y cerrajería.",
            pricing_title: "Planes para Técnicos",
            plan_1_name: "Starter",
            plan_1_price: "Gratis",
            plan_1_feat1: "✔ 5 Solicitudes/mes",
            plan_1_feat2: "✔ Perfil Básico",
            btn_start: "Empezar",
            plan_2_name: "Profesional",
            per_month: "/mes",
            plan_2_feat1: "✔ Solicitudes Ilimitadas",
            plan_2_feat2: "✔ Posicionamiento Top",
            plan_2_feat3: "✔ Soporte Prioritario",
            btn_upgrade: "Mejorar Plan",
            footer_mission: "Nuestra misión es hacer que el mantenimiento del hogar sea rápido, seguro y confiable.",
            footer_company: "Compañía",
            link_about: "Sobre Nosotros",
            link_careers: "Carreras",
            link_press: "Prensa",
            footer_legal: "Legal",
            link_terms: "Términos",
            link_privacy: "Privacidad",
            link_cookies: "Cookies",
            footer_follow: "Síguenos",
            footer_copy: "© 2025 HomeFix. Todos los derechos reservados."
        },
        en: {
            nav_services: "Services",
            nav_pricing: "Pricing",
            nav_app: "Download App",
            hero_title: "The future of home<br>maintenance",
            hero_subtitle: "Connect with certified plumbers, electricians, and technicians in seconds. Smart management for professionals.",
            btn_search: "Find Technician",
            btn_demo: "View Demo",
            
            // BENEFITS TRANSLATIONS
            ben_1_title: "100% Verified",
            ben_1_desc: "Certified technicians with background checks.",
            ben_2_title: "Fast Response",
            ben_2_desc: "Find help in minutes, forget about waiting days.",
            ben_3_title: "Secure Payments",
            ben_3_desc: "Protected transactions with no hidden fees.",

            services_title: "Integrated Services",
            services_subtitle: "Everything you need in a single platform.",
            serv_1_title: "Plumbing",
            serv_1_desc: "Leak detection and repairs.",
            serv_2_title: "Electrical",
            serv_2_desc: "Certified installations.",
            serv_3_title: "Cleaning",
            serv_3_desc: "Complete home service.",
            serv_4_title: "Security",
            serv_4_desc: "Cameras and locksmith.",
            pricing_title: "Plans for Technicians",
            plan_1_name: "Starter",
            plan_1_price: "Free",
            plan_1_feat1: "✔ 5 Requests/month",
            plan_1_feat2: "✔ Basic Profile",
            btn_start: "Start Now",
            plan_2_name: "Professional",
            per_month: "/mo",
            plan_2_feat1: "✔ Unlimited Requests",
            plan_2_feat2: "✔ Top Positioning",
            plan_2_feat3: "✔ Priority Support",
            btn_upgrade: "Upgrade Plan",
            footer_mission: "Our mission is to make home maintenance fast, safe, and reliable.",
            footer_company: "Company",
            link_about: "About Us",
            link_careers: "Careers",
            link_press: "Press",
            footer_legal: "Legal",
            link_terms: "Terms",
            link_privacy: "Privacy",
            link_cookies: "Cookies",
            footer_follow: "Follow Us",
            footer_copy: "© 2025 HomeFix. All rights reserved."
        }
    };

    langToggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'es' ? 'en' : 'es';
        currentLangSpan.textContent = currentLang.toUpperCase();
        langToggleBtn.setAttribute('aria-label', currentLang === 'es' ? 'Cambiar idioma a Inglés' : 'Switch language to Spanish');
        document.documentElement.lang = currentLang;

        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[currentLang][key]) {
                if(key === 'hero_title') {
                    element.innerHTML = translations[currentLang][key];
                } else {
                    element.textContent = translations[currentLang][key];
                }
            }
        });
    });
});