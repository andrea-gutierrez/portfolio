import { Language } from '../language';
import { SVELTE_FORMS_PROJECT_ID } from '../portfolio-profile';

interface FeaturedProjectImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly translations: Record<
    Language,
    {
      readonly alt: string;
      readonly title: string;
      readonly caption: string;
    }
  >;
}

interface FeaturedProjectDetail {
  readonly title: string;
  readonly text?: string;
  readonly items?: readonly string[];
  readonly steps?: readonly string[];
  readonly link?: {
    readonly href: string;
    readonly label: string;
  };
}

interface FeaturedProjectTranslation {
  readonly title: string;
  readonly cardTitle: string;
  readonly cardSummary: string;
  readonly cardStack: string;
  readonly cardStatus?: string;
  readonly coverCaption: string;
  readonly coverAlt: string;
  readonly role: string;
  readonly contributionTitle?: string;
  readonly contribution: string;
  readonly overviewTitle?: string;
  readonly overview: string;
  readonly details: readonly FeaturedProjectDetail[];
  readonly technologiesTitle?: string;
  readonly technologies?: readonly string[];
}

type FeaturedProjectStatus = 'production' | 'prototype' | 'in-development';

interface FeaturedProject {
  readonly id: string;
  readonly team: string;
  readonly status: FeaturedProjectStatus;
  readonly technologies?: readonly string[];
  readonly images?: readonly FeaturedProjectImage[];
  readonly translations: Record<Language, FeaturedProjectTranslation>;
}

const MIT_EMERGENCY_VENTILATOR_URL = 'https://emergency-vent.mit.edu/';

