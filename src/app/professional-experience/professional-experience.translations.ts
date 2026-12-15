export const PROFESSIONAL_EXPERIENCE_TRANSLATIONS = {
  en: {
    title: 'Professional Experience',
    approachTitle: 'Different systems. A consistent engineering mindset.',
    approach:
      'Across embedded systems, full-stack applications, and enterprise frontends, I’ve learned to identify what should be reusable, define where responsibilities belong, and make technical decisions that help software and teams evolve.',
    timelineLabel: 'My career, from most recent to earliest',
    technologiesLabel: 'Technologies used',
    roles: {
      'anelen-amplify': {
        role: 'Senior Frontend Developer',
        headline: 'Taking ownership of a frontend from the ground up',
        emphasis: 'I took responsibility for the frontend from architecture to implementation.',
        summary:
          'As the sole frontend developer, I designed the frontend architecture for a platform built with Next.js, React, and TypeScript. I defined the project structure, development conventions, and reusable component patterns while working remotely with an Australian team.',
        details: [
          'I integrated Sanity CMS for content publishing and connected the frontend to Python-based services through REST APIs.',
        ],
        localizedTechnologies: ['REST APIs'],
        caseStudy: null,
      },
      softwareone: {
        role: 'Software Engineer',
        headline: 'Building maintainable software beyond individual features',
        emphasis: null,
        summary:
          'I developed enterprise applications for the electricity sector using Angular and TypeScript, including dashboards, complex forms, and reusable component libraries. I contributed to microfrontend architectures with Nx and implemented reactive state management with RxJS and NgRx.',
        details: [
          'I optimized frontend performance, refactored existing code, implemented automated tests, and contributed to the adoption of test-driven development. I also supported junior developers and, as a code owner, reviewed pull requests alongside the project lead.',
        ],
        contribution:
          'In a separate Svelte application, I proposed and designed reusable form components with centralized validation. I trained developers, led the adoption of the components, and gradually migrated all existing forms, approximately eight in total, without interrupting ongoing releases.',
        localizedTechnologies: [],
        caseStudy: 'Read the Svelte forms case study',
      },
      dinntec: {
        role: 'Full-Stack Developer',
        headline: 'Thinking beyond the user interface',
        emphasis: null,
        summary:
          'I developed full-stack applications with Angular and Python on projects independent of hardware integration. I also built monitoring and control interfaces for medical, industrial, and laboratory equipment.',
        details: [
          'For EIRA, a collaborative respiratory support prototype, I was responsible for the electronics, firmware, and Flutter mobile application. The app displayed readings in real time, while the device handled alarms independently.',
          'Working across these systems shaped how I approach frontend architecture today. I consider which responsibilities belong to the interface, which belong to other parts of the system, and how those boundaries affect reliability.',
        ],
        localizedTechnologies: ['Embedded systems'],
        caseStudy: 'Explore the EIRA prototype',
      },
      'ez-apps': {
        role: 'Software Engineer',
        headline: 'Building my foundations in software delivery',
        emphasis: null,
        summary:
          'I contributed to frontend and backend development, application implementation, and quality assurance, working across the development and testing stages of software delivery.',
        details: [],
        localizedTechnologies: [],
        caseStudy: null,
      },
    },
    smartGlass: {
      sectionTitle: 'Current Work',
      headline: 'Designing a frontend for connected systems',
      title: 'Smart Glass Construction Monitor',
      team: 'ColKoLabs · Colombia & Australia',
      status: 'Prototype in development',
      summary:
        'I’m responsible for the frontend architecture of Smart Glass, a collaborative IoT prototype in development with a team across Colombia and Australia. I’m developing the dashboard with Next.js and TypeScript and defining how the frontend, backend, and connected devices communicate.',
      collaboration:
        'The dashboard is intended to support device management and display processed construction-site measurements. I’m also establishing engineering practices with the team, including continuous integration with GitHub Actions, branch protection, pull requests, and code reviews.',
      diagramAlt:
        'Planned measurement workflow: capture an image, detect the instrument, extract the reading, and display the measurement.',
      caseStudy: 'Explore the Smart Glass project',
    },
  },
  es: {
    title: 'Experiencia profesional',
    approachTitle: 'Distintos sistemas. Una misma forma de hacer ingeniería.',
    approach:
      'Mi experiencia en sistemas embebidos, aplicaciones full-stack y soluciones frontend empresariales me ha enseñado a identificar qué conviene reutilizar, definir dónde corresponde cada responsabilidad y tomar decisiones técnicas que permitan evolucionar tanto al software como a los equipos.',
    timelineLabel: 'Mi trayectoria, de la experiencia más reciente a la más antigua',
    technologiesLabel: 'Tecnologías utilizadas',
    roles: {
      'anelen-amplify': {
        role: 'Desarrolladora Frontend Senior',
        headline: 'Asumir la responsabilidad del frontend desde el inicio',
        emphasis:
          'Asumí la responsabilidad del frontend desde la arquitectura hasta la implementación.',
        summary:
          'Como única desarrolladora frontend, diseñé la arquitectura frontend de una plataforma con Next.js, React y TypeScript. Definí la estructura del proyecto, las convenciones de desarrollo y los patrones de componentes reutilizables en colaboración remota con un equipo australiano.',
        details: [
          'Integré Sanity CMS para la publicación de contenidos y conecté el frontend con servicios desarrollados en Python mediante APIs REST.',
        ],
        localizedTechnologies: ['APIs REST'],
        caseStudy: null,
      },
      softwareone: {
        role: 'Ingeniera de Software',
        headline: 'Construir software mantenible más allá de cada funcionalidad',
        emphasis: null,
        summary:
          'Desarrollé aplicaciones empresariales para el sector eléctrico con Angular y TypeScript, incluidos paneles de control, formularios complejos y bibliotecas de componentes reutilizables. Contribuí a la implementación de arquitecturas de microfrontends con Nx e implementé la gestión reactiva del estado con RxJS y NgRx.',
        details: [
          'Optimicé el rendimiento del frontend, refactoricé código existente, implementé pruebas automatizadas y contribuí a la adopción del desarrollo guiado por pruebas (TDD). También acompañé a desarrolladores junior y, como responsable del código, revisé pull requests junto con el líder del proyecto.',
        ],
        contribution:
          'En otra aplicación, desarrollada con Svelte, propuse y diseñé componentes de formulario reutilizables con validaciones centralizadas. Capacité a los desarrolladores, lideré la adopción de los componentes y migré gradualmente todos los formularios existentes, cerca de ocho en total, sin interrumpir las entregas en curso.',
        localizedTechnologies: [],
        caseStudy: 'Leer el caso de formularios en Svelte',
      },
      dinntec: {
        role: 'Desarrolladora Full-Stack',
        headline: 'Pensar más allá de la interfaz',
        emphasis: null,
        summary:
          'Desarrollé aplicaciones full-stack con Angular y Python en proyectos independientes de la integración con hardware. También construí interfaces de monitoreo y control para equipos médicos, industriales y de laboratorio.',
        details: [
          'En EIRA, un prototipo colaborativo de soporte respiratorio, fui responsable de la electrónica, el firmware y la aplicación móvil en Flutter. La aplicación mostraba las lecturas en tiempo real, mientras que las alarmas funcionaban de manera independiente en el dispositivo.',
          'Trabajar con estos sistemas definió mi forma de abordar la arquitectura frontend. Analizo qué responsabilidades corresponden a la interfaz, cuáles pertenecen a otras partes del sistema y cómo esa separación influye en la confiabilidad.',
        ],
        localizedTechnologies: ['Sistemas embebidos'],
        caseStudy: 'Explorar el prototipo EIRA',
      },
      'ez-apps': {
        role: 'Ingeniera de Software',
        headline: 'Sentar las bases en la entrega de software',
        emphasis: null,
        summary:
          'Contribuí al desarrollo frontend y backend, la implementación de aplicaciones y el aseguramiento de la calidad durante las etapas de desarrollo y pruebas de software.',
        details: [],
        localizedTechnologies: [],
        caseStudy: null,
      },
    },
    smartGlass: {
      sectionTitle: 'Trabajo actual',
      headline: 'Diseñar un frontend para sistemas conectados',
      title: 'Smart Glass Construction Monitor',
      team: 'ColKoLabs · Colombia y Australia',
      status: 'Prototipo en desarrollo',
      summary:
        'Soy responsable de la arquitectura frontend de Smart Glass, un prototipo colaborativo de IoT en desarrollo con un equipo distribuido entre Colombia y Australia. Estoy desarrollando el panel con Next.js y TypeScript y definiendo cómo se comunican el frontend, el backend y los dispositivos conectados.',
      collaboration:
        'El objetivo del panel es permitir la gestión de dispositivos conectados y la visualización de mediciones procesadas de obras de construcción. También estoy estableciendo prácticas de ingeniería con el equipo, entre ellas la integración continua con GitHub Actions, la protección de ramas, los pull requests y las revisiones de código.',
      diagramAlt:
        'Proceso de medición previsto: capturar una imagen, detectar el instrumento, extraer la lectura y mostrar la medición.',
      caseStudy: 'Explorar el proyecto Smart Glass',
    },
  },
} as const;
