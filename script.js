/* ========================================
   Carnicería Kepa Loidi - JavaScript
======================================== */

// ========================================
// Traducciones
// ========================================
const translations = {
    es: {
        nav: {
            home: "Inicio",
            about: "Nosotros",
            awards: "Premios",
            products: "Productos",
            location: "Ubicación",
            contact: "Contacto",
            txistorra: "Txistorra",
            odolkia: "Morcilla",
            precocinados: "Precocinados"
        },
        hero: {
            subtitle: "Carnicería Artesanal",
            title: "Carnicería <br><span>Kepa Loidi</span>",
            description: "Desde 1978 ofreciendo la mejor calidad en carnes seleccionadas. Tradición, experiencia y el mejor servicio en cada corte.",
            button: "Contactar",
            imageText: "Imagen de carnicería"
        },
        about: {
            subtitle: "Nuestra Historia",
            title: "Tradición Familiar <br>Desde 1978",
            text1: "En Carnicería Kepa Loidi, llevamos desde 1978 dedicados a la selección y preparación de las mejores carnes. Nuestro compromiso es ofrecer a nuestros clientes productos de máxima calidad, seleccionados cuidadosamente para garantizar el mejor sabor y frescura.",
            text2: "Cada día trabajamos con la misma ilusión que el primero, manteniendo las técnicas tradicionales de corte y preparación, combinadas con las últimas innovaciones del sector.",
            feature1: "Carne 100% seleccionada",
            feature2: "Trato personalizado",
            feature3: "Productos de proximidad",
            feature4: "Más de 45 años de experiencia",
            imageText: "Nuestro equipo"
        },
        awards: {
            subtitle: "Reconocimientos",
            title: "Nuestros Premios",
            description: "A lo largo de nuestra trayectoria hemos recibido diversos reconocimientos que avalan nuestra dedicación y calidad.",
            award1: {
                title: "2º Premio Gipuzkoa Burger Week 2022",
                year: "Gipuzkoa Burger Week",
                description: "Reconocimiento a la excelencia en la calidad de hamburguesas artesanales."
            },
            award2: {
                title: "Txapelduna Campeonato de Txistorra 2020",
                year: "Euskal Herria 2020",
                description: "Primer premio en el campeonato de txistorra de Euskal Herria."
            },
            award3: {
                title: "Txapelduna – XI. Concurso de Chorizo Cocido · Azpeitia 2025",
                year: "Azpeitia · Noviembre 2025",
                description: "Primer premio en el XI Concurso de Chorizo Cocido del País Vasco, celebrado en Azpeitia el 8 de noviembre de 2025."
            },
            award4: {
                title: "Txapelduna – XXVIII. Concurso de Txistorra Santo Tomás · Euskal Herria 2024",
                year: "Euskal Herria · Santo Tomás 2024",
                description: "Campeones del XXVIII Concurso de Txistorra de Euskal Herria en el marco de la feria de Santo Tomás 2024."
            },
            award5: {
                title: "1.º Premio – XIX. Concurso de Morcilla · Beasain 2003",
                year: "Beasaingo Udala · 2003",
                description: "Primer premio en el XIX Concurso de Odolki (morcilla) organizado por el Ayuntamiento de Beasain."
            }
        },
        products: {
            subtitle: "Nuestra Selección",
            title: "Productos Destacados",
            description: "Elaboración propia y selección de los mejores productos cárnicos desde 1978.",
            cat1: {
                title: "Obrador de Productos Cárnicos",
                description: "Elaboración propia artesanal desde 1978. Todo lo que sale de nuestro obrador está hecho con las mejores materias primas y técnicas tradicionales."
            },
            cat2: {
                title: "Embutidos Artesanales",
                description: "Txistorra, chorizo y morcilla elaborados artesanalmente. Txapeldunak del Campeonato de Txistorra de Euskal Herria 2024.",
                masTxistorra: "Ver la txistorra →",
                masOdolkia: "Ver la morcilla →"
            },
            cat3: {
                title: "Precocinados y Preparados",
                description: "Carnes preparadas y cocinadas listas para calentar y servir. Albóndigas, hamburguesas artesanales, rabillo en salsa y mucho más. Calidad de obrador en tu mesa.",
                mas: "Ver los precocinados →"
            },
            cat4: {
                title: "Charcutería de Elaboración Propia: Del Obrador a tu Mesa",
                description: "En Kepa Loidi recuperamos el oficio charcutero elaborando nosotros mismos jamón cocido, chopped, mortadela y cabeza de jabalí. Controlamos todo el proceso para asegurar frescura y un sabor superior."
            }
        },
        location: {
            subtitle: "Encuéntranos",
            title: "Nuestra Ubicación",
            address: {
                title: "Dirección",
                text: "Pelotari Kalea, 1<br>20810 Orio, Gipuzkoa"
            },
            hours: {
                title: "Horario",
                monday: "Lunes",
                tuesday: "Martes",
                wednesday: "Miércoles",
                thursday: "Jueves",
                friday: "Viernes",
                saturday: "Sábado",
                sunday: "Domingo",
                closed: "Cerrado"
            }
        },
        contact: {
            subtitle: "Hablemos",
            title: "Contacto",
            description: "¿Tienes alguna pregunta o pedido especial? ¡Estamos aquí para ayudarte!",
            phone: {
                title: "Teléfono"
            },
            whatsapp: {
                title: "WhatsApp"
            },
            email: {
                title: "Email"
            },
            form: {
                name: "Nombre",
                email: "Email",
                phone: "Teléfono",
                message: "Mensaje",
                submit: "Enviar Mensaje",
                consent: "He leído y acepto la <a href=\"privacidad.html\">política de privacidad</a>."
            }
        },
        footer: {
            description: "Carnicería artesanal con tradición y calidad desde 1978.",
            links: {
                title: "Enlaces",
                home: "Inicio",
                about: "Nosotros",
                awards: "Premios",
                products: "Productos"
            },
            contact: {
                title: "Contacto",
                address: "📍 Pelotari Kalea, 1, Orio",
                phone: "📞 943 83 25 65",
                email: "✉️ info@kepaloidi.com"
            },
            copyright: "&copy; 2026 Carnicería Kepa Loidi. Todos los derechos reservados.",
            legal: {
                aviso: "Aviso legal",
                privacidad: "Política de privacidad"
            }
        },
            alt: {
                logo: "Carnicería Kepa Loidi",
                equipo: "Equipo de la Carnicería Kepa Loidi en Orio",
                premioAzpeitia2025: "Diploma de Txapelduna del XI Concurso de Chorizo Cocido, Azpeitia 2025",
                premioSantoTomas2024: "Diploma de Txapelduna del XXVIII Concurso de Txistorra de Santo Tomás, 2024",
                premioBurgerWeek2022: "Diploma del 2º premio de la Gipuzkoa Burger Week 2022",
                premioTxistorra2020: "Diploma de Txapelduna del Campeonato de Txistorra de Euskal Herria 2020",
                premioBeasain2003: "Diploma del 1er premio del XIX Concurso de Odolki, Beasain 2003",
                obradorElaboracion: "Elaboración artesanal en el obrador de Kepa Loidi",
                obradorTxistorra: "Producción de txistorra artesana en Orio",
                obradorAinhoa: "Ainhoa elaborando txistorra en el obrador de Kepa Loidi",
                txistorra: "Txistorra artesana elaborada en Orio",
                chorizo: "Chorizo artesano de elaboración propia",
                morcilla: "Morcilla de elaboración propia",
                morcillaVerdura: "Morcilla de verdura en herradura",
                txikis: "Txikis de morcilla de Kepa Loidi",
                salchichaBizkaina: "Salchicha bizkaina artesana",
                albondigas: "Albóndigas caseras listas para calentar",
                hamburguesa: "Hamburguesas de vaca de elaboración propia",
                rabillo: "Rabillo en salsa precocinado",
                pollo: "Pollo en salsa precocinado",
                pastelFrio: "Pastel frío de la Carnicería Kepa Loidi",
                berenjenas: "Berenjenas rellenas gratinadas",
                charcuteria: "Charcutería de elaboración propia: jamón cocido, chopped, mortadela y cabeza de jabalí"
            }
    },
    eu: {
        nav: {
            home: "Hasiera",
            about: "Guri Buruz",
            awards: "Sariak",
            products: "Produktuak",
            location: "Kokapena",
            contact: "Harremana",
            txistorra: "Txistorra",
            odolkia: "Odolkia",
            precocinados: "Prestatuak"
        },
        hero: {
            subtitle: "Harategi Artisauala",
            title: "Kepa Loidi <br><span>Harategia</span>",
            description: "1978tik kalitate oneneko haragiak eskaintzen ditugu. Tradizioa, esperientzia eta zerbitzu hoberena mozketa bakoitzean.",
            button: "Harremanetan Jarri",
            imageText: "Harategiaren irudia"
        },
        about: {
            subtitle: "Gure Historia",
            title: "Familia Tradizioa <br>1978tik",
            text1: "Kepa Loidi Harategian, 1978tik daramatzagu haragi onenen hautaketan eta prestaketan. Gure konpromisoa da bezeroei kalitate maximoa duten produktuak eskaintzea, zapore eta freskotasun onena bermatzeko arretaz hautatuak.",
            text2: "Egunero lehenengo egunean bezainbeste ilusioz egiten dugu lan, mozketa eta prestaketa teknika tradizionalak mantenduz, sektoreko azken berrikuntzekin konbinatuta.",
            feature1: "Haragia %100 hautatua",
            feature2: "Tratu pertsonalizatua",
            feature3: "Gertuko produktuak",
            feature4: "45 urte baino gehiagoko esperientzia",
            imageText: "Gure taldea"
        },
        awards: {
            subtitle: "Aitortzak",
            title: "Gure Sariak",
            description: "Gure ibilbidean zehar aitortza ugari jaso ditugu gure dedikazioa eta kalitatea bermatzen dutenak.",
            award1: {
                title: "2. Saria Gipuzkoa Burger Week 2022",
                year: "Gipuzkoa Burger Week",
                description: "Eskuz egindako hanburgesen kalitatearen aitortza."
            },
            award2: {
                title: "Txapelduna Txistorra Txapelketa 2020",
                year: "Euskal Herria 2020",
                description: "Lehen saria Euskal Herriko txistorra txapelketan."
            },
            award3: {
                title: "Txapelduna – XI. Txorizo Egosi Lehiaketa · Azpeitia 2025",
                year: "Azpeitia · 2025eko azaroa",
                description: "Lehen saria Azpeitiak antolatutako XI. Euskal Herriko Txorizo Egosi Lehiaketan, 2025eko azaroaren 8an."
            },
            award4: {
                title: "Txapelduna – XXVIII. Txistor Lehiaketa Santo Tomas · Euskal Herria 2024",
                year: "Euskal Herria · Santo Tomas 2024",
                description: "Txapeldunak Santo Tomas 2024ko XXVIII. Euskal Herriko Txistor Lehiaketan."
            },
            award5: {
                title: "1. Saria – XIX. Odolki Lehiaketa · Beasain 2003",
                year: "Beasaingo Udala · 2003",
                description: "Lehen saria Beasaingo Udalak antolatutako XIX. Odolki Lehiaketan."
            }
        },
        products: {
            subtitle: "Gure Hautaketa",
            title: "Produktu Nabarmenak",
            description: "Elaborazio propioa eta haragi produktu onenen hautaketa 1978tik.",
            cat1: {
                title: "Haragi Produktuen Obradera",
                description: "Elaborazio artisaual propioa 1978tik. Gure obradoretatik irteten den guztia lehengai onenekin eta teknika tradizionalekin eginda dago."
            },
            cat2: {
                title: "Hestebete Artisaualak",
                description: "Txistorra, txorizoa eta odolkiak artisaualak. Euskal Herriko Txistorra Txapelketako Txapeldunak 2024an.",
                masTxistorra: "Ikusi txistorra →",
                masOdolkia: "Ikusi odolkia →"
            },
            cat3: {
                title: "Aurresukatuak eta Prestatuak",
                description: "Berogailuan jarri eta zerbitzatzeko prest dauden haragiak. Albondiga, hanburgesa artisaualak, errabiloa saltsatan eta gehiago. Obraderako kalitatea zure mahaian.",
                mas: "Ikusi prestatuak →"
            },
            cat4: {
                title: "Elaborazio Propioko Txarkuteria: Obraderatik Zure Mahaira",
                description: "Kepa Loidin txarkuteri-ofizioa berreskuratzen dugu guk geuk eginez urdaiazpiko egosiak, chopped, mortadela eta basurde-burua. Procesu osoa kontrolatzen dugu freskotasuna eta zapore nagusia bermatzeko."
            }
        },
        location: {
            subtitle: "Aurki Gaitzazu",
            title: "Gure Kokapena",
            address: {
                title: "Helbidea",
                text: "Pelotari Kalea, 1<br>20810 Orio, Gipuzkoa"
            },
            hours: {
                title: "Ordutegia",
                monday: "Astelehena",
                tuesday: "Asteartea",
                wednesday: "Asteazkena",
                thursday: "Osteguna",
                friday: "Ostirala",
                saturday: "Larunbata",
                sunday: "Igandea",
                closed: "Itxita"
            }
        },
        contact: {
            subtitle: "Hitz Egin Dezagun",
            title: "Harremana",
            description: "Galderen bat edo eskaera bereziren bat duzu? Hemen gaude laguntzeko!",
            phone: {
                title: "Telefonoa"
            },
            whatsapp: {
                title: "WhatsApp"
            },
            email: {
                title: "Emaila"
            },
            form: {
                name: "Izena",
                email: "Emaila",
                phone: "Telefonoa",
                message: "Mezua",
                submit: "Mezua Bidali",
                consent: "<a href=\"pribatutasuna.html\">Pribatutasun politika</a> irakurri dut eta onartzen dut."
            }
        },
        footer: {
            description: "1978tik tradizio eta kalitateko harategi artisauala.",
            links: {
                title: "Estekak",
                home: "Hasiera",
                about: "Guri Buruz",
                awards: "Sariak",
                products: "Produktuak"
            },
            contact: {
                title: "Harremana",
                address: "📍 Pelotari Kalea, 1, Orio",
                phone: "📞 943 83 25 65",
                email: "✉️ info@kepaloidi.com"
            },
            copyright: "&copy; 2026 Kepa Loidi Harategia. Eskubide guztiak erreserbatuta.",
            legal: {
                aviso: "Lege oharra",
                privacidad: "Pribatutasun politika"
            }
        },
            alt: {
                logo: "Kepa Loidi Harategia",
                equipo: "Kepa Loidi Harategiko taldea Orion",
                premioAzpeitia2025: "XI. Txorizo Egosi Lehiaketako txapeldun diploma, Azpeitia 2025",
                premioSantoTomas2024: "Santo Tomasetako XXVIII. Txistor Lehiaketako txapeldun diploma, 2024",
                premioBurgerWeek2022: "Gipuzkoa Burger Week 2022ko 2. sariaren diploma",
                premioTxistorra2020: "Euskal Herriko Txistorra Txapelketako txapeldun diploma, 2020",
                premioBeasain2003: "XIX. Odolki Lehiaketako 1. sariaren diploma, Beasain 2003",
                obradorElaboracion: "Elaborazio artisaua Kepa Loidiren obradorean",
                obradorTxistorra: "Txistorra artisaua ekoizten Orion",
                obradorAinhoa: "Ainhoa txistorra egiten Kepa Loidiren obradorean",
                txistorra: "Orion egindako txistorra artisaua",
                chorizo: "Etxean egindako txorizo artisaua",
                morcilla: "Etxean egindako odolkia",
                morcillaVerdura: "Barazki-odolkia, ferra formakoa",
                txikis: "Kepa Loidiren odolki-txikiak",
                salchichaBizkaina: "Bizkaina saltxitxa artisaua",
                albondigas: "Etxeko albondigak, berotu eta jateko prest",
                hamburguesa: "Etxean egindako behi-hanburgesak",
                rabillo: "Errabiloa saltsatan, aurresukatua",
                pollo: "Oilaskoa saltsatan, aurresukatua",
                pastelFrio: "Kepa Loidi Harategiko pastel hotza",
                berenjenas: "Alberjinia beteak gratinatuak",
                charcuteria: "Etxeko txarkuteria: urdaiazpiko egosia, chopped, mortadela eta basurde-burua"
            }
    }
};