export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    id: 'smart-glass',
    team: 'ColKoLabs',
    status: 'in-development',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'PostgreSQL',
      'Raspberry Pi',
      'GitHub Actions',
    ],
    translations: {
      en: {
        title: 'Smart Glass Construction Monitor · IoT platform for construction site measurements',
        cardTitle: 'Smart Glass — Decoupled frontend architecture',
        cardSummary:
          'I design the frontend architecture and define communication contracts for a collaborative IoT prototype. I’m developing a dashboard intended to display processed construction-site measurements.',
        cardStack: 'React · Next.js · TypeScript · IoT',
        cardStatus: 'In development',
        coverCaption: 'Measurement workflow diagram',
        coverAlt:
          'The planned workflow captures an image, detects the instrument, extracts the reading and displays the measurement.',
        role: 'Frontend, architecture, and engineering practices',
        contributionTitle: 'My contribution',
        contribution:
          'I design the communication architecture, build the frontend, and establish engineering practices for an IoT prototype designed to automate construction site measurements using computer vision. Our team works across Colombia and Australia.',
        overviewTitle: 'The project',
        overview:
          'The idea and the computer vision model come from my collaborator. We’re developing the platform together to automate measurement capture and centralize construction site data, reducing reliance on manual records. My contribution covers frontend development, system architecture, backend quality, and the team’s workflow.',
        details: [
          {
            title: 'Architecture decisions',
            items: [
              'Frontend and backend contract. I defined how the two layers communicate so the dashboard can consume processed data and evolve independently of the backend.',
              'Edge processing. The Raspberry Pi runs its own image processing software and sends images and processed results to an API, decoupling the device from the rest of the system.',
              'Backend structure. I helped organize the folders and keep the FastAPI code clean.',
              'Hardware. I helped select the capture unit.',
            ],
          },
          {
            title: 'Engineering practices',
            text: 'I apply team engineering practices from the prototype stage.',
            items: [
              'Continuous integration with GitHub Actions.',
              'Branch protection and pull requests as the required path for integrating changes.',
              'Code review as a regular team practice.',
            ],
          },
          {
            title: 'Frontend',
            text: 'I’m developing the dashboard with Next.js and TypeScript. The planned interface will allow users to manage connected devices and view measurements processed by backend services.',
            steps: [
              'Raspberry Pi (image capture and processing)',
              'API (FastAPI + PostgreSQL)',
              'Planned web dashboard (Next.js)',
            ],
          },
          {
            title: 'Scope and collaboration',
            text: 'My collaborator and the backend team are responsible for the vision software (YOLOv11 and OCR). We work remotely across Colombia and Australia and communicate in English.',
          },
        ],
        technologiesTitle: 'Stack',
      },
      es: {
        title: 'Smart Glass Construction Monitor · Plataforma IoT para medir en obra',
        cardTitle: 'Smart Glass — Arquitectura frontend desacoplada',
        cardSummary:
          'Diseño la arquitectura frontend y defino los contratos de comunicación de un prototipo colaborativo de IoT. Estoy desarrollando un panel para visualizar las mediciones procesadas de obras de construcción.',
        cardStack: 'React · Next.js · TypeScript · IoT',
        cardStatus: 'En desarrollo',
        coverCaption: 'Diagrama del flujo de medición',
        coverAlt:
          'El flujo previsto captura una imagen, detecta el instrumento, extrae la lectura y muestra la medición.',
        role: 'Frontend, arquitectura e ingeniería de procesos',
        contributionTitle: 'Mi contribución',
        contribution:
          'Diseño la arquitectura de comunicación, construyo el frontend y establezco las prácticas de ingeniería de un prototipo IoT diseñado para automatizar la captura de mediciones en obra con visión por computador, en un equipo distribuido entre Colombia y Australia.',
        overviewTitle: 'El proyecto',
        overview:
          'La idea y el modelo de visión por computador son de mi colaboradora. Juntas desarrollamos la plataforma para automatizar la captura de mediciones y centralizar los datos de obra, reduciendo la dependencia de los registros manuales. Mi contribución abarca el frontend, la arquitectura del sistema, la calidad del backend y el flujo de trabajo del equipo.',
        details: [
          {
            title: 'Decisiones de arquitectura',
            items: [
              'Contrato entre frontend y backend. Definí cómo se comunican ambas capas, para que el panel pueda consumir datos ya procesados y evolucionar de forma independiente.',
              'Procesamiento en el borde. La Raspberry Pi ejecuta su propio software de procesamiento de imágenes y envía imágenes y resultados ya procesados a una API, lo que desacopla el dispositivo del resto del sistema.',
              'Estructura del backend. Ayudé a organizar las carpetas y a mantener un código limpio en FastAPI.',
              'Hardware. Participé en la selección de la unidad de captura.',
            ],
          },
          {
            title: 'Prácticas de ingeniería',
            text: 'Aplico prácticas de trabajo en equipo desde la etapa de prototipo.',
            items: [
              'Integración continua con GitHub Actions.',
              'Protección de ramas y flujo de pull requests como vía obligatoria para integrar cambios.',
              'Revisión de código como práctica habitual del equipo.',
            ],
          },
          {
            title: 'Frontend',
            text: 'Estoy desarrollando el panel con Next.js y TypeScript. La interfaz está diseñada para permitir la gestión de dispositivos conectados y la consulta de mediciones procesadas por los servicios backend.',
            steps: [
              'Raspberry Pi (captura y procesamiento de imágenes)',
              'API (FastAPI + PostgreSQL)',
              'Panel web previsto (Next.js)',
            ],
          },
          {
            title: 'Alcance y colaboración',
            text: 'El software de visión (YOLOv11 y OCR) está a cargo de mi colaboradora y del equipo de backend. Trabajamos de forma remota entre Colombia y Australia, en inglés.',
          },
        ],
        technologiesTitle: 'Stack',
      },
    },
  },
  {
    id: SVELTE_FORMS_PROJECT_ID,
    team: 'SoftwareOne',
    status: 'production',
    translations: {
      en: {
        title:
          'How I eliminated duplicated form code and validation in a Svelte app without interrupting the team’s releases',
        cardTitle: 'Reusable forms without disrupting releases',
        cardSummary:
          'I introduced reusable components and shared validation to standardize form behavior, then led adoption and gradually migrated all existing forms without interrupting releases.',
        cardStack: 'Svelte · Automated testing',
        coverCaption: 'Reuse and validation diagram',
        coverAlt:
          'Before: each form has its own validation. After: the forms share components and validation.',
        role: 'Software Engineer',
        contribution:
          'I proposed and designed a library of reusable form components and led its adoption in a production application. I got the team lead on board, trained the developers, and migrated all existing forms, approximately eight in total, without interrupting releases for a frontend team of about four to five people.',
        overviewTitle: 'The problem',
        overview:
          'The forms had been built by copying and pasting code, so each form effectively had its own implementation. For users, error messages, behavior, and appearance varied from screen to screen. The risk was greater for the team. Every change required a full review of all forms, and if a bug appeared in one field, there was no way to know whether it also affected others.',
        details: [
          {
            title: 'The solution',
            text: 'I centralized the appearance and behavior of form fields in reusable components and put common validation rules in one place, so each form uses only the rules it needs. I covered the rules with unit tests and their use in forms with integration tests. That way, a bug only needs to be fixed and tested once.',
          },
          {
            title: 'The key decision: a gradual migration instead of a rewrite',
            text: 'A full rewrite would have halted releases. My proposal to the team lead was to introduce the components in new features and migrate existing forms only when another change already required updating them. To help the team adopt the components, I ran sessions on how to use them and how to add new validation rules in one place.',
          },
          {
            title: 'Results',
            text: 'I migrated all existing forms, approximately eight in total. They now share a consistent appearance, error messages, and behavior. The validation rules are centralized and tested, so a bug can be fixed in one place. There was less repeated work in implementation, maintenance, and testing. I became a code owner and began reviewing code alongside the project lead.',
          },
        ],
        technologiesTitle: 'Stack',
        technologies: ['Svelte', 'Unit testing', 'Integration testing'],
      },
      es: {
        title:
          'Cómo eliminé la duplicación de formularios y validaciones en una app Svelte sin detener las entregas del equipo',
        cardTitle: 'Formularios reutilizables sin interrumpir las entregas',
        cardSummary:
          'Introduje componentes reutilizables y validaciones compartidas para unificar el comportamiento de los formularios. Lideré su adopción y migré gradualmente todos los formularios existentes sin interrumpir las entregas.',
        cardStack: 'Svelte · Pruebas automatizadas',
        coverCaption: 'Diagrama de reutilización y validación',
        coverAlt:
          'Antes: cada formulario tiene su propia validación. Después: los formularios comparten componentes y validaciones.',
        role: 'Ingeniera de Software',
        contribution:
          'Propuse, diseñé y lideré la adopción de una librería de componentes de formulario reutilizables en una aplicación en producción. Convencí al líder del equipo, capacité a los desarrolladores y migré todos los formularios existentes, cerca de ocho en total, sin interrumpir las entregas de un equipo frontend de unas cuatro a cinco personas.',
        overviewTitle: 'El problema',
        overview:
          'Los formularios se habían construido por copy-paste, así que cada uno era en la práctica código distinto. Para el usuario, los mensajes de error, el comportamiento y el aspecto cambiaban según la pantalla. Para el equipo, el riesgo era mayor: había que revisar todos los formularios por completo en cada cambio, y cuando aparecía un bug en un campo no había forma de saber si se repetía en otros.',
        details: [
          {
            title: 'La solución',
            text: 'Centralicé el aspecto y el comportamiento de los campos en componentes reutilizables, y las reglas de validación comunes en un único lugar, de modo que cada formulario use solo las que necesita. Cubrí las reglas con pruebas unitarias y su integración en los formularios con pruebas de integración. Así, un bug se corrige y se prueba una sola vez.',
          },
          {
            title: 'La decisión clave: migración gradual en lugar de reescritura',
            text: 'Una reescritura completa habría bloqueado las entregas. Propuse al líder del equipo incorporar los componentes en las funcionalidades nuevas y migrar los formularios existentes solo cuando otro cambio ya exigía tocarlos. Para que el equipo lo adoptara, hice sesiones donde expliqué cómo usar los componentes y cómo agregar nuevas validaciones de forma centralizada.',
          },
          {
            title: 'Resultado',
            text: 'Migré todos los formularios existentes, cerca de ocho en total. Quedaron unificados la apariencia, los mensajes de error y el comportamiento. Las reglas de validación quedaron centralizadas y probadas, de modo que un bug se corrige en un solo lugar. Se redujo el trabajo repetido de implementación, mantenimiento y pruebas. Pasé a ser code owner y a revisar código junto al líder del proyecto.',
          },
        ],
        technologiesTitle: 'Stack',
        technologies: ['Svelte', 'Pruebas unitarias', 'Pruebas de integración'],
      },
    },
  },
  {
    id: 'eira',
    team: 'Dinntec',
    status: 'prototype',
    technologies: ['C++', 'Teensy', 'EAGLE PCB Design', 'Flutter', 'Node.js', 'MySQL'],
    images: [
      {
        src: '/featured-projects/eira-mobile-app.jpg',
        width: 540,
        height: 1170,
        translations: {
          en: {
            alt: 'Mobile app showing a connected device and a chart of pressure over time',
            title: 'Mobile app',
            caption: 'The app charted pressure as readings arrived from the device.',
          },
          es: {
            alt: 'Pantalla de la aplicación que indica que el equipo está conectado y muestra una gráfica de presión a lo largo del tiempo',
            title: 'Aplicación móvil',
            caption: 'La gráfica de presión se actualizaba con cada lectura del equipo.',
          },
        },
      },
      {
        src: '/featured-projects/eira-prototype.webp',
        width: 1080,
        height: 952,
        translations: {
          en: {
            alt: 'First EIRA prototype with a front display, controls, a mask, and tubing',
            title: 'First EIRA prototype',
            caption:
              'The device combined a display, sensors, and a mechanism that compressed a resuscitation bag.',
          },
          es: {
            alt: 'Primer prototipo de EIRA con pantalla frontal, controles, mascarilla y tubos',
            title: 'Primer prototipo de EIRA',
            caption:
              'El equipo integraba una pantalla, sensores y un mecanismo que comprimía una bolsa de resucitación (Ambú).',
          },
        },
      },
      {
        src: '/featured-projects/eira-respiratory-prototype-interior.jpg',
        width: 808,
        height: 1080,
        translations: {
          en: {
            alt: 'Inside the prototype, a blue resuscitation bag sits above a metal lever and motor',
            title: 'Inside the prototype',
            caption: 'The motor drove the lever that compressed the resuscitation bag.',
          },
          es: {
            alt: 'Interior del prototipo con una bolsa de resucitación azul sobre una palanca metálica y un motor',
            title: 'Interior del prototipo',
            caption: 'El motor accionaba la palanca que comprimía el ambú.',
          },
        },
      },
      {
        src: '/featured-projects/eira-hand-soldered-controller-board.jpg',
        width: 1280,
        height: 711,
        translations: {
          en: {
            alt: 'Assembled circuit board with controller modules, connectors, and wiring',
            title: 'Hand soldered control board',
            caption:
              'The components on the control board were soldered by hand at a soldering station.',
          },
          es: {
            alt: 'Placa de circuito montada con módulos controladores, conectores y cables',
            title: 'Placa de control soldada a mano',
            caption:
              'Los componentes de la placa se soldaron a mano con una estación de soldadura.',
          },
        },
      },
      {
        src: '/featured-projects/eira-pressure-sensor-pcb-layout.jpg',
        width: 625,
        height: 245,
        translations: {
          en: {
            alt: 'PCB layout with copper traces and two pressure sensor footprints',
            title: 'Pressure sensor PCB layout',
            caption: 'This section of the circuit board was designed for the pressure sensors.',
          },
          es: {
            alt: 'Diseño de PCB con pistas de cobre y dos huellas para sensores de presión',
            title: 'Diseño de PCB para los sensores de presión',
            caption: 'Esta sección de la placa se diseñó para los sensores de presión del equipo.',
          },
        },
      },
    ],
    translations: {
      en: {
        title: 'EIRA · Low-cost respiratory support prototype, from hardware to app',
        cardTitle: 'EIRA — Real-time respiratory monitoring',
        cardSummary:
          'I built a mobile app to display readings in real time for a respiratory support prototype and wrote firmware with alarms that operated independently of the app.',
        cardStack: 'Flutter · C++ · Embedded systems',
        cardStatus: 'Engineering prototype',
        coverCaption: 'Photo of the EIRA prototype',
        coverAlt: 'Green enclosure with a control panel, a face mask and a breathing tube.',
        role: 'Multidisciplinary team project',
        contributionTitle: 'My contribution',
        contribution:
          'I designed the hardware, firmware, and mobile app for a low-cost respiratory support prototype built with resources available in Colombia during the COVID-19 equipment shortage.',
        overviewTitle: 'The challenge',
        overview:
          'With the borders closed, the device had to be built using tools and components available in Colombia and at the lowest possible cost. Every technical decision had to balance cost, availability, and reliability.',
        details: [
          {
            title: 'My role',
            text: 'I was responsible for the electronics and software from end to end.',
            items: [
              'Hardware and PCB design in EAGLE.',
              'Control firmware in C++ on Teensy. An LCD allowed the pressure applied to the resuscitation bag to be increased or decreased.',
              'An LED and alarm built into the device activated when readings went outside their limits.',
              'A Flutter mobile app displayed the pressure chart and connection status in real time, with several readings per second.',
              'Storage of readings and alarms with Node.js and MySQL.',
            ],
          },
          {
            title: 'Design decisions',
            items: [
              'I chose Teensy as the controller for its processing speed and compatibility with 3.3 V sensors.',
              'Serial communication over USB reduced costs and simplified use. Connecting the phone and opening the app was enough, which avoided adding a screen to each device.',
              'The alarms worked within the device whether or not the app was open. The device’s safety functions operated independently of the app, which served as a visualization layer.',
            ],
            steps: ['Sensors', 'Teensy (C++)', 'USB serial', 'Mobile app', 'Real-time chart'],
          },
          {
            title: 'Multidisciplinary teamwork',
            text: 'The team brought together electronics engineers, physicians, mechanical engineering students, and a PhD in quantum physics, among other specialists. I translated clinical requirements into electronics and software decisions, including what needed to be controlled, which values were critical, and when the device needed to issue an alert.',
          },
          {
            title: 'Result',
            text: 'The prototype displayed sensor readings on the mobile application in real time. Device-level alarms operated independently of the application.',
          },
          {
            title: 'Context',
            link: {
              href: MIT_EMERGENCY_VENTILATOR_URL,
              label:
                'The MIT Emergency Ventilator (E-Vent) was an open design from the same period, driven by the same need.',
            },
          },
        ],
        technologiesTitle: 'Stack',
      },
      es: {
        title: 'EIRA · Prototipo de apoyo respiratorio de bajo coste, del hardware a la app',
        cardTitle: 'EIRA — Monitoreo respiratorio en tiempo real',
        cardSummary:
          'Desarrollé una app móvil para mostrar en tiempo real las lecturas de un prototipo de soporte respiratorio y firmware con alarmas que funcionaban independientemente de la app.',
        cardStack: 'Flutter · C++ · Sistemas embebidos',
        cardStatus: 'Prototipo de ingeniería',
        coverCaption: 'Foto del prototipo EIRA',
        coverAlt: 'Caja verde con panel de control, mascarilla y tubo respiratorio.',
        role: 'Proyecto de equipo multidisciplinario',
        contributionTitle: 'Mi contribución',
        contribution:
          'Diseñé el hardware, el firmware y la app móvil de un prototipo de apoyo respiratorio de bajo coste, creado con recursos disponibles en Colombia durante la escasez de equipos por la pandemia de COVID-19.',
        overviewTitle: 'El reto',
        overview:
          'Con las fronteras cerradas, el equipo debía construirse con herramientas y componentes disponibles en Colombia y con un coste lo más bajo posible. Cada decisión técnica tenía que equilibrar coste, disponibilidad y fiabilidad.',
        details: [
          {
            title: 'Mi aportación',
            text: 'Fui responsable de la parte electrónica y de software, de punta a punta.',
            items: [
              'Hardware y PCB en EAGLE.',
              'Firmware de control en C++ sobre Teensy. Una pantalla LCD permitía aumentar o reducir la presión aplicada al ambú.',
              'Sistema de alarmas (LED y alarma) integrado en el propio equipo, activo cuando los valores salían de sus límites.',
              'App móvil en Flutter que mostraba en tiempo real la gráfica de presión y el estado de conexión, con varias lecturas por segundo.',
              'Persistencia de lecturas y alarmas con Node.js y MySQL.',
            ],
          },
          {
            title: 'Decisiones de diseño',
            items: [
              'Elegí Teensy como controlador por su velocidad de procesamiento y su compatibilidad con sensores de 3.3 V.',
              'La comunicación serial por USB reducía costes y simplificaba el uso, ya que bastaba con conectar el celular y abrir la app. Evitó añadir una pantalla a cada equipo.',
              'Las alarmas funcionaban dentro del equipo, con o sin la app abierta. La app era una capa de visualización y no una dependencia crítica.',
            ],
            steps: [
              'Sensores',
              'Teensy (C++)',
              'Serial USB',
              'App móvil',
              'Gráfica en tiempo real',
            ],
          },
          {
            title: 'Trabajo multidisciplinario',
            text: 'El equipo reunió a ingenieros electrónicos, médicos, estudiantes de ingeniería mecánica y un doctor en física cuántica, entre otras especialidades. Traduje los requisitos clínicos (qué debía poder controlarse, qué valores eran críticos, cuándo debía avisar el equipo) en decisiones de electrónica y software.',
          },
          {
            title: 'Resultado',
            text: 'El prototipo mostraba las lecturas de los sensores en la aplicación móvil en tiempo real. Las alarmas del dispositivo funcionaban de manera independiente de la aplicación.',
          },
          {
            title: 'Contexto',
            link: {
              href: MIT_EMERGENCY_VENTILATOR_URL,
              label:
                'El MIT Emergency Ventilator (E-Vent) fue un diseño abierto de la misma época, motivado por la misma necesidad.',
            },
          },
        ],
        technologiesTitle: 'Stack',
      },
    },
  },
];

