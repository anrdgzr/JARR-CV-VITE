export const CV_CONTENT = {
    en: {
        "aboutMe": {
            title: "About Me",
            subtitle: "Full Stack Software Engineer",
            overview: "Hi, I'm José Andrés Rodríguez Ruiz. I am a Full Stack Software Engineer focused on scalable architectures, complex API integrations, and immersive web experiences. I leverage Advanced AI, Spring Boot, React, and modern cloud infrastructure to solve complex business challenges.",
            projects: [
                {
                    name: "Play Digitization App | CIBRUC, A.C.",
                    role: "Developed a full-stack platform to digitize physical football plays. Architected the backend to map complex sports data into a structured database and integrated external APIs."
                }
            ],
            stack: ["JavaScript", "Java", "Python", "C++", "React Three Fiber", "SQL"],
            languages: ["Spanish (Native)", "English (Advanced)", "French (Intermediate)"],
            education: [
                "B.S. Computer Technologies Engineering (Tec de Monterrey) | 2021 - 2025", 
                "Concentration in Advanced AI for Data Science (Tec de Monterrey) | 2025 - 2026",
                "Leadership Diploma (Tec de Monterrey) | 2023 - 2024"
            ]
        },
        "database": {
            title: "Data Architecture & Pipelines",
            subtitle: "Database Optimization & Search Engines",
            overview: "Specialized in high-performance search infrastructures and data processing pipelines. Experienced in leading search engine implementations and building dynamic data routing services.",
            projects: [
                {
                    name: "Search Engine Leadership | Truper",
                    role: "Led the team implementing Meilisearch as the primary search engine for all company websites. Defined KPIs and developed monitoring systems to identify the optimal technical configuration for high-speed, precise results."
                },
                {
                    name: "Async KPIs Service | Truper",
                    role: "Engineered a Spring Boot application with dynamic routing to MSSQL databases. Implemented asynchronous calls and 1:00 AM cron jobs to process massive datasets, eliminating peak-hour latency."
                },
                {
                    name: "Data Extraction Parser | Truper",
                    role: "Built a custom Java parser to extract metadata from specific PDF coordinates, utilizing GraphQL for dynamic synchronization and filtering in a corporate SharePoint dashboard."
                }
            ],
            stack: ["MSSQL", "MariaDB", "Meilisearch", "Java", "GraphQL", "Cron Jobs"]
        },
        "infrastructure": {
            title: "DevOps & Infrastructure",
            subtitle: "CI/CD, Cloud Deployment & Automation",
            overview: "Architected and managed end-to-end cloud deployments, containerized environments, and automated CI/CD pipelines to ensure secure, zero-downtime releases.",
            projects: [
                {
                    name: "Enterprise Infrastructure & CI/CD | Truper",
                    role: "Designed and configured QA and Production server architectures from scratch using Docker. Implemented automated flows with GitLab Runner and managed artifacts in Nexus for secure deployments."
                },
                {
                    name: "Coupa API Automation | Truper",
                    role: "Automated corporate financial reporting by integrating the Coupa API with Java. Reduced a manual 7-8 hour workload down to a 10-minute script, achieving a 98% process optimization."
                }
            ],
            stack: ["Docker", "GitLab CI/CD", "Nexus", "AWS", "Nginx", "Grafana"]
        },
        "frontend": {
            title: "Frontend Architecture", 
            subtitle: "Interactive UIs & Portfolios",
            overview: "Focused on building highly performant, accessible, and interactive user interfaces using React, WebGL, and modern frontend tooling.",
            projects: [
                {
                    name: "Administrable Web Portfolio | ARASA",
                    role: "Developed and deployed a complete website for an architecture firm, building a fully administrable CMS system giving the client total control over their portfolio."
                },
                {
                    name: "Interactive 3D Resume",
                    role: "Built a WebGL-powered 3D city using React Three Fiber, featuring custom collision physics, terminal simulators, and dynamic component rendering."
                }
            ],
            stack: ["React.js", "Three.js", "WebGL", "GSAP", "UI/UX Design"]
        },
        "backend": {
            title: "Backend Systems", 
            subtitle: "Spring Boot & Industrial IoT",
            overview: "Deeply experienced in building secure, role-based backend architectures, integrating industrial IoT, and developing decoupled microservices.",
            projects: [
                {
                    name: "Industrial IoT Platform | MGX (Brazil)",
                    role: "Architected an internal web platform connected directly to 3 Siemens S7-1200/1500 PLCs via OPC UA. Enabled real-time hardware monitoring, recipe execution, and custom KPI measurement directly from the browser."
                },
                {
                    name: "Corporate Backend Architecture",
                    role: "Designed robust Spring Boot microservices utilizing tenant security, JWT authentication, and complex API integrations for enterprise scale."
                }
            ],
            stack: ["Java (Spring Boot)", "OPC UA", "JWT", "Tenant Security", "Python"]
        },
        "ccard": {
            title: "Enterprise Platforms",
            subtitle: "E-Commerce & Logistics UIs",
            overview: "Developed complete, secure enterprise platforms handling complex financial math, dynamic quoting, and live e-commerce transactions.",
            projects: [
                {
                    name: "Price Comparative & Logistics Platform | Truper",
                    role: "Designed a full-stack solution (React Vite, Spring Boot, MySQL). Optimized operational times by 150% with an intuitive UI, and built an Incoterms-based logistics quote engine that reduced human error to 5% and accelerated calculations by 170%."
                },
                {
                    name: "E-Commerce Platform | CoolcrownsMX",
                    role: "Engineered a secure clothing e-commerce site with a decoupled architecture. Integrated Stripe for payments, optimized transactional data, and automated delivery logistics and contact forms."
                }
            ],
            stack: ["React Vite", "Spring Boot", "MySQL", "Stripe API", "E-commerce"]
        }
    },
    es: {
        "aboutMe": {
            title: "Sobre mí",
            subtitle: "Full Stack Software Engineer",
            overview: "Hola, soy José Andrés Rodríguez Ruiz. Ingeniero de Software Full-Stack especializado en arquitecturas escalables, integraciones complejas de APIs y experiencias web inmersivas. Aplico Inteligencia Artificial avanzada, Spring Boot, React e infraestructura moderna en la nube para resolver retos de negocio complejos.",
            projects: [
                {
                    name: "App de Digitalización Deportiva | CIBRUC, A.C.",
                    role: "Desarrollé una aplicación full-stack para digitalizar jugadas de fútbol americano. Arquitecté el backend para mapear las jugadas en una base de datos estructurada e implementé la conexión de APIs externas."
                }
            ],
            stack: ["JavaScript", "Java", "Python", "C++", "React Three Fiber", "SQL"],
            languages: ["Español (Nativo)", "Inglés (Avanzado)", "Francés (Intermedio)"],
            education: [
                "Ing. en Tecnologías Computacionales (Tec de Monterrey) | 2021 - 2025", 
                "Concentración en IA Avanzada para Ciencia de Datos (Tec de Monterrey) | 2025 - 2026",
                "Diplomado de Liderazgo (Tec de Monterrey) | 2023 - 2024"
            ]
        },
        "database": {
            title: "Arquitectura de Datos",
            subtitle: "Motores de Búsqueda y Optimización",
            overview: "Especialista en infraestructuras de búsqueda de alto rendimiento y pipelines de procesamiento de datos. Experiencia liderando implementaciones de motores de búsqueda y servicios de enrutamiento dinámico.",
            projects: [
                {
                    name: "Liderazgo en Motor de Búsqueda | Truper",
                    role: "Lideré al equipo en la implementación de Meilisearch como motor principal para todos los sitios de la compañía. Definí KPIs y desarrollé sistemas de monitoreo para identificar la configuración técnica óptima, garantizando precisión y velocidad."
                },
                {
                    name: "Servicio Asíncrono de KPIs | Truper",
                    role: "Desarrollé una aplicación en Spring Boot con enrutamiento dinámico hacia bases de datos MSSQL. Implementé llamadas asíncronas y cron jobs a la 1:00 AM para procesar grandes volúmenes de datos, eliminando latencia en horas pico."
                },
                {
                    name: "Extracción de Datos y SharePoint | Truper",
                    role: "Desarrollé un analizador (parser) en Java para extraer metadatos de coordenadas específicas en PDFs, utilizando GraphQL para la sincronización y filtrado en un dashboard de SharePoint."
                }
            ],
            stack: ["MSSQL", "MariaDB", "Meilisearch", "Java", "GraphQL", "Cron Jobs"]
        },
        "infrastructure": {
            title: "DevOps e Infraestructura",
            subtitle: "CI/CD, Cloud & Automatización",
            overview: "Diseño y administración de despliegues en la nube de extremo a extremo, entornos contenerizados y pipelines CI/CD automatizados para garantizar lanzamientos seguros.",
            projects: [
                {
                    name: "Infraestructura Empresarial y CI/CD | Truper",
                    role: "Diseñé y configuré desde cero servidores para QA y Producción usando Docker. Implementé flujos automatizados con GitLab Runner y gestioné repositorios en Nexus para despliegues consistentes."
                },
                {
                    name: "Automatización API de Coupa | Truper",
                    role: "Automaticé reportes financieros corporativos integrando la API de Coupa con Java. Reduje una carga de trabajo manual en un 98%, pasando de 7-8 horas a un script de 10 minutos."
                }
            ],
            stack: ["Docker", "GitLab CI/CD", "Nexus", "AWS", "Nginx", "Grafana"]
        },
        "frontend": {
            title: "Arquitectura Frontend",
            subtitle: "Interfaces Interactivas y CMS",
            overview: "Enfocado en construir interfaces de usuario de alto rendimiento, accesibles e interactivas utilizando React, WebGL y herramientas frontend modernas.",
            projects: [
                {
                    name: "Portafolio Web Administrable | ARASA",
                    role: "Desarrollé y desplegué el sitio web de la empresa de arquitectura, construyendo un sistema CMS totalmente administrable para que el cliente tuviera control total sobre su contenido."
                },
                {
                    name: "Currículum 3D Interactivo",
                    role: "Construí una ciudad 3D inmersiva usando React Three Fiber, con física de colisiones personalizada, simuladores de terminal y renderizado dinámico de componentes."
                }
            ],
            stack: ["React.js", "Three.js", "WebGL", "GSAP", "UI/UX Design"]
        },
        "backend": {
            title: "Sistemas Backend",
            subtitle: "Spring Boot & IoT Industrial",
            overview: "Amplia experiencia en la construcción de arquitecturas backend seguras, integración de hardware IoT a nivel industrial y desarrollo de microservicios desacoplados.",
            projects: [
                {
                    name: "Plataforma IoT Industrial | MGX (Brasil)",
                    role: "Arquitecté una plataforma web interna conectada a 3 PLCs Siemens S7-1200/1500 mediante OPC UA. Permitió el monitoreo de hardware, ejecución de recetas en tiempo real y medición de KPIs internos."
                },
                {
                    name: "Arquitectura Backend Corporativa",
                    role: "Diseñé robustos microservicios en Spring Boot utilizando seguridad de inquilinos (Tenant Security), autenticación JWT e integraciones de API complejas para escalar a nivel empresarial."
                }
            ],
            stack: ["Java (Spring Boot)", "OPC UA", "JWT", "Tenant Security", "Python"]
        },
        "ccard": {
            title: "Plataformas Empresariales",
            subtitle: "E-Commerce y Sistemas Logísticos",
            overview: "Desarrollo de plataformas empresariales completas que manejan matemáticas financieras complejas, cotizaciones dinámicas y transacciones e-commerce en vivo.",
            projects: [
                {
                    name: "Plataforma Comparativa y Logística | Truper",
                    role: "Diseñé una plataforma full-stack (React Vite, Spring Boot, MySQL) optimizando tiempos operativos en un 150%. Implementé un motor de cotización de transportación basado en Incoterms, reduciendo el error humano al 5% y acelerando el cálculo en un 170%."
                },
                {
                    name: "E-commerce | CoolcrownsMX",
                    role: "Diseñé y desarrollé una plataforma de ropa con arquitectura desacoplada. Integré Stripe para pagos, optimicé los datos transaccionales y automaticé las entregas y formas de contacto."
                }
            ],
            stack: ["React Vite", "Spring Boot", "MySQL", "Stripe API", "E-commerce"]
        }
    }
};