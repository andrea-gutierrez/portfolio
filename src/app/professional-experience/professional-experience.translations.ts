export const PROFESSIONAL_EXPERIENCE_TRANSLATIONS = {
  en: {
    title: 'Professional Experience',
    introduction:
      'From building full-stack applications to specializing in enterprise Angular and leading the frontend of a new platform.',
    contact: 'Let’s connect on LinkedIn',
    svelteCaseStudy: 'Read the Svelte forms case study',
    roles: {
      'anelen-amplify': {
        role: 'Senior Frontend Developer',
        summary:
          'As the sole frontend developer, I led the frontend build of a new React platform. I defined its structure, set patterns for reusable components, and integrated Sanity for content publishing.',
        contributions: [],
      },
      softwareone: {
        role: 'Software Engineer',
        summary:
          'I built Angular and TypeScript dashboards that made operational data and workflows visible for the electricity sector.',
        contributions: [
          'I built reusable Angular components for internal applications and contributed to Nx microfrontends that separated responsibilities across modules.',
          'I used RxJS and NgRx to manage application state and build interfaces that respond to changes in data.',
          'I worked with Jest and Cypress, took part in code reviews, and helped junior developers through knowledge sharing.',
        ],
      },
      dinntec: {
        role: 'Full-Stack Developer',
        summary:
          'I built an inventory application from scratch, connecting its frontend to a Python backend and databases. I also took ownership of a patient-monitoring application that integrated with respiratory equipment to display vital signs and provide alarms in real time.',
        contributions: [],
      },
      'ez-apps': {
        role: 'Software Engineer',
        summary:
          'I contributed to frontend and backend features and supported implementation and quality assurance.',
        contributions: [],
      },
    },
  },
  es: {
    title: 'Experiencia profesional',
    introduction:
      'Del desarrollo full-stack a la especialización en Angular empresarial y al liderazgo frontend de una plataforma desde cero.',
    contact: 'Conversemos por LinkedIn',
    svelteCaseStudy: 'Leer el caso de formularios en Svelte',
    roles: {
      'anelen-amplify': {
        role: 'Desarrolladora Frontend Senior',
        summary:
          'Como única desarrolladora frontend, lideré la construcción del frontend de una nueva plataforma en React. Definí su estructura, establecí patrones para reutilizar componentes e integré Sanity para publicar contenidos.',
        contributions: [],
      },
      softwareone: {
        role: 'Ingeniera de Software',
        summary:
          'Desarrollé dashboards con Angular y TypeScript para visualizar datos y procesos operativos del sector eléctrico.',
        contributions: [
          'Desarrollé componentes Angular reutilizables para aplicaciones internas y contribuí a microfrontends con Nx que separaban responsabilidades entre módulos.',
          'Usé RxJS y NgRx para gestionar el estado de las aplicaciones y crear interfaces que respondieran a cambios en los datos.',
          'Trabajé con Jest y Cypress, participé en revisiones de código y acompañé a desarrolladores junior compartiendo conocimiento.',
        ],
      },
      dinntec: {
        role: 'Desarrolladora Full-Stack',
        summary:
          'Construí una aplicación de inventarios desde cero y conecté el frontend con un backend en Python y bases de datos. También asumí el desarrollo de una aplicación que se integraba con equipos de monitoreo respiratorio para mostrar signos vitales y generar alarmas en tiempo real.',
        contributions: [],
      },
      'ez-apps': {
        role: 'Ingeniera de Software',
        summary:
          'Contribuí al desarrollo de funcionalidades frontend y backend y apoyé la implementación y el aseguramiento de la calidad.',
        contributions: [],
      },
    },
  },
} as const;
