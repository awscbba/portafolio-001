import type { NavItem, Skill, Project, Experience, SocialLink } from '../types';

export const navItems: NavItem[] = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Sobre mí', href: '#about' },
  { label: 'Habilidades', href: '#skills' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Experiencia', href: '#experience' },
  { label: 'Contacto', href: '#contact' },
];

export const skills: Skill[] = [
  { name: 'React', level: 90, category: 'frontend' },
  { name: 'TypeScript', level: 85, category: 'frontend' },
  { name: 'Next.js', level: 80, category: 'frontend' },
  { name: 'Tailwind CSS', level: 88, category: 'frontend' },
  { name: 'Node.js', level: 82, category: 'backend' },
  { name: 'Python', level: 75, category: 'backend' },
  { name: 'PostgreSQL', level: 78, category: 'backend' },
  { name: 'REST APIs', level: 85, category: 'backend' },
  { name: 'Git', level: 90, category: 'tools' },
  { name: 'Docker', level: 70, category: 'tools' },
  { name: 'AWS', level: 65, category: 'tools' },
  { name: 'Figma', level: 72, category: 'tools' },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'Plataforma de comercio electrónico completa con carrito de compras, pagos integrados y panel de administración. Construida con React, Node.js y PostgreSQL.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
  },
  {
    id: 2,
    title: 'Dashboard Analytics',
    description:
      'Panel de análisis de datos en tiempo real con visualizaciones interactivas, reportes exportables y sistema de alertas configurable.',
    tags: ['TypeScript', 'D3.js', 'WebSockets', 'Redis'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
  },
  {
    id: 3,
    title: 'Task Management App',
    description:
      'Aplicación de gestión de tareas con colaboración en tiempo real, tableros Kanban y seguimiento de progreso por equipos.',
    tags: ['Next.js', 'Prisma', 'Socket.io', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
    repoUrl: 'https://github.com',
    featured: false,
  },
  {
    id: 4,
    title: 'API REST Microservices',
    description:
      'Arquitectura de microservicios con autenticación JWT, rate limiting, documentación Swagger y despliegue en contenedores Docker.',
    tags: ['Node.js', 'Docker', 'JWT', 'Swagger'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
    repoUrl: 'https://github.com',
    featured: false,
  },
  {
    id: 5,
    title: 'Portfolio Personal',
    description:
      'Este mismo portafolio — diseñado y desarrollado con React, TypeScript, Framer Motion y un sistema de diseño personalizado.',
    tags: ['React', 'TypeScript', 'Framer Motion', 'Vite'],
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop',
    repoUrl: 'https://github.com',
    featured: false,
  },
  {
    id: 6,
    title: 'Weather App',
    description:
      'Aplicación del clima con geolocalización, pronóstico de 7 días, mapas interactivos y notificaciones push para alertas meteorológicas.',
    tags: ['React Native', 'OpenWeather API', 'Maps'],
    image: 'https://images.unsplash.com/photo-1504608524841-42584120d693?w=600&h=400&fit=crop',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: false,
  },
];

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'Senior Frontend Developer',
    company: 'TechCorp Solutions',
    period: '2022 – Presente',
    description: [
      'Lideré el rediseño completo de la plataforma SaaS principal, mejorando el rendimiento en un 40%.',
      'Implementé un sistema de diseño reutilizable con más de 60 componentes documentados.',
      'Mentoré a un equipo de 4 desarrolladores junior en buenas prácticas de React y TypeScript.',
    ],
    technologies: ['React', 'TypeScript', 'GraphQL', 'AWS'],
  },
  {
    id: 2,
    role: 'Full Stack Developer',
    company: 'StartupXYZ',
    period: '2020 – 2022',
    description: [
      'Desarrollé features end-to-end para una aplicación fintech con más de 50,000 usuarios activos.',
      'Diseñé e implementé una API REST escalable con Node.js y PostgreSQL.',
      'Integré pasarelas de pago (Stripe, PayPal) y sistemas de notificaciones en tiempo real.',
    ],
    technologies: ['Node.js', 'React', 'PostgreSQL', 'Redis'],
  },
  {
    id: 3,
    role: 'Junior Web Developer',
    company: 'Agencia Digital Creativa',
    period: '2018 – 2020',
    description: [
      'Desarrollé más de 20 sitios web responsivos para clientes de distintas industrias.',
      'Colaboré en la migración de aplicaciones legacy a arquitecturas modernas con React.',
      'Optimicé el SEO y rendimiento de sitios existentes, logrando mejoras de hasta 60% en Core Web Vitals.',
    ],
    technologies: ['JavaScript', 'HTML/CSS', 'WordPress', 'PHP'],
  },
];

export const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com', icon: 'github' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
  { name: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
  { name: 'Email', url: 'mailto:hola@portafolio.dev', icon: 'mail' },
];

export const personalInfo = {
  name: 'Alex Walsen',
  role: 'Full Stack Developer',
  tagline: 'Construyo experiencias digitales que importan.',
  bio: 'Soy un desarrollador full stack con más de 6 años de experiencia creando aplicaciones web modernas y escalables. Me apasiona el código limpio, el diseño centrado en el usuario y resolver problemas complejos con soluciones elegantes.',
  location: 'Bolivia 🇧🇴',
  email: 'hola@portafolio.dev',
  availability: true,
};