// Idioma actual.
// Cada idioma tiene su propia URL (/ y /eu/) y el HTML ya se sirve traducido,
// así que el idioma lo manda la página, no localStorage.
let currentLang = document.documentElement.lang === 'eu' ? 'eu' : 'es';

// Busca una clave con puntos ("about.title") dentro de un idioma.
function traducir(lang, key) {
    let value = translations[lang];
    for (const k of key.split('.')) {
        if (value && value[k] !== undefined) {
            value = value[k];
        } else {
            return null;
        }
    }
    return value;
}

// Función para cambiar idioma
function changeLanguage(lang) {
    currentLang = lang;
    
    // Actualizar botones
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        }
    });
    
    // Actualizar textos
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const value = traducir(lang, element.dataset.i18n);
        
        if (value) {
            // Para inputs y textareas, actualizar placeholder
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = value;
            } else {
                element.innerHTML = value;
            }
        }
    });
    
    // Actualizar HTML con estructura compleja (data-i18n-html)
    document.querySelectorAll('[data-i18n-html]').forEach(element => {
        const key = element.dataset.i18nHtml;
        // Para tablas de horario, regenerar el HTML
        if (key === 'location.hours.table') {
            element.innerHTML = generateHoursTable(lang);
        } else {
            // Para otros elementos como about.title
            const value = traducir(lang, key);
            if (value) {
                element.innerHTML = value;
            }
        }
    });
    
    // Actualizar los textos alternativos de las imágenes
    document.querySelectorAll('[data-i18n-alt]').forEach(element => {
        const value = traducir(lang, element.dataset.i18nAlt);
        if (value) {
            element.alt = value;
        }
    });
    
    // No se guarda en localStorage aquí: eso lo hace el clic en el selector.
    // El atributo lang correcto ya viene servido en el HTML de cada versión.
}

