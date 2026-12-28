import type {Localized} from './types';

/** Un renglón de la línea del tiempo. Las fechas van como 'AAAA-MM'; sin `to`, sigue en curso. */
export type Job = {
  company: string;
  /** Nombre corto para la barra. */
  label: string;
  role: Localized<string>;
  from: string;
  to?: string;
  body: Localized<string>;
  /** Slugs de los proyectos hechos ahí. */
  projects: string[];
};

export type Milestone = {at: string; text: Localized<string>};

export const jobs: Job[] = [
  {
    company: 'Creare Club',
    label: 'Creare Club',
    role: {es: 'Desarrollador frontend y full-stack, por proyecto', en: 'Frontend and full-stack developer, project-based'},
    from: '2022-06',
    body: {
      es: 'Landings, sistemas a medida, plataformas y apps, desde la interfaz hasta los servicios.',
      en: 'Landing pages, custom systems, platforms and apps, from the interface to the services.'
    },
    projects: ['creareride-creare', 'sistemas-a-medida', 'landings', 'cowork-club', 'eco-ride-creare']
  },
  {
    company: 'Gobierno del Estado de Hidalgo',
    label: 'Gob. de Hidalgo',
    role: {es: 'Jefe de Desarrollo Frontend', en: 'Head of Frontend Development'},
    from: '2024-02',
    to: '2025-04',
    body: {
      es: 'Estándares del departamento, componentes reutilizables, revisiones de código, dashboards internos y CI/CD.',
      en: 'Department standards, reusable components, code reviews, internal dashboards and CI/CD.'
    },
    projects: ['tuzobus-hidalgo']
  },
  {
    company: 'Grupo INSERH',
    label: 'Grupo INSERH',
    role: {es: 'Diseño y desarrollo web, por contrato', en: 'Web design and development, on contract'},
    from: '2026-02',
    to: '2027-02',
    body: {
      es: 'Las landings de INSERH, FEREMCA, JUCAEM y PREFIN.',
      en: 'The landing pages for INSERH, FEREMCA, JUCAEM and PREFIN.'
    },
    projects: ['grupo-inserh']
  },
  {
    company: 'Innovaciones Satoritech',
    label: 'Satoritech',
    role: {es: 'Desarrollador Full-Stack React', en: 'Full-Stack React Developer'},
    from: '2026-04',
    body: {
      es: 'Módulos nuevos para Presta Prenda (Grupo Salinas), migración a microfrontends, integración de APIs y gestión de versiones.',
      en: 'New modules for Presta Prenda (Grupo Salinas), migration to micro-frontends, API integration and version management.'
    },
    projects: ['presta-prenda']
  },
  {
    company: 'ODEXXA',
    label: 'ODEXXA',
    role: {es: 'Diseño de identidad e interfaz', en: 'Identity and interface design'},
    from: '2026-04',
    to: '2026-05',
    body: {
      es: 'Identidad visual y sistema de diseño de una app deportiva.',
      en: 'Visual identity and design system for a sports app.'
    },
    projects: ['odexxa']
  }
];

export const milestones: Milestone[] = [
  {
    at: '2023-12',
    text: {
      es: 'Terminé la Licenciatura en Ciencias Computacionales en la UAEH.',
      en: 'I completed my Bachelor’s degree in Computer Science at UAEH.'
    }
  },
  {
    at: '2026-02',
    text: {
      es: 'Creare Ride superó los 10 mil usuarios activos.',
      en: 'Creare Ride passed 10,000 active users.'
    }
  },
  {
    at: '2026-04',
    text: {
      es: 'El equipo de Creare Ride ganó el primer lugar en el Elevator Pitch Hour de YucaTech 2026.',
      en: 'The Creare Ride team won first place at the YucaTech 2026 Elevator Pitch Hour.'
    }
  }
];

// Los proyectos de cada tecnología salen del campo `stack` en projects.ts.
export const skills: {name: Localized<string>; items: string[]}[] = [
  {
    name: {es: 'Interfaz', en: 'Interface'},
    items: ['React', 'Next.js', 'TypeScript', 'Angular', 'React Native', 'Expo', 'React Query', 'Redux', 'MUI', 'Tailwind CSS']
  },
  {
    name: {es: 'Backend y datos', en: 'Backend and data'},
    items: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Prisma', 'Firebase', 'Supabase']
  },
  {
    name: {es: 'Entrega y pruebas', en: 'Delivery and testing'},
    items: ['Vercel', 'Docker', 'Bitbucket Pipelines', 'Jest', 'React Testing Library']
  },
  {name: {es: 'Diseño', en: 'Design'}, items: ['Figma', 'Tokens Studio']}
];
