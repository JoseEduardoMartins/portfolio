const es = {
    translations: {
        translateOptions: {
            label: "Idioma",
            portuguese: "Portugués",
            english: "Inglés",
            spanish: "Español",
        },
        nav: {
            home: "Inicio",
            journey: "Trayectoria",
            work: "Trabajos",
            contact: "Contacto",
        },
        seo: {
            home: {
                title: "Eduardo Martins — Software Engineer",
                description:
                    "Software Engineer & Frontend Specialist. JavaScript, TypeScript, React, Node.js, microfrontends y design systems.",
            },
            journey: {
                title: "Trayectoria — Eduardo Martins",
                description:
                    "Mi experiencia, formación y las tecnologías que domino como ingeniero de software.",
            },
            work: {
                title: "Trabajos — Eduardo Martins",
                description:
                    "Productos que construí de punta a punta, bibliotecas y herramientas open source y proyectos para clientes.",
            },
            contact: {
                title: "Contacto — Eduardo Martins",
                description:
                    "Hablemos de tu proyecto. Estoy abierto a nuevas oportunidades.",
            },
        },
        pages: {
            journey: {
                eyebrow: "Trayectoria",
                title: "Experiencia y formación",
                intro: "Dónde he trabajado, las tecnologías que domino y cómo llegué hasta aquí.",
            },
            work: {
                eyebrow: "Trabajos",
                title: "Productos y proyectos",
                intro: "Productos que construí de punta a punta, bibliotecas y herramientas open source y proyectos a medida para clientes.",
                jumpTo: "Ir a la sección",
                githubChip: "En GitHub",
                sections: {
                    product: {
                        eyebrow: "Productos",
                        title: "Productos que construí de punta a punta",
                        intro: "SaaS y sistemas completos — de la base de datos a la interfaz — pensados, diseñados y entregados por mí.",
                    },
                    openSource: {
                        eyebrow: "Open source",
                        title: "Bibliotecas y herramientas",
                        intro: "Código abierto para que otros lo usen: una biblioteca publicada en npm y una extensión para el escritorio Linux.",
                    },
                    client: {
                        eyebrow: "Clientes",
                        title: "Proyectos para clientes",
                        intro: "Trabajos a medida, hechos para la marca y las necesidades de quien me contrató.",
                    },
                },
            },
        },
        works: {
            type: "Producto propio",
            typeClient: "Proyecto de cliente",
            typeOpenSource: "Open source",
            viewCase: "Ver caso de estudio",
            labels: {
                back: "Trabajos",
                aboutTitle: "Sobre el proyecto",
                roleLabel: "Mi rol",
                stackLabel: "Stack",
                modulesTitle: "Módulos del sistema",
                builtTitle: "Lo que construí",
                visitSite: "Ver en vivo",
                viewNpm: "Ver en npm",
                featuresTitle: "Funciones principales",
                repoSource: "Código en GitHub",
                repoBackend: "Código de la API",
                repoFrontend: "Código del frontend",
            },
            infinider: {
                tagline:
                    "Plataforma completa de gestión para restaurantes — del menú digital al panel operativo en tiempo real.",
                aboutTitle: "Sobre el proyecto",
                summary:
                    "Infinider es un producto full-stack que creé para digitalizar la operación de restaurantes: un portal de pedidos para el cliente, un panel de gestión para operadores y dueños, y un backend multi-tenant con actualizaciones en tiempo real.",
                role: "Full-stack — arquitectura, frontend, backend y design system",
                roleLabel: "Mi rol",
                stackLabel: "Stack",
                back: "Trabajos",
                components: {
                    title: "Arquitectura del sistema",
                    liveLabel: "Ver en vivo",
                    npmLabel: "Ver en npm",
                    backend: {
                        name: "Backend",
                        desc: "API en NestJS con WebSocket para eventos en tiempo real, RBAC y multi-tenancy — cada restaurante con datos aislados. Persistencia con TypeORM y MySQL.",
                    },
                    manager: {
                        name: "Panel de gestión",
                        desc: "Frontend en React para operadores y dueños: pedidos en vivo, mapa de mesas, catálogo de productos, informes y auditoría.",
                    },
                    landing: {
                        name: "Landing page",
                        desc: "Sitio institucional de captación que presenta el producto y convierte restaurantes interesados.",
                    },
                    webOrder: {
                        name: "Menú online",
                        desc: "Portal de pedidos para el cliente final: menú digital, comanda y checkout directo desde la mesa o el mostrador.",
                    },
                    designSystem: {
                        name: "Design System",
                        desc: "Biblioteca de componentes publicada en npm como @fast-food/design-system: React + TypeScript + Vite, estructurada en Atomic Design, con Tailwind, tokens de color/espaciado/tipografía y documentación en Storybook — consumida por todos los frontends.",
                    },
                },
            },
            chavetta: {
                tagline:
                    "SaaS de gestión inmobiliaria que lleva un inmueble del anuncio al traspaso del alquiler en un solo sistema — escaparate, CRM, contratos y caja.",
                summary:
                    "Chavetta es un producto full-stack para corredores e inmobiliarias: el mismo registro del inmueble alimenta el escaparate público, el embudo de leads, la agenda de visitas, el contrato de alquiler y la caja. Sin copiar datos de una herramienta a otra — del primer anuncio al traspaso del alquiler, todo en un solo lugar.",
                role: "Full-stack — producto, arquitectura, frontend y API",
                components: {
                    listings: {
                        name: "Inmuebles & escaparate",
                        desc: "Registro de inmuebles con fotos, búsqueda con 13 filtros y un escaparate propio con la marca de la inmobiliaria, que publica en los portales ZAP, VivaReal y OLX y capta leads directo en el CRM.",
                        tags: ["Escaparate", "13 filtros", "Carga de fotos"],
                    },
                    crm: {
                        name: "CRM & embudo",
                        desc: "Embudo de ventas en kanban con 7 etapas: cada visitante del escaparate se convierte en lead automáticamente y avanza arrastrando la tarjeta.",
                        tags: ["Kanban", "7 etapas", "Leads automáticos"],
                    },
                    agenda: {
                        name: "Clientes & agenda",
                        desc: "Match entre las preferencias del cliente y los inmuebles disponibles, propietarios con datos bancarios y PIX, y agenda de visitas con confirmación automática por WhatsApp.",
                        tags: ["Match de inmuebles", "Agenda", "WhatsApp"],
                    },
                    finance: {
                        name: "Finanzas & caja",
                        desc: "Flujo de caja con ingresos y gastos; alquiler, traspaso, comisión y multa entran en la caja solos, con panel de inventario, embudo y saldo del mes.",
                        tags: ["Flujo de caja", "Comisiones", "Panel"],
                    },
                    rent: {
                        name: "Alquileres & cobranza",
                        desc: "Contratos de alquiler con cuotas automáticas, boleto y PIX con conciliación automática, morosidad con multa e intereses proporcionales y traspaso al propietario en lote.",
                        tags: ["Boleto & PIX", "Conciliación automática", "Traspaso"],
                    },
                    marketing: {
                        name: "Marketing con IA",
                        desc: "Feed en el estándar VRSync para los portales y textos para Instagram, Facebook y TikTok generados con IA en el tono de cada red.",
                        tags: ["VRSync", "ZAP · VivaReal · OLX", "IA generativa"],
                    },
                },
            },
            teamManager: {
                tagline:
                    "Kit de gestión de equipos para pequeñas y medianas empresas: lo que se decide en la reunión se convierte en resultado, sin planillas dispersas.",
                summary:
                    "El Kit de Gestión de Equipos reúne el ciclo completo de gestión en un solo sistema — del diagnóstico del área a los indicadores. Son 5 módulos y 15 herramientas para organizar responsabilidades, conducir reuniones con agenda, dar seguimiento a los compromisos, desarrollar a las personas y acompañar metas, con 5 perfiles de acceso e informes en PDF.",
                role: "Full-stack — producto, arquitectura, frontend y backend",
                components: {
                    organization: {
                        name: "Organización & procesos",
                        desc: "Diagnóstico del área, matriz de actividades, mapa de responsabilidades con niveles de decisión (ejecuta, recomienda, decide, aprueba) y procedimientos operativos.",
                        tags: ["Matriz de actividades", "Responsabilidades", "POPs"],
                    },
                    routine: {
                        name: "Rutina & reuniones",
                        desc: "Reuniones con agenda, decisiones y próximos pasos; acuerdos y compromisos ligados a la reunión de origen, cada uno con responsable y plazo.",
                        tags: ["Agenda", "Decisiones", "Compromisos"],
                    },
                    people: {
                        name: "Personas & desarrollo",
                        desc: "Seguimientos, feedbacks, PDIs y mediación de conflictos — registros confidenciales con reglas de acceso propias: un gestor no ve lo que registró otro.",
                        tags: ["Feedback", "PDI", "Privacidad por rol"],
                    },
                    performance: {
                        name: "Desempeño & mejora",
                        desc: "Registro de incidencias, planes de acción con responsable y plazo, y un panel de indicadores con meta, unidad y gráfico de evolución.",
                        tags: ["Planes de acción", "Indicadores", "Metas"],
                    },
                    tracking: {
                        name: "Seguimiento continuo",
                        desc: "Calendario de seguimiento y agenda integrada que reúnen, por fecha, eventos, reuniones, compromisos, acciones y actividades del período.",
                        tags: ["Agenda integrada", "Calendario", "Informes PDF"],
                    },
                },
            },
            kesia: {
                tagline:
                    "Sitio-portafolio para una diseñadora gráfica — presenta identidad visual, logos y contenido para redes, del concepto a la pieza final.",
                summary:
                    "Desarrollé el portafolio de Kesia Silva, diseñadora gráfica de Florianópolis: un sitio de página única que organiza seis proyectos de identidad visual, su trayectoria y sus servicios en una navegación fluida. Interfaz a medida para su marca, con tipografía editorial y diseño responsivo del escritorio al móvil.",
                role: "Frontend — interfaz, desarrollo y despliegue",
                components: {
                    hero: {
                        name: "Apertura & navegación",
                        desc: "Hero con tipografía editorial, índice navegable de las secciones y desplazamiento suave entre ellas, con CTA directo al contacto.",
                        tags: ["Tipografía editorial", "Índice", "Scroll suave"],
                    },
                    projects: {
                        name: "Galería de proyectos",
                        desc: "Seis proyectos de identidad visual y contenido para redes, cada uno con descripción y grilla de piezas — logo, empaque, tarjeta y social.",
                        tags: ["6 proyectos", "Grilla de piezas"],
                    },
                    journey: {
                        name: "Trayectoria & servicios",
                        desc: "Experiencia, formación y los ocho servicios de la diseñadora, organizados en secciones escaneables.",
                        tags: ["Experiencia", "8 servicios"],
                    },
                    contact: {
                        name: "Contacto & responsivo",
                        desc: "Sección de contacto con e-mail y LinkedIn y diseño totalmente responsivo, del escritorio al móvil.",
                        tags: ["Responsivo", "Contacto"],
                    },

                },
            },
            miniLink: {
                tagline:
                    "SaaS de acortamiento de URLs: enlaces cortos con dirección personalizada, código QR y analítica de cada clic — sin guardar la IP de quien hizo clic.",
                summary:
                    "mini-link es un acortador de URLs que construí de punta a punta: una API en NestJS que genera los enlaces, responde la redirección en la raíz del dominio y registra cada clic, y un panel en React para crear, gestionar y analizar los enlaces. Va más allá del enlace corto, con código QR personalizable, estadísticas por día, país, dispositivo y origen, planes con cuota mensual, API pública con claves de acceso y un panel de administración con moderación de denuncias — todo pensado para la privacidad (LGPD).",
                role: "Full-stack — producto, arquitectura, API, frontend y deploy",
                repos: {
                    backend: "Código de la API",
                    frontend: "Código del panel",
                },
                components: {
                    shortener: {
                        name: "Acortamiento & código QR",
                        desc: "Código generado o dirección personalizada con verificación de disponibilidad mientras se escribe, fecha de expiración y destino editable. Cada enlace tiene un código QR con vista previa, colores y tamaño ajustables y descarga en PNG o SVG.",
                        tags: ["Dirección personalizada", "Expiración", "QR en PNG/SVG"],
                    },
                    redirect: {
                        name: "Redirección rastreada",
                        desc: "El enlace corto responde en la raíz del dominio con un 302 sin caché, para que cada acceso se cuente y el cambio de destino se aplique al instante. Las vistas previas (HEAD) no cuentan como clic, los bots se identifican y los enlaces inexistentes, expirados o bloqueados llevan a páginas propias.",
                        tags: ["302 sin caché", "Detección de bots", "Rate limit"],
                    },
                    analytics: {
                        name: "Analítica con privacidad",
                        desc: "Gráfico de clics por día en la zona horaria de quien consulta, cifras del período y rankings de país, dispositivo, navegador, sistema y origen. Los visitantes únicos se cuentan con un hash de la IP con sal diaria — la IP nunca se guarda y del origen solo queda el dominio.",
                        tags: ["Clics por día", "GeoIP", "LGPD"],
                    },
                    saas: {
                        name: "Planes & API pública",
                        desc: "Planes Gratis, Pro y Business con cuota mensual de enlaces, funciones según el plan e historial de analítica de 30 a 365 días. Claves de API cuyo secreto se muestra una sola vez y una API v1 de enlaces y estadísticas con límite de peticiones por clave.",
                        tags: ["3 planes", "Claves de API", "API v1"],
                    },
                    admin: {
                        name: "Administración & moderación",
                        desc: "Panel con indicadores de la plataforma, gestión de usuarios y planes, bloqueo de enlaces y cola de denuncias — cualquiera puede denunciar un enlace abusivo desde una página pública.",
                        tags: ["Indicadores", "Denuncias", "Bloqueo de enlaces"],
                    },
                },
            },
            reactStepFlow: {
                tagline:
                    "Biblioteca React headless y tipada para tours guiados y onboarding — publicada en npm, con un core sin React y accesibilidad nativa.",
                summary:
                    "react-step-flow es una biblioteca open source que publiqué en npm para crear tours guiados, walkthroughs y onboarding en apps React — en la línea de React Joyride y Shepherd.js, pero headless: toda la lógica vive en un core puro, sin React, y la interfaz es 100% reemplazable. La API pública está totalmente tipada, la suite de tests corre en Vitest, los escenarios están documentados en Storybook y cada versión sale automáticamente con semantic-release.",
                role: "Autor y mantenedor — API, arquitectura, tests y publicación",
                components: {
                    headless: {
                        name: "Core headless y tipado",
                        desc: "El motor — store, navegación, registro de elementos y eventos tipados — no depende de React ni toca el DOM. React se suscribe con useSyncExternalStore y selectores acotados, así que iniciar un tour no vuelve a renderizar toda la app.",
                        tags: ["Headless", "useSyncExternalStore", "TypeScript"],
                    },
                    slots: {
                        name: "Slots y temas",
                        desc: "Tooltip, overlay y spotlight son slots: cualquiera se reemplaza por un componente propio sin tocar la lógica. El tooltip por defecto lee CSS custom properties, así que un tema oscuro no requiere código, y el posicionamiento usa Floating UI.",
                        tags: ["Slots", "CSS variables", "Floating UI"],
                    },
                    flows: {
                        name: "Flujos dinámicos y multipágina",
                        desc: "Los pasos se pueden agregar, quitar o editar con el tour en marcha. Un mismo flujo recorre varias rutas con metadata tipado, sin acoplar la biblioteca a un router, y eventos y callbacks avisan cada cambio de paso.",
                        tags: ["Flujos dinámicos", "Multirruta", "Eventos"],
                    },
                    persistence: {
                        name: "Persistencia",
                        desc: "Un tour completado no vuelve a aparecer; basta subir la versión del flujo para mostrarlo tras un cambio. El almacenamiento es un adapter enchufable — localStorage por defecto o tu propio servidor.",
                        tags: ["localStorage", "Versión por flujo", "Adapter"],
                    },
                    a11y: {
                        name: "Accesibilidad",
                        desc: "Foco atrapado en el tooltip, Esc para cerrar y foco devuelto al terminar. El tooltip es un dialog con ids únicos por instancia — seguro con micro-frontends — y una región aria-live anuncia “Paso X de N”, con texto localizable.",
                        tags: ["Focus trap", "ARIA", "Lectores de pantalla"],
                    },
                },
            },
            clipHistory: {
                tagline:
                    "Extensión de GNOME Shell que lleva el historial del portapapeles del Win+V a Ubuntu en Wayland: Super+V, eliges y pegas.",
                summary:
                    "Ubuntu con Wayland no tiene un equivalente al Win+V de Windows. ubuntu-clip-history lo resuelve como una extensión de GNOME Shell: Super+V abre, junto al cursor de texto, un popup con todo lo copiado — textos e imágenes — y el elemento elegido se pega automáticamente. El historial viene del daemon de GPaste por D-Bus, sin robar el foco del teclado, y el pegado ocurre dentro del propio Shell, sin herramientas externas.",
                role: "Autor — arquitectura, desarrollo, tests y CI",
                components: {
                    integration: {
                        name: "Historial sin robar el foco",
                        desc: "En Wayland, leer el portapapeles desde fuera del compositor obliga a tomar el foco del teclado — la app en uso parpadea y los menús abiertos se cierran. La extensión solo escucha la señal D-Bus de GPaste y lee sus elementos, sin tocar nunca el foco.",
                        tags: ["Wayland", "D-Bus", "GPaste"],
                    },
                    paste: {
                        name: "Pegado automático",
                        desc: "Al elegir un elemento, se vuelve a copiar y se inyecta Ctrl+V con un teclado virtual de Clutter en la ventana que tenía el foco. En terminales, la extensión reconoce la ventana y usa Ctrl+Shift+V.",
                        tags: ["Clutter", "Teclado virtual", "Terminales"],
                    },
                    picker: {
                        name: "Popup en el cursor",
                        desc: "El popup se abre en el cursor de texto, con búsqueda al escribir, navegación por teclado, miniaturas de imágenes, elementos fijados que nunca caducan y borrado individual o total con confirmación. Sigue el tema claro u oscuro del sistema.",
                        tags: ["Búsqueda", "Fijados", "Tema claro/oscuro"],
                    },
                    privacy: {
                        name: "Contraseñas protegidas",
                        desc: "Los elementos que GPaste marca como contraseña aparecen enmascarados: el valor nunca se muestra ni entra en la búsqueda — solo se vuelve a copiar al elegirlo.",
                        tags: ["Enmascarado", "Privacidad"],
                    },
                    quality: {
                        name: "Tests, traducciones y CI",
                        desc: "La lógica pura vive en módulos probados con gjs, incluida la capa D-Bus, que es inyectable. La interfaz se traduce con gettext y el CI falla si alguna cadena queda sin traducir. El atajo se puede cambiar en las preferencias.",
                        tags: ["Tests con gjs", "gettext", "GitHub Actions"],
                    },
                },
            },
            dailyHealthyGoals: {
                tagline:
                    "App de salud que arma las metas del día — alimentación y ejercicio — según cómo te sientes.",
                summary:
                    "Daily Healthy Goals parte de un check-in simple — ¿cómo te sientes hoy? — y genera las metas del día: comidas organizadas por momento y adecuadas a la edad, y ejercicios con series, repeticiones y descanso. Lo que cada persona puede ver depende de su plan de suscripción, pagado con Stripe, y quien solo quiere probar puede usarla como visitante, sin registrarse. Construí la API en NestJS y la app en React, con panel de administración e interfaz en tres idiomas.",
                role: "Full-stack — producto, API, frontend y pagos",
                components: {
                    checkin: {
                        name: "Check-in diario",
                        desc: "La persona elige cómo está ese día — con dolor, hinchada, normal… — y la API genera el plan correspondiente. Hay un check-in por día; rehacerlo borra en cascada las metas anteriores.",
                        tags: ["Estado del día", "Plan generado", "1 por día"],
                    },
                    goals: {
                        name: "Metas de alimentación y ejercicio",
                        desc: "Comidas por momento del día, filtradas por rango de edad, con recetas e ingredientes, y ejercicios con prescripción de series, repeticiones y descanso. Cada meta se marca como cumplida a lo largo del día.",
                        tags: ["Comidas", "Prescripción", "Progreso"],
                    },
                    plans: {
                        name: "Planes y pagos",
                        desc: "Tipos de usuario y planes bronce, plata y oro definen qué alimentos y ejercicios están disponibles. El pago pasa por Stripe Checkout y un webhook activa el plan en cuanto se confirma.",
                        tags: ["Stripe Checkout", "Webhook", "Bronce · Plata · Oro"],
                    },
                    guest: {
                        name: "Modo visitante y biblioteca",
                        desc: "Los visitantes obtienen un plan temporal sin nada guardado en la base de datos — sus metas quedan en el navegador. La biblioteca reúne alimentos y ejercicios con filtros.",
                        tags: ["Sin registro", "Biblioteca", "Filtros"],
                    },
                    admin: {
                        name: "Administración e idiomas",
                        desc: "Panel con métricas y CRUD de usuarios (con soft delete), alimentos, ejercicios y planes. La interfaz está en portugués, inglés y español, con componentes organizados en Atomic Design.",
                        tags: ["Métricas", "CRUD", "pt · en · es"],
                    },
                },
            },
            packFlow: {
                tagline:
                    "ERP/CRM para distribuidoras de envases: pedidos en la calle, ruta de visitas, stock, fiado y compras en un solo sistema.",
                summary:
                    "PackFlow organiza la operación de distribuidoras y reventas de envases plásticos. El vendedor carga los pedidos desde el celular siguiendo la ruta de visitas del día; la entrega descuenta el stock; el fiado queda registrado por cliente; y las compras de reposición parten de sugerencias calculadas a partir del stock. La API en NestJS tiene dos perfiles de acceso — administrador y operador — y el frontend en React es mobile-first.",
                role: "Full-stack — producto, API y frontend",
                components: {
                    sales: {
                        name: "Pedidos y ruta del día",
                        desc: "Los clientes con día fijo de visita forman la ruta del día. Los pedidos se cargan desde el celular, pasan por estados hasta la entrega, y la entrega descuenta el stock.",
                        tags: ["Mobile-first", "Ruta de visitas", "Estado del pedido"],
                    },
                    stock: {
                        name: "Stock y kardex",
                        desc: "Productos con unidad de medida, costo, precio de venta y stock mínimo y máximo. Cada entrada y salida queda como movimiento en el kardex, con ajuste por conteo físico, siempre dentro de una transacción.",
                        tags: ["Kardex", "Mínimo/máximo", "Transaccional"],
                    },
                    credit: {
                        name: "Fiado",
                        desc: "Ventas fiadas por cliente, con límite de crédito y cancelación rápida; el total pendiente aparece en el panel.",
                        tags: ["Límite de fiado", "Cancelación"],
                    },
                    purchasing: {
                        name: "Compras y proveedores",
                        desc: "Proveedores vinculados a los productos que venden. La orden de compra nace de la sugerencia — lo que está por debajo del mínimo, completado hasta el máximo — y pasa por control en la recepción y validación financiera.",
                        tags: ["Sugerencia de compra", "Control de recepción", "Cuentas por pagar"],
                    },
                    access: {
                        name: "Panel y perfiles de acceso",
                        desc: "La home resume el día: ruta, stock bajo, fiado y cuentas por pagar. El administrador tiene acceso total y el operador queda limitado a la operación, con RBAC en guards globales y sesión con refresh token.",
                        tags: ["RBAC", "JWT + refresh", "Resumen del día"],
                    },
                },
            },
        },
        header: {
            about: "Sobre mí",
            experiences: "Experiencia",
            skills: "Habilidades",
            repositories: "Proyectos",
            contact: "Contacto",
        },
        home: {
            introduction: {
                hi: "Hola, soy",
                available: "Disponible para nuevas oportunidades",
                developer: "Software Engineer · Frontend Specialist",
                description:
                    "Especialista en JavaScript y TypeScript, construyendo aplicaciones web escalables, microfrontends y design systems — del backend al frontend, con foco en rendimiento y experiencia de usuario.",
                resume: "Descargar CV",
                viewWork: "Ver proyectos",
            },
            about: {
                title: "Un poco sobre mí",
                quickFacts: "Resumen rápido",
                description1:
                    "Soy un desarrollador apasionado por la tecnología, con más de 5 años de experiencia construyendo soluciones modernas, escalables y de alto rendimiento. Mi especialidad es el ecosistema JavaScript y TypeScript, del backend al frontend, siempre con foco en calidad, mantenibilidad y experiencia de usuario.",
                description2:
                    "Actualmente trabajo como Desarrollador Front-end en Viasoft, con arquitecturas microfrontend y monolíticas usando Single-SPA, Webpack (Module Federation) y Vite. Participo en el system design, definición de estándares de código, versionado y releases, además de la construcción de design systems completos con React, Storybook y pruebas.",
                description3:
                    "En el backend, tengo experiencia con BFFs y microservicios en Node.js, Express y NestJS. Mi trabajo abarca toda la cadena de entrega — desde el modelado de bases de datos hasta pipelines de CI/CD, pruebas y despliegue en entornos Linux con Docker y Nginx.",
                stats: {
                    years: "Años de experiencia",
                    projects: "Proyectos entregados",
                    companies: "Empresas",
                },
                facts: [
                    "Florianópolis, Santa Catarina, Brasil",
                    "Actualmente en Viasoft (100% remoto)",
                    "Especialista en JavaScript & TypeScript",
                    "Enfocado en microfrontends y design systems",
                    "Idiomas: Portugués, Inglés y Español",
                ],
            },
            experience: {
                title: "Mi trayectoria",
                present: "Actual",
                present_short: "Actual",
                locationType: {
                    remote: "Remoto",
                    hybrid: "Híbrido",
                    onsite: "Presencial",
                },
                duration: {
                    year: "año",
                    years: "años",
                    month: "mes",
                    months: "meses",
                },
                items: {
                    viasoft:
                        "Desarrollo y mantenimiento de soluciones micro frontend modulares con Single-SPA, Webpack (Module Federation) y Vite. Trabajo en system design, configuración de import maps, versionado y releases, contribuyo al design system (Atomic Design, Storybook) y a pipelines de CI/CD con pruebas unitarias, de integración y E2E.",
                    audacesMid:
                        "Arquitectura frontend monolítica, backend en microservicios y BFF, con integraciones a sistemas internos y externos (SAP, Superlógica, Bitrix). Gestioné servicios AWS (S3, EC2, Lambda), entornos Linux con Docker, PM2 y Nginx, modelado de bases relacionales y pipelines de CI/CD.",
                    audacesJunior:
                        "Desarrollo full stack de sistemas internos con Node.js y React, creación de integraciones entre plataformas, modelado de bases relacionales y configuración de entornos Linux con Docker y PM2. Participación activa en code reviews, pruebas y corrección de bugs.",
                    feeltech:
                        "Plataforma de reclutamiento ágil de punta a punta: definición de arquitectura de frontend y backend, componentes React reutilizables y design system con Styled Components, APIs REST en Node.js/TypeScript, integración con AWS y pipelines de CI/CD con pruebas automatizadas.",
                },
            },
            skils: {
                title: "Habilidades",
                heading: "Tecnologías que utilizo",
                groups: {
                    frontend: "Frontend",
                    backend: "Backend",
                    devops: "DevOps & Cloud",
                    databases: "Bases de datos",
                    testing: "Pruebas & Calidad",
                },
            },
            education: {
                title: "Formación",
                heading: "Educación",
                items: {
                    estacio: "Análisis y Desarrollo de Sistemas",
                    ifsc: "Técnico en Desarrollo de Sistemas",
                },
            },
            repositorie: {
                title: "Proyectos",
                heading: "Algunos de mis proyectos",
                stars: "estrellas",
                watching: "mirando",
                forks: "forks",
                showMore: "Ver más",
                showLess: "Ver menos",
                viewGithub: "Ver en GitHub",
                noDescription: "Sin descripción.",
                error: "No pude cargar los repositorios ahora mismo.",
                retry: "Reintentar",
            },
            contact: {
                eyebrow: "Hablemos",
                title: "¿Construimos algo juntos?",
                description:
                    "Estoy abierto a nuevos proyectos y oportunidades. Si quieres conversar o trabajar conmigo, solo escríbeme.",
                letsGo: "Escribir por WhatsApp",
                whatsappMessage:
                    "Hola Eduardo, ¿podemos hablar sobre un proyecto?",
            },
        },
        footer: {
            copyright: "© 2026 Eduardo Martins. Todos los derechos reservados.",
            built: "Hecho con React y mucho café.",
        },
    },
};

export default es;