// Generar tabla de horarios
function generateHoursTable(lang) {
    const hours = translations[lang].location.hours;
    const days = [
        { key: 'monday', time: '8:00–13:00' },
        { key: 'tuesday', time: '8:00–13:00' },
        { key: 'wednesday', time: '8:00–13:00' },
        { key: 'thursday', time: '8:00–13:00' },
        { key: 'friday', time: '8:00–13:00 | 17:00–20:00' },
        { key: 'saturday', time: '8:00–13:00' },
        { key: 'sunday', time: hours.closed, closed: true }
    ];
    
    return days.map(day => `
        <div class="hours-row">
            <span class="hours-day">${hours[day.key]}</span>
            <span class="hours-time${day.closed ? ' closed' : ''}">${day.time}</span>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // Idioma de la página
    // ========================================
    // El HTML ya viene traducido desde el servidor; esto rellena lo que se genera
    // por JS (la tabla de horarios) y deja el estado coherente.
    changeLanguage(currentLang);

    // ========================================
    // Selector de idioma
    // ========================================
    // Son enlaces a / y /eu/: guardamos la elección y dejamos que naveguen.
    // Al quedar guardada, la detección automática del navegador ya no la pisa.
    document.querySelectorAll('.lang-btn').forEach(link => {
        link.addEventListener('click', () => {
            try { localStorage.setItem('language', link.dataset.lang); } catch (e) {}
        });
    });
    
    // ========================================
    // Menú Móvil
    // ========================================
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navLinks = document.querySelectorAll('.nav-link');

    // Abrir menú
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
            navToggle.style.display = 'none';
            navClose.style.display = 'block';
        });
    }

    // Cerrar menú
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
            navToggle.style.display = '';
            navClose.style.display = '';
        });
    }

    // Cerrar menú al hacer click en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
            navToggle.style.display = '';
            navClose.style.display = '';
        });
    });
    
    // ========================================
    // Header con scroll
    // ========================================
    const header = document.getElementById('header');
    const scrollTopBtn = document.querySelector('.scroll-top');

    // ========================================
    // Event listener de scroll unificado (con throttle)
    // ========================================
    let ticking = false;

    // La cabecera es transparente porque en la portada se apoya sobre el hero
    // oscuro. Donde no hay hero, el texto blanco caería sobre fondo blanco, así
    // que ahí va siempre sólida.
    const sinHero = !document.querySelector('.hero');
    
    function handleScroll() {
        const scrollY = window.pageYOffset;
        
        // Header scrolled
        if (sinHero || scrollY >= 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Scroll top button visibility
        if (scrollTopBtn) {
            if (scrollY >= 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        }
        
        // Active link en navegación
        updateActiveNavLink(scrollY);
        
        // Parallax en hero
        handleHeroParallax(scrollY);
        
        ticking = false;
    }
    
    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(handleScroll);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', onScroll, { passive: true });

    // ========================================
    // Actualizar active link en navegación
    // ========================================
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNavLink(scrollY) {
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }
    
    // ========================================
    // Parallax en hero (solo si no hay reduced-motion)
    // ========================================
    const heroImage = document.querySelector('.hero-placeholder');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    function handleHeroParallax(scrollY) {
        if (prefersReducedMotion || !heroImage) return;
        
        const heroSection = document.querySelector('.hero');
        if (heroSection && scrollY < heroSection.offsetHeight) {
            heroImage.style.transform = `translateY(${scrollY * 0.3}px)`;
        }
    }

    // ========================================
    // Formulario de contacto mejorado
    // ========================================
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;

            // Mostrar estado de envío
            btn.textContent = currentLang === 'es' ? '⏳ Enviando...' : '⏳ Bidaltzen...';
            btn.disabled = true;

            const formData = new FormData(contactForm);

            try {
                const response = await fetch('https://formspree.io/f/xnjoaror', {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    showFormMessage(
                        currentLang === 'es'
                            ? '✅ Mensaje enviado correctamente. ¡Gracias!'
                            : '✅ Mezua bidali da. Eskerrik asko!',
                        'success'
                    );
                    contactForm.reset();
                } else {
                    showFormMessage(
                        currentLang === 'es'
                            ? '❌ Ha ocurrido un error. Por favor inténtalo de nuevo.'
                            : '❌ Errorea gertatu da. Mesedez saiatu berriro.',
                        'error'
                    );
                }
            } catch (error) {
                showFormMessage(
                    currentLang === 'es'
                        ? '❌ Error de conexión. Por favor inténtalo de nuevo.'
                        : '❌ Konexio errorea. Mesedez saiatu berriro.',
                    'error'
                );
            } finally {
                btn.textContent = originalText;
                btn.disabled = false;
            }
        });
    }
    
    // ========================================
    // Mostrar mensaje en formulario
    // ========================================
    function showFormMessage(message, type) {
        // El contenedor tiene aria-live, así que los lectores de pantalla
        // anuncian el mensaje al insertarlo
        const status = contactForm.querySelector('.form-status');
        const existingMessage = contactForm.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Crear mensaje
        const messageEl = document.createElement('div');
        messageEl.className = `form-message ${type}`;
        messageEl.textContent = message;
        
        // Estilos
        Object.assign(messageEl.style, {
            padding: '12px 18px',
            borderRadius: '10px',
            marginBottom: '20px',
            fontWeight: '500',
            backgroundColor: type === 'success' ? '#d4edda' : '#f8d7da',
            color: type === 'success' ? '#155724' : '#721c24',
            border: `1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'}`
        });
        
        // Insertar en la región aria-live (o al principio del formulario como respaldo)
        if (status) {
            status.appendChild(messageEl);
        } else {
            contactForm.insertBefore(messageEl, contactForm.firstChild);
        }
        
        // Eliminar después de 5 segundos
        setTimeout(() => {
            messageEl.style.opacity = '0';
            messageEl.style.transition = 'opacity 0.3s ease';
            setTimeout(() => messageEl.remove(), 300);
        }, 5000);
    }
    
    // ========================================
    // Smooth scroll para enlaces internos
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Solo si es un enlace interno válido
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    const headerHeight = header.offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ========================================
    // Animación al hacer scroll (Intersection Observer)
    // ========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Seleccionar elementos para animar
    const animatedElements = document.querySelectorAll(
        '.award-card, .product-card, .feature, .contact-item, .info-item'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

});

// ========================================
// Botón de volver arriba
// ========================================
function createScrollTopButton() {
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-top';
    scrollTopBtn.setAttribute('aria-label', 'Volver arriba');

    document.body.appendChild(scrollTopBtn);

    // Click para volver arriba
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Crear botón cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', createScrollTopButton);

// ========================================
// Resaltar día actual en el horario
// ========================================
function highlightToday() {
    const days = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
    const today = days[new Date().getDay()];
    document.querySelectorAll('.hours-row').forEach(row => {
        const dayEl = row.querySelector('.hours-day');
        if (dayEl && dayEl.textContent.trim() === today) {
            row.style.background = 'rgba(139,26,26,0.08)';
            row.style.borderRadius = '6px';
            row.style.fontWeight = '700';
            dayEl.style.color = 'var(--color-primary)';
        }
    });
}
document.addEventListener('DOMContentLoaded', highlightToday);
