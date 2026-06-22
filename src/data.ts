import { Product, Course, Service } from './types';

export const productsData: Product[] = [
  {
    id: 'p-win11pro',
    name: 'Licencia Digital Windows 11 Professional',
    description: 'Activación permanente para 1 PC. Garantía de por vida, soporte directo de Microsoft.',
    price: 49,
    originalPrice: 120,
    image: 'https://images.unsplash.com/photo-1624561172888-ac93c696e10c?auto=format&fit=crop&q=80&w=400',
    category: 'licencias',
    rating: 4.9,
    featured: true,
    stock: 99,
    details: [
      'Clave de activación genuina de 25 caracteres (OEM/RETAIL)',
      'Soporte multi-idioma (incluye Español)',
      'Actualizaciones automáticas del sistema garantizadas',
      'Apto para instalaciones nuevas o actualizaciones de Windows Home'
    ]
  },
  {
    id: 'p-office21',
    name: 'Licencia Digital Microsoft Office 2021 Pro Plus',
    description: 'Suite completa (Word, Excel, PowerPoint, Outlook, Access). Pago único, sin suscripciones mensuales.',
    price: 59,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=400',
    category: 'licencias',
    rating: 4.8,
    featured: true,
    stock: 85,
    details: [
      'Licencia perpetua vinculable a cuenta Microsoft',
      'Compatible con Windows 10 y Windows 11',
      'Herramientas avanzadas de análisis y trabajo colaborativo',
      'Descarga directa desde setup.office.com'
    ]
  },
  {
    id: 'p-kasp2026',
    name: 'Kaspersky Internet Security - 1 Año / 1 PC',
    description: 'Protección integral de última generación contra virus, malware, ransomware y robo de identidad.',
    price: 19,
    originalPrice: 39,
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=400',
    category: 'licencias',
    rating: 4.7,
    featured: false,
    stock: 120,
    details: [
      'Defensa activa contra exploits web y phishing',
      'Módulo de pago seguro para compras online seguras',
      'Optimización de consumo de recursos en segundo plano',
      'Control parental personalizable incluido'
    ]
  },
  {
    id: 'p-ssd480',
    name: 'SSD Kingston A400 480GB SATA III 2.5"',
    description: 'Ideal para repotenciar laptops y PCs antiguas. Hasta 10 veces más rápido que un disco mecánico estándar.',
    price: 35,
    originalPrice: 49,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=400',
    category: 'almacenamiento',
    rating: 4.9,
    featured: true,
    stock: 45,
    details: [
      'Velocidad de lectura de hasta 500 MB/s',
      'Velocidad de escritura de hasta 450 MB/s',
      'Factor de forma resistente a impactos y vibración',
      'Bajo consumo de energía para prolongar batería en laptops'
    ]
  },
  {
    id: 'p-m2nvme1tb',
    name: 'SSD Netac NV3000 PCIe Gen3 M.2 1TB',
    description: 'Almacenamiento ultra veloz NVMe para computadoras de alto desempeño y creadores de contenido.',
    price: 69,
    originalPrice: 95,
    image: 'https://images.unsplash.com/photo-1591405351990-4726e331f141?auto=format&fit=crop&q=80&w=400',
    category: 'almacenamiento',
    rating: 4.8,
    featured: false,
    stock: 30,
    details: [
      'Velocidades extremas: Lectura de 3100 MB/s y Escritura de 2100 MB/s',
      'Protocolo NVMe 1.4 de baja latencia',
      'Disipador de calor de aleación de aluminio integrado',
      'Garantía de fabricante de 3 años'
    ]
  },
  {
    id: 'p-mouse',
    name: 'Mouse Ergonómico Inalámbrico TechRecargable',
    description: 'Diseño vertical que reduce fatiga en la muñeca. DPI ajustable y batería recargable tipo C.',
    price: 24,
    originalPrice: 39,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=400',
    category: 'accesorios',
    rating: 4.6,
    featured: true,
    stock: 60,
    details: [
      'Diseño ergonómico de 57 grados para postura natural',
      'Sensibilidad ajustable: 800 - 1200 - 1600 DPI',
      'Conexión dual: Receptor de 2.4GHz + Bluetooth 5.0',
      'Hasta 45 días de uso continuo con una sola carga'
    ]
  },
  {
    id: 'p-headset',
    name: 'Audífonos Gamer TechYuls Elite Pro V2',
    description: 'Sonido envolvente 7.1 analógico, micrófono con cancelación de ruido activa y almohadillas memory foam.',
    price: 39,
    originalPrice: 59,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400',
    category: 'accesorios',
    rating: 4.8,
    featured: true,
    stock: 25,
    details: [
      'Altavoces de neodimio de 50mm para bajos intensos',
      'Micrófono retráctil de alta definición',
      'Iluminación RGB dinámica en los laterales',
      'Conexión USB con tarjeta de sonido integrada y control de audio'
    ]
  },
  {
    id: 'p-hubusb',
    name: 'Hub Multipuertos USB-C 6 en 1 de Alta Velocidad',
    description: 'Expande tus conexiones con HDMI 4K, 3 puertos USB 3.0, lector SD y puerto de carga PD de 100W.',
    price: 29,
    originalPrice: 45,
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&q=80&w=400',
    category: 'accesorios',
    rating: 4.7,
    featured: false,
    stock: 50,
    details: [
      'Resolución de salida HDMI de hasta 4K a 30Hz',
      'USB 3.0 de velocidad súper rápida a 5Gbps',
      'Lector de tarjetas SD / MicroSD de alta capacidad',
      'Estructura de aluminio anodizado que disipa de manera excelente'
    ]
  },
  {
    id: 'p-combo-hogar',
    name: 'Combo Productividad Total (Win 11 + Office 21)',
    description: 'Kit definitivo de software original para equipar tu computadora y optimizar tus tareas al mejor precio.',
    price: 89,
    originalPrice: 319,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=400',
    category: 'combos',
    rating: 4.95,
    featured: true,
    stock: 100,
    details: [
      'Incluye 1x Clave de Windows 11 Pro permanente',
      'Incluye 1x Clave de Office 2021 Professional Plus perpetuo',
      'Soporte completo paso a paso para la instalación',
      'Ahorras más del 70% en comparación con licencias individuales'
    ]
  },
  {
    id: 'p-canvapro',
    name: 'Cuenta Canva Pro Personal - 1 Año',
    description: 'Acceso ilimitado a plantillas premium, removido de fondos asistido por IA, redimensión mágica y kit de marca. Vinculado de forma segura a tu propio correo.',
    price: 15,
    originalPrice: 120,
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=400',
    category: 'cuentas',
    rating: 4.9,
    featured: true,
    stock: 120,
    details: [
      'Únete de forma segura con tu propio correo personal sin revelar tu contraseña',
      'Acceso ilimitado a millones de recursos premium (fotos, audio, videos y fuentes)',
      'Herramientas avanzadas de Inteligencia Artificial (Estudio Mágico, Quitafondos y Redimensión)',
      'Garantía total de soporte de 12 meses frente a cualquier inconveniente técnico'
    ]
  },
  {
    id: 'p-netflix4k',
    name: 'Netflix Premium Ultra HD - 1 Mes (Perfil Privado)',
    description: 'Disfruta de películas, series y documentales en resolución 4K HDR. Se entrega perfil exclusivo garantizado con PIN de acceso seguro para un dispositivo.',
    price: 6,
    originalPrice: 12,
    image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8edd86?auto=format&fit=crop&q=80&w=400',
    category: 'cuentas',
    rating: 4.8,
    featured: true,
    stock: 80,
    details: [
      'Máxima resolución de video Ultra HD (4K) y HDR',
      'Perfil individual privado y personalizable con tu propio PIN',
      'Descarga directa en tu smartphone, tableta o laptop de modo offline',
      'Soporte post-venta continuo y renovación mensual sin perder tus listas de favoritos'
    ]
  },
  {
    id: 'p-youtubepremium',
    name: 'YouTube Premium + Music - 4 Meses Oficial',
    description: 'Disfruta de videos sin molestos anuncios comerciales, reproducción en la pantalla de bloqueo o segundo plano y descargas ilimitadas de videos.',
    price: 9,
    originalPrice: 32,
    image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=400',
    category: 'cuentas',
    rating: 4.95,
    featured: false,
    stock: 95,
    details: [
      'Activado sobre tu propio correo personal Gmail (mediante grupo familiar oficial)',
      'Reproducción continua sin anuncios publicitarios en todos tus dispositivos vinculados',
      'YouTube Music Premium incluido para escuchar de forma offline en alta resolución',
      'Activación legal mediante invitaciones premium oficiales sin riesgo de caída'
    ]
  },
  {
    id: 'p-spotify3m',
    name: 'Spotify Premium Familiar - Renovación 3 Meses',
    description: 'La biblioteca musical y de podcasts más grande del mundo libre de publicidad. Escucha tu música preferida en calidad extrema (320kbps) y descarga offline.',
    price: 8,
    originalPrice: 24,
    image: 'https://images.unsplash.com/photo-1614680376593-902f74fa0d41?auto=format&fit=crop&q=80&w=400',
    category: 'cuentas',
    rating: 4.85,
    featured: true,
    stock: 110,
    details: [
      'Música ininterrumpida sin anuncios de ningún tipo',
      'Descarga directa de álbumes o playlists completas para escuchar sin datos móviles',
      'Sonido premium de alta fidelidad cristalina (320 kbps)',
      'Garantía fluida de repuesto y migración ágil de tus playlists actuales si lo requieres'
    ]
  },
  {
    id: 'p-corel2026',
    name: 'Licencia Permanente CorelDRAW Graphics Suite 2026',
    description: 'Activación ilimitada autorizada de por vida. Herramientas completas para diseño gráfico profesional, ilustración vectorial y edición de fotos sin caducidad.',
    price: 39,
    originalPrice: 350,
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400',
    category: 'licencias',
    rating: 4.9,
    featured: true,
    stock: 65,
    details: [
      'Instalador oficial descargable directamente para Windows de 64 bits',
      'Bloqueador automático de telemetría y mensajes intrusivos de licencia',
      'Soporte completo para importación y exportación de formatos EPS, AI, PSD, PDF y SVG',
      'Garantía de activación permanente ilimitada sin cobros mensuales'
    ]
  },
  {
    id: 'p-autocad2026',
    name: 'Licencia Permanente Autodesk AutoCAD 2026',
    description: 'Activación vitalicia permanente para 1 PC. Software líder en diseño CAD en 2D y 3D con funciones automatizadas avanzadas e integradas para ingeniería y arquitectura.',
    price: 49,
    originalPrice: 499,
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=400',
    category: 'licencias',
    rating: 4.9,
    featured: true,
    stock: 40,
    details: [
      'Incluye todos los conjuntos de herramientas avanzados de arquitectura, electricidad y mecánica',
      'Activación permanente de por vida libre de renovaciones periódicas',
      'Guía visual paso a paso para una instalación perfecta y rápida',
      'Compatible al 100% con Windows 10 y Windows 11'
    ]
  }
];

