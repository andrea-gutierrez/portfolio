import { Language } from '../language';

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
    id: 'eira',
    team: 'Dinntec',
    showsImageDataFlow: true,
    technologies: ['Flutter', 'Node.js', 'MySQL', 'C++', 'EAGLE PCB Design'],
    images: [
      {
        src: '/featured-projects/EIRA-mobile-app.jpg',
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
