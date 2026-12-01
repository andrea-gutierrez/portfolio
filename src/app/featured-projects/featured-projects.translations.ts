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
  readonly text: string;
  readonly steps?: readonly string[];
  readonly link?: {
    readonly href: string;
    readonly label: string;
  };
}

interface FeaturedProjectTranslation {
  readonly title: string;
  readonly status: string;
  readonly role: string;
  readonly overview: string;
  readonly details: readonly FeaturedProjectDetail[];
}

interface FeaturedProject {
  readonly id: string;
  readonly team: string;
  readonly technologies?: readonly string[];
  readonly images?: readonly FeaturedProjectImage[];
  readonly showsImageDataFlow?: boolean;
  readonly translations: Record<Language, FeaturedProjectTranslation>;
}

const MIT_EMERGENCY_VENTILATOR_URL = 'https://emergency-vent.mit.edu/';

export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    id: SVELTE_FORMS_PROJECT_ID,
    team: 'SoftwareOne Global',
    translations: {
      en: {
        title: 'How I unified forms in a Svelte application',
        status: 'Production application',
        role: 'Software Engineer',
        overview:
          'Different parts of the application copied form code and implemented the same validation rules in different ways. I built reusable components to make fields look consistent and give forms a shared set of validation rules.',
        details: [
          {
            title: 'Shared form design and validation',
            text: 'I centralized how fields were presented and how common rules were implemented. Each form could use the rules its fields required. I added unit tests for shared validation and integration tests to verify how it worked within forms.',
          },
          {
            title: 'Gradual rollout',
            text: 'I introduced the shared components in new features and migrated existing forms as their features needed changes. This let the team adopt the components while continuing to deliver updates to the production application.',
          },
          {
            title: 'What changed',
            text: 'Forms that adopted the components had a consistent appearance and reused tested validation rules. Common rules could be updated and tested in one place, reducing repeated implementation, maintenance, and testing work. I later took on code ownership responsibilities and reviewed code alongside the project lead.',
          },
        ],
      },
      es: {
        title: 'Cómo unifiqué los formularios en una aplicación Svelte',
        status: 'Aplicación en producción',
        role: 'Ingeniera de Software',
        overview:
          'Distintas funcionalidades copiaban código de formularios e implementaban las mismas reglas de maneras diferentes. Creé componentes reutilizables para unificar la presentación de los campos y centralizar las validaciones comunes.',
        details: [
          {
            title: 'Presentación y validación compartidas',
            text: 'Centralicé la presentación de los campos y la implementación de las reglas comunes. Cada formulario podía usar las reglas que requerían sus campos. Añadí pruebas unitarias para verificar las validaciones compartidas y pruebas de integración para comprobar cómo funcionaban dentro de los formularios.',
          },
          {
            title: 'Migración gradual',
            text: 'Introduje los componentes compartidos en funcionalidades nuevas y migré los formularios existentes cuando surgían cambios en sus respectivas funcionalidades. Así, el equipo pudo adoptar los componentes mientras seguía entregando cambios en una aplicación en producción.',
          },
          {
            title: 'Qué cambió',
            text: 'Los formularios migrados ganaron consistencia visual y reutilizaron validaciones ya probadas. Las reglas comunes podían actualizarse y probarse en un solo lugar, lo que redujo el trabajo repetido de implementación, mantenimiento y pruebas. Más adelante asumí responsabilidades de code owner y revisé código junto con el líder del proyecto.',
          },
        ],
      },
    },
  },
  {
    id: 'eira',
    team: 'Dinntec',
    showsImageDataFlow: true,
    technologies: ['Flutter', 'Node.js', 'MySQL', 'C++', 'EAGLE PCB Design'],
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
    ],
    translations: {
      en: {
        title: 'EIRA · Real-Time Respiratory Monitoring',
        status: 'Prototype',
        role: 'Team project',
        overview:
          'I built the Flutter app for EIRA, a respiratory support prototype, to turn sensor readings into charts that updated in real time.',
        details: [
          {
            title: 'My contribution',
            text: 'I helped integrate the hardware and software so the app could receive sensor readings. The interface showed when the device was connected and plotted how pressure changed over time.',
            steps: ['Device sensors', 'Mobile app', 'Real-time charts'],
          },
          {
            title: 'Backend and data storage',
            text: 'The project used Node.js for the backend and MySQL to store sensor readings and alarms.',
          },
          {
            title: 'Engineering to help people',
            text: 'When respiratory equipment was in short supply during COVID-19, the Dinntec team developed EIRA to explore another way to help people who needed breathing support. The prototype brought electronics and software together around that urgent need.',
            link: {
              href: MIT_EMERGENCY_VENTILATOR_URL,
              label: 'MIT Emergency Ventilator (E-Vent), an open design from the same period',
            },
          },
        ],
      },
      es: {
        title: 'EIRA · Monitorización respiratoria en tiempo real',
        status: 'Prototipo',
        role: 'Proyecto de equipo',
        overview:
          'Desarrollé con Flutter la aplicación móvil de EIRA, un prototipo de apoyo respiratorio. La app mostraba las lecturas de sus sensores en gráficos que se actualizaban en tiempo real.',
        details: [
          {
            title: 'Mi contribución',
            text: 'Participé en la integración del hardware y el software para que la aplicación recibiera las lecturas de los sensores. La interfaz indicaba si el equipo estaba conectado y mostraba cómo variaba la presión a lo largo del tiempo.',
            steps: ['Sensores del equipo', 'Aplicación móvil', 'Gráficos en tiempo real'],
          },
          {
            title: 'Backend y almacenamiento de datos',
            text: 'El proyecto usó Node.js en el backend y MySQL para almacenar las lecturas de los sensores y las alarmas.',
          },
          {
            title: 'Ingeniería al servicio de las personas',
            text: 'Ante la escasez de equipos respiratorios durante la pandemia de COVID-19, el equipo de Dinntec desarrolló EIRA para explorar una alternativa de apoyo para quienes tenían dificultades para respirar. El prototipo reunió electrónica y software para responder a esa necesidad urgente.',
            link: {
              href: MIT_EMERGENCY_VENTILATOR_URL,
              label:
                'MIT Emergency Ventilator (E-Vent), un diseño abierto de la misma época (en inglés)',
            },
          },
        ],
      },
    },
  },
  {
    id: 'smart-glass',
    team: 'ColKoLabs',
    technologies: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'FastAPI',
      'PostgreSQL',
      'YOLOv11',
      'OCR',
    ],
    translations: {
      en: {
        title: 'Smart Glass Construction Monitor',
        status: 'In development',
        role: 'Frontend contributor',
        overview:
          'An IoT platform designed to automate measurement capture and centralize data from construction sites.',
        details: [
          {
            title: 'Frontend contribution',
            text: 'I build dashboards in Next.js, React, and TypeScript to manage connected devices and monitor readings. I integrate the dashboards with backend services that handle device and measurement data.',
          },
          {
            title: 'How readings are captured',
            text: 'A Raspberry Pi captures images, YOLOv11 detects the instruments, and optical character recognition (OCR) extracts the readings.',
          },
        ],
      },
      es: {
        title: 'Smart Glass Construction Monitor',
        status: 'En desarrollo',
        role: 'Colaboradora frontend',
        overview:
          'Plataforma IoT diseñada para automatizar la captura de mediciones y centralizar los datos de las obras de construcción.',
        details: [
          {
            title: 'Contribución frontend',
            text: 'Desarrollo paneles con Next.js, React y TypeScript para gestionar dispositivos conectados y monitorear sus mediciones. Integro los paneles con los servicios backend que gestionan los datos de los dispositivos y sus mediciones.',
          },
          {
            title: 'Cómo se obtienen las mediciones',
            text: 'Una Raspberry Pi captura imágenes, YOLOv11 detecta los instrumentos y el reconocimiento óptico de caracteres (OCR) extrae las lecturas.',
          },
        ],
      },
    },
  },
];

export const FEATURED_PROJECTS_TRANSLATIONS = {
  en: {
    title: 'Featured projects',
    technologiesTitle: 'Technologies',
    caseStudyLabel: 'View case study',
  },
  es: {
    title: 'Proyectos destacados',
    technologiesTitle: 'Tecnologías',
    caseStudyLabel: 'Ver caso de estudio',
  },
} satisfies Record<Language, Record<'title' | 'technologiesTitle' | 'caseStudyLabel', string>>;