export const coursesData: Course[] = [
  {
    id: 'c-soporte-hardware',
    name: 'Curso Maestro en Ensamblaje, Diagnóstico y Soporte de Computadoras',
    description: 'Aprende desde cero a diagnosticar fallas de hardware, armar PCs a medida (Oficina, Gaming, Diseño) y dar mantenimiento preventivo integral.',
    price: 79,
    originalPrice: 199,
    image: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=400',
    duration: '24 horas académicas',
    lessons: 18,
    level: 'Básico',
    featured: true,
    teacher: 'Ing. Yul De la Cruz',
    curriculum: [
      'Introducción a la arquitectura de computadoras modernas',
      'Identificación y testeo de procesadores, tarjetas, RAM, fuentes y discos',
      'Guía práctica de ensamblaje seguro paso a paso',
      'Herramientas profesionales de diagnóstico de hardware',
      'Mantenimiento físico: cambio de pasta térmica, limpieza profunda'
    ]
  },
  {
    id: 'c-win-liviano',
    name: 'Especialista en Instalación de Sistemas y Optimización "Windows Liviano"',
    description: 'Domina la personalización, formateo avanzado e instalación de versiones Lite/Optimizadas de Windows en equipos antiguos para dejarlos súper rápidos.',
    price: 99,
    originalPrice: 249,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400',
    duration: '32 horas académicas',
    lessons: 22,
    level: 'Intermedio',
    featured: true,
    teacher: 'Téc. Especialista Yul De la Cruz',
    curriculum: [
      'Preparación de medios booteables indetectables con Rufus y Ventoy',
      'Optimización de BIOS y UEFI, tablas de partición MBR vs GPT',
      'Comandos de depuración y eliminación de telemetría/bloatware',
      'Configuración personalizada de Windows MiniOS o modificados estables',
      'Inyección silenciosa de drivers originales en imágenes de sistema'
    ]
  },
  {
    id: 'c-cybersecurity',
    name: 'Hacking Ético, Seguridad Ofensiva y Remoción Profesional de Amenazas',
    description: 'Protege redes, configura firewalls, detecta/remueve spywares infectados en sistemas de empresas y aprende a prevenir ataques informáticos avanzados.',
    price: 129,
    originalPrice: 299,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400',
    duration: '40 horas académicas',
    lessons: 28,
    level: 'Avanzado',
    featured: false,
    teacher: 'Consultor de Ciberseguridad TechYuls',
    curriculum: [
      'Fundamentos de seguridad corporativa y auditoría de sistemas',
      'Análisis dinámico de procesos sospechosos y malware',
      'Configuración experta de Antivirus y Firewalls a nivel corporativo',
      'Rescate y recuperación de sistemas encriptados por ransomware',
      'Tácticas avanzadas de navegación oculta y cifrado de datos'
    ]
  }
];

