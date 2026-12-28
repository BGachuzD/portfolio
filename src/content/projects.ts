import type {Project} from './types';

// Los que tienen `visuals` se muestran en grande, con la línea que pasa del trazo al producto.
// El resto va en la lista. Para sumar una captura, agrega un elemento a `visuals` con la imagen y su trazo.
export const projects: Project[] = [
  {
    slug: 'creareride-creare',
    name: 'Creare Ride',
    award: true,
    kind: {es: 'Plataforma multi-tenant', en: 'Multi-tenant platform'},
    summary: {
      es: 'Plataforma de reservaciones y cobros para estudios fitness. Mi tarea principal son las landings: más de 60 estudios, cada uno con su propia marca.',
      en: 'Booking and payments platform for fitness studios. My main job is the landing pages: more than 60 studios, each with its own brand.'
    },
    role: {
      es: 'Frontend y full-stack, dentro del equipo de Creare Club',
      en: 'Frontend and full-stack, as part of the Creare Club team'
    },
    contributions: {
      es: [
        'Landings para más de 60 estudios, con React y Next.js.',
        'Colaboración en el constructor de landings: bloques, carga de imágenes y guardado.',
        'Vistas de reservaciones y correos de lista de espera.',
        'Gestión de membresías y un módulo de anuncios con filtros y paginación.',
        'Caché de datos con React Query para evitar peticiones repetidas.',
        'Una escena 3D interactiva que se anima con el scroll.'
      ],
      en: [
        'Landing pages for more than 60 studios, built with React and Next.js.',
        'Contributions to the landing page builder: blocks, image upload and saving.',
        'Booking views and waitlist emails.',
        'Membership management and an announcements module with filters and pagination.',
        'Data caching with React Query to avoid repeated requests.',
        'An interactive 3D scene animated by scroll.'
      ]
    },
    stack: ['React', 'Next.js', 'MUI', 'React Query', 'Firebase', 'Mapbox'],
    links: [
      {
        label: {es: 'Ver el sitio, hoy parte de Creare Move', en: 'Visit the site, now part of Creare Move'},
        href: 'https://crearemove.mx/ride'
      }
    ],
    visuals: [
      {
        type: 'sites',
        width: 1374,
        height: 830,
        sites: [
          {
            name: 'Volta',
            src: '/images/volta.webp',
            trace: '/images/volta-trazo.webp',
            href: 'https://voltastudioqro.com',
            alt: {
              es: 'Landing de Volta Studio, en verde claro, con la foto de una clase dentro de la letra O',
              en: 'Volta Studio landing page, in light green, with a class photo inside the letter O'
            }
          },
          {
            name: 'Dotados',
            src: '/images/dotados.webp',
            trace: '/images/dotados-trazo.webp',
            href: 'https://dotados.org',
            alt: {
              es: 'Landing de Dotados MX, con un resplandor naranja sobre negro',
              en: 'Dotados MX landing page, with an orange glow on black'
            }
          },
          {
            name: 'Zentral',
            src: '/images/zentral.webp',
            trace: '/images/zentral-trazo.webp',
            href: 'https://zentralboxing.com',
            alt: {
              es: 'Landing de Zentral Boxing, con la foto de un guante de box',
              en: 'Zentral Boxing landing page, with a photo of a boxing glove'
            }
          },
          {
            name: 'Soulé',
            src: '/images/soule.webp',
            trace: '/images/soule-trazo.webp',
            href: 'https://soule.studio',
            alt: {
              es: 'Landing de Soulé, con la foto del estudio de pilates y barre',
              en: 'Soulé landing page, with a photo of the pilates and barre studio'
            }
          }
        ],
        caption: {
          es: 'Cuatro de las más de 60 landings de estudios',
          en: 'Four of the more than 60 studio landing pages'
        }
      },
      {
        type: 'phone',
        src: '/images/creare-ride.webp',
        trace: '/images/creare-ride-trazo.webp',
        width: 708,
        height: 1342,
        alt: {
          es: 'Pantalla de Creare Ride en un celular, donde se elige una bici disponible para una clase',
          en: 'Creare Ride on a phone, showing how to pick an available bike for a class'
        },
        caption: {
          es: 'Elección de lugar en una clase, en el sitio público de Creare Move',
          en: 'Choosing a spot in a class, from the public Creare Move site'
        }
      }
    ]
  },
  {
    slug: 'presta-prenda',
    name: 'Presta Prenda',
    kind: {es: 'Sistemas de Grupo Salinas, con Satoritech', en: 'Grupo Salinas systems, with Satoritech'},
    summary: {
      es: 'Desarrollo y mantenimiento de los sistemas de Presta Prenda, que pasan de una sola aplicación a microfrontends.',
      en: 'Development and maintenance of the Presta Prenda systems, which are moving from a single application to micro-frontends.'
    },
    role: {
      es: 'Desarrollador Full-Stack React, en Innovaciones Satoritech',
      en: 'Full-Stack React Developer, at Innovaciones Satoritech'
    },
    contributions: {
      es: [
        'Módulos nuevos para la operación.',
        'Migración a microfrontends.',
        'Integración de APIs.',
        'Mantenimiento y gestión de versiones.'
      ],
      en: [
        'New modules for day-to-day operations.',
        'Migration to micro-frontends.',
        'API integration.',
        'Maintenance and version management.'
      ]
    },
    stack: ['React'],
    visuals: [
      {
        type: 'modules',
        caption: {
          es: 'Esquema de la migración, no la arquitectura real',
          en: 'A sketch of the migration, not the real architecture'
        }
      }
    ]
  },
  {
    slug: 'sistemas-a-medida',
    name: 'Sistemas a medida',
    title: {es: 'Sistemas a medida', en: 'Custom systems'},
    kind: {es: 'Software interno para empresas', en: 'Internal software for companies'},
    summary: {
      es: 'Sistemas hechos para la operación de cada empresa, como el CRM de ELAM-FAW y el ERP de Creare Ride.',
      en: 'Systems built around how each company works, such as the ELAM-FAW CRM and the Creare Ride ERP.'
    },
    role: {es: 'Desarrollo full-stack, con Creare Club', en: 'Full-stack development, with Creare Club'},
    contributions: {
      es: [
        'CRM de ELAM-FAW: contactos, procesos de venta y rendimiento por distribuidora, vendedor y campaña.',
        'ERP de Creare Ride: estudios clientes, facturación mensual, anulación de cargos y estadísticas de uso.'
      ],
      en: [
        'ELAM-FAW CRM: contacts, sales processes, and performance by dealer, salesperson and campaign.',
        'Creare Ride ERP: client studios, monthly billing, charge cancellation and usage statistics.'
      ]
    },
    stack: [],
    visuals: [
      {
        type: 'screen',
        src: '/images/elam-faw.webp',
        trace: '/images/elam-faw-trazo.webp',
        width: 1389,
        height: 768,
        alt: {
          es: 'Entrada al portal corporativo de ELAM-FAW, con accesos a contactos, procesos de venta y rendimiento',
          en: 'Entrance to the ELAM-FAW corporate portal, showing contacts, sales processes and performance'
        },
        caption: {
          es: 'Entrada al CRM de ELAM-FAW. El interior es de uso exclusivo de la empresa',
          en: 'Entrance to the ELAM-FAW CRM. The rest is for company use only'
        }
      }
    ]
  },
  {
    slug: 'landings',
    name: 'Landings a medida',
    title: {es: 'Landings a medida', en: 'Custom landing pages'},
    kind: {es: 'Sitios para marcas y eventos', en: 'Websites for brands and events'},
    summary: {
      es: 'Páginas diseñadas para una sola marca, con su propio lenguaje visual y sus propias animaciones.',
      en: 'Pages designed for a single brand, with their own visual language and animation.'
    },
    role: {es: 'Diseño y desarrollo frontend, con Creare Club', en: 'Design and frontend development, with Creare Club'},
    contributions: {
      es: [
        'Volar Adentro: una portada de alas que se abren, programas, podcast y bitácora.',
        'AMIA Experience: paquetes, precios y reservación de un evento de bienestar en Acapulco.'
      ],
      en: [
        'Volar Adentro: a cover of opening wings, programs, a podcast and a blog.',
        'AMIA Experience: packages, pricing and booking for a wellness event in Acapulco.'
      ]
    },
    stack: [],
    visuals: [
      {
        type: 'sites',
        width: 1374,
        height: 830,
        sites: [
          {
            name: 'Volar Adentro',
            src: '/images/volar-adentro.webp',
            trace: '/images/volar-adentro-trazo.webp',
            href: 'https://volaradentro.com',
            alt: {
              es: 'Portada de Volar Adentro: unas alas en acuarela, cerradas, sobre fondo claro',
              en: 'Volar Adentro cover: closed watercolor wings on a light background'
            }
          },
          {
            name: 'AMIA',
            src: '/images/amia.webp',
            trace: '/images/amia-trazo.webp',
            href: 'https://amiaexperience.com.mx',
            alt: {
              es: 'Portada de AMIA Experience, sobre la vista de una alberca en la bahía de Acapulco',
              en: 'AMIA Experience home page, over a view of a pool on Acapulco Bay'
            }
          }
        ],
        caption: {
          es: 'Portadas de los sitios publicados',
          en: 'Home pages of the published sites'
        }
      }
    ]
  },
  {
    slug: 'cowork-club',
    name: 'Cowork Club',
    kind: {es: 'Plataforma web', en: 'Web platform'},
    summary: {
      es: 'Plataforma para administrar espacios de coworking.',
      en: 'A platform to run coworking spaces.'
    },
    role: {es: 'Desarrollo, con Creare Club', en: 'Development, with Creare Club'},
    contributions: {
      es: ['Reservas de espacios.', 'Punto de venta para el mostrador.', 'Panel de administración.'],
      en: ['Space bookings.', 'Point of sale for the front desk.', 'Admin panel.']
    },
    stack: ['Vercel'],
    visuals: [
      {
        type: 'screen',
        src: '/images/cowork-club.webp',
        trace: '/images/cowork-club-trazo.webp',
        width: 1374,
        height: 770,
        alt: {
          es: 'Pantalla de Cowork Club para reservar: días de la semana, horas disponibles y el resumen de la reserva',
          en: 'Cowork Club booking screen: days of the week, available hours and the booking summary'
        },
        caption: {
          es: 'Reserva de un espacio, en el sitio público de Cowork Club',
          en: 'Booking a space, on the public Cowork Club site'
        }
      }
    ]
  },
  {
    slug: 'tuzobus-hidalgo',
    name: 'Tuzobús Hidalgo',
    kind: {es: 'Sitio público con mapa', en: 'Public website with a map'},
    summary: {
      es: 'Sitio del transporte público de Pachuca, con un mapa interactivo para consultar rutas y horarios.',
      en: 'Public transport website for Pachuca, with an interactive map of routes and schedules.'
    },
    role: {
      es: 'Desarrollo frontend, en el Gobierno del Estado de Hidalgo',
      en: 'Frontend development, at the Government of the State of Hidalgo'
    },
    contributions: {
      es: [
        'Mapa interactivo de rutas y horarios con Google Maps.',
        'Interfaz adaptada a escritorio y celular.',
        'Mantenimiento y evolución de componentes.'
      ],
      en: [
        'Interactive map of routes and schedules with Google Maps.',
        'Interface adapted to desktop and mobile.',
        'Component maintenance and improvements.'
      ]
    },
    stack: ['React', 'Redux', 'MUI', 'Google Maps API'],
    links: [
      {
        label: {es: 'Ver el sitio', en: 'Visit the site'},
        href: 'https://s-transportemetropolitano.hidalgo.gob.mx'
      }
    ],
    visuals: [
      {
        type: 'screen',
        src: '/images/tuzobus.webp',
        trace: '/images/tuzobus-trazo.webp',
        width: 1090,
        height: 613,
        alt: {
          es: 'Mapa de Pachuca con la ruta troncal marcada y la lista de rutas alimentadoras a la izquierda',
          en: 'Map of Pachuca with the main route highlighted and the list of feeder routes on the left'
        },
        caption: {
          es: 'Mapa de rutas del sitio público. Datos del mapa: Google, INEGI',
          en: 'Route map from the public website. Map data: Google, INEGI'
        }
      }
    ]
  },
  {
    slug: 'grupo-inserh',
    name: 'Grupo INSERH',
    kind: {es: 'Landings para cuatro empresas', en: 'Landing pages for four companies'},
    summary: {
      es: 'Las landings de INSERH, FEREMCA, JUCAEM y PREFIN, en un solo contrato.',
      en: 'The landing pages for INSERH, FEREMCA, JUCAEM and PREFIN, under a single contract.'
    },
    role: {es: 'Diseño y desarrollo, por contrato', en: 'Design and development, on contract'},
    contributions: {
      es: [
        'Una landing para cada empresa.',
        'Identidad visual y manual de marca de FEREMCA.',
        'Plantillas membretadas para las empresas del grupo.'
      ],
      en: [
        'A landing page for each company.',
        'Visual identity and brand manual for FEREMCA.',
        'Letterhead templates for the group’s companies.'
      ]
    },
    stack: [],
    visuals: [
      {
        type: 'sites',
        width: 1374,
        height: 830,
        sites: [
          {
            name: 'PREFIN',
            src: '/images/prefin.webp',
            trace: '/images/prefin-trazo.webp',
            href: 'https://www.prefin.mx',
            alt: {
              es: 'Portada del sitio de PREFIN, con letras metálicas sobre fondo negro',
              en: 'PREFIN home page, with metallic lettering on black'
            }
          },
          {
            name: 'INSERH',
            src: '/images/grupo-inserh.webp',
            trace: '/images/grupo-inserh-trazo.webp',
            href: 'https://www.grupoinserh.mx',
            alt: {
              es: 'Portada del sitio de Grupo INSERH, sobre la foto de una sala de hospital',
              en: 'Grupo INSERH home page, over a photo of a hospital ward'
            }
          },
          {
            name: 'JUCAEM',
            src: '/images/jucaem.webp',
            trace: '/images/jucaem-trazo.webp',
            href: 'https://www.jucaem.mx',
            alt: {
              es: 'Portada del sitio de JUCAEM, en violeta sobre fondo oscuro',
              en: 'JUCAEM home page, in violet on a dark background'
            }
          },
          {
            name: 'FEREMCA',
            src: '/images/feremca.webp',
            trace: '/images/feremca-trazo.webp',
            alt: {
              es: 'Portada del sitio de FEREMCA, en gris y naranja sobre una retícula',
              en: 'FEREMCA home page, in gray and orange over a grid'
            }
          }
        ],
        caption: {es: 'Portadas de los sitios publicados', en: 'Home pages of the published sites'}
      }
    ]
  },
  {
    slug: 'odexxa',
    name: 'ODEXXA',
    kind: {es: 'Identidad y sistema de diseño', en: 'Identity and design system'},
    summary: {
      es: 'App deportiva con resultados, fantasy, noticias y comunidad. Diseñé su identidad y el sistema con el que se construye la interfaz.',
      en: 'Sports app with scores, fantasy, news and community. I designed its identity and the system its interface is built with.'
    },
    role: {es: 'Diseño de identidad e interfaz', en: 'Identity and interface design'},
    contributions: {
      es: [
        'Identidad visual y manual de marca.',
        'Sistema de diseño con 213 tokens para Figma.',
        'Especificación de componentes para 10 pantallas.'
      ],
      en: [
        'Visual identity and brand manual.',
        'Design system with 213 tokens for Figma.',
        'Component specifications for 10 screens.'
      ]
    },
    stack: ['Figma', 'Tokens Studio']
  },
  {
    slug: 'eco-ride-creare',
    name: 'Eco Ride',
    kind: {es: 'App móvil', en: 'Mobile app'},
    summary: {
      es: 'App de transporte compartido, con mapas y geolocalización.',
      en: 'Ride-sharing app with maps and geolocation.'
    },
    role: {es: 'Desarrollo full-stack, con Creare Club', en: 'Full-stack development, with Creare Club'},
    contributions: {
      es: [
        'Interfaz móvil con React Native y Expo.',
        'Mapas y geolocalización con Google Maps.',
        'Servicios en Node.js y Firebase.',
        'Autenticación y manejo de roles.'
      ],
      en: [
        'Mobile interface with React Native and Expo.',
        'Maps and geolocation with Google Maps.',
        'Services in Node.js and Firebase.',
        'Authentication and role management.'
      ]
    },
    stack: ['React Native', 'Expo', 'Recoil', 'Node.js', 'Firebase', 'Google Maps API']
  },
  {
    slug: 'nosotros',
    name: 'Nosotros',
    kind: {es: 'App para iPhone, en desarrollo', en: 'iPhone app, in development'},
    summary: {
      es: 'Proyecto propio con el que una pareja comparte su organización.',
      en: 'A personal project that lets a couple share how they organize their life.'
    },
    role: {es: 'Diseño y desarrollo', en: 'Design and development'},
    contributions: {
      es: ['App nativa para iPhone.', 'Cuentas vinculadas por invitación.', 'Autenticación y base de datos en Supabase.'],
      en: ['Native iPhone app.', 'Accounts linked by invitation.', 'Authentication and database on Supabase.']
    },
    stack: ['iOS', 'Supabase'],
    links: [{label: {es: 'Ver la página de la app', en: 'Visit the app page'}, href: 'https://nosotros.bgachuzd.dev'}]
  }
];