export const FEATURED_PROJECTS_TRANSLATIONS = {
  en: {
    title: 'Featured Projects',
    introduction: 'Selected work in frontend architecture, maintainability, and connected systems.',
    viewCaseStudy: 'View case study',
    backToProjects: 'Back to projects',
    projectNavigation: 'Project navigation',
    skipToProject: 'Skip to project content',
    contributionTitle: 'My contribution',
    overviewTitle: 'Project context',
    technologiesTitle: 'Technologies',
    statuses: {
      production: 'Production application',
      prototype: 'Prototype',
      'in-development': 'Prototype in development',
    },
  },
  es: {
    title: 'Proyectos destacados',
    introduction:
      'Una selección de proyectos centrados en arquitectura frontend, mantenibilidad y sistemas conectados.',
    viewCaseStudy: 'Ver caso de estudio',
    backToProjects: 'Volver a proyectos',
    projectNavigation: 'Navegación del proyecto',
    skipToProject: 'Saltar al contenido del proyecto',
    contributionTitle: 'Mi aportación',
    overviewTitle: 'Contexto del proyecto',
    technologiesTitle: 'Tecnologías',
    statuses: {
      production: 'Aplicación en producción',
      prototype: 'Prototipo',
      'in-development': 'Prototipo en desarrollo',
    },
  },
} satisfies Record<
  Language,
  Record<
    | 'title'
    | 'introduction'
    | 'viewCaseStudy'
    | 'backToProjects'
    | 'projectNavigation'
    | 'skipToProject'
    | 'contributionTitle'
    | 'overviewTitle'
    | 'technologiesTitle',
    string
  > & {
    statuses: Record<FeaturedProjectStatus, string>;
  }
>;