export const servicesData: Service[] = [
  {
    id: 's-instalacion',
    name: 'Instalación Premium de Software Licenciado',
    description: 'Instalamos Sistemas Operativos originales, paqueterías de oficina completas y de diseño con activación garantizada y libre de virus.',
    iconName: 'Laptop',
    priceLabel: 'Desde $15 USD',
    badge: 'Popular',
    features: [
      'Windows 10/11 Pro oficial con licenciamiento original',
      'Microsoft Office 2019 / 2021 Suite completa',
      'Herramientas esenciales de sistema y de productividad',
      'Garantía total de soporte por fallos técnicos de 30 días'
    ]
  },
  {
    id: 's-optimizacion',
    name: 'Repotenciación y Windows Liviano para PCs Antiguas',
    description: '¿Tu computadora está lenta? La formateamos e instalamos un sistema ultra liviano personalizado, configurado especialmente para revivir tu equipo bajo.',
    iconName: 'Zap',
    priceLabel: 'Desde $25 USD',
    badge: 'Recomendado',
    features: [
      'Diagnóstico completo de hardware y discos de almacenamiento o velocidad',
      'Instalación del sistema "Windows Liviano" optimizado sin bloatware',
      'Actualización a discos de estado sólido (SSD) y ampliación de memoria RAM',
      'Mejora de hasta un 300% de velocidad garantizada en el encendido y programas'
    ]
  },
  {
    id: 's-mantenimiento',
    name: 'Mantenimiento Preventivo y Limpieza Física',
    description: 'Servicio técnico especializado de limpieza interior de computadoras y laptops para prevenir sobrecalentamiento y alargar su vida útil.',
    iconName: 'Wrench',
    priceLabel: 'Desde $20 USD',
    features: [
      'Limpieza profunda de componentes, placas y disipación de polvo acumulado',
      'Cambio de pasta térmica de alta conductividad en CPU y GPU (Artic MX-4)',
      'Lubricación de ventiladores ruidosos o desgastados',
      'Prueba de temperaturas bajo carga máxima antes y después del servicio'
    ]
  },
  {
    id: 's-antivirus',
    name: 'Desinfección de Virus y Blindaje de Seguridad',
    description: 'Aniquilamos virus activos, troyanos y adware secuestradores de navegador de tu equipo. Te entregamos un antivirus configurado de gama alta.',
    iconName: 'ShieldAlert',
    priceLabel: 'Desde $18 USD',
    features: [
      'Análisis profundo a nivel de registro del sistema y sectores de arranque',
      'Remoción garantizada de adware, spyware, keyloggers y virus mineros',
      'Instalación de antivirus inteligente original liviano',
      'Configuración avanzada de extensiones y protecciones de navegación seguras'
    ]
  }
];
