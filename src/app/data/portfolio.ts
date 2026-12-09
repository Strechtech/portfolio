// Datos centrales del portafolio. Editar aquí para actualizar contenido en toda la app.
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import {
  faAward,
  faChartColumn,
  faCubes,
  faDatabase,
  faEnvelope,
  faPalette,
  faRocket,
  faServer,
} from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin, faXTwitter } from '@fortawesome/free-brands-svg-icons';

export interface SocialLink {
  label: string;
  icon: IconDefinition;
  url: string;
}

// GitHub profile - usado para integración de proyectos públicos
export const GITHUB_PROFILE = 'Strechtech';
export const GITHUB_PROFILE_URL = 'https://github.com/Strechtech';

// Redes. TODO: reemplazar urls dummy (#) por las reales.
export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', icon: faGithub, url: GITHUB_PROFILE_URL },
  { label: 'LinkedIn', icon: faLinkedin, url: 'https://www.linkedin.com/in/juan-pachacama-429a362b5' },
  { label: 'Email', icon: faEnvelope, url: 'https://mail.google.com/mail/?view=cm&fs=1&to=jpachacamasimbana@gmail.com' },
];

// Stack destacado del hero. `icon` = clase de la fuente devicon. `color` = hex de marca (hover).
export interface StackIcon {
  label: string;
  icon: string;
  color: string;
}

export const HERO_STACK: StackIcon[] = [
  { label: 'Angular', icon: 'devicon-angular-plain', color: '#dd0031' },
  { label: 'React', icon: 'devicon-react-original', color: '#61dafb' },
  { label: 'Next.js', icon: 'devicon-nextjs-plain', color: '#000000' },
  { label: 'TypeScript', icon: 'devicon-typescript-plain', color: '#3178c6' },
  { label: 'Node.js', icon: 'devicon-nodejs-plain', color: '#5fa04e' },
  { label: '.NET', icon: 'devicon-dotnetcore-plain', color: '#512bd4' },
  { label: 'Python', icon: 'devicon-python-plain', color: '#3776ab' },
];

export interface SkillGroup {
  category: string;
  icon: IconDefinition;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    icon: faPalette,
    items: ['React.js', 'Angular', 'Next.js', 'React Native (Expo)', 'TypeScript', 'Tailwind CSS', 'DaisyUI', 'Figma'],
  },
  {
    category: 'Backend',
    icon: faServer,
    items: ['Python', 'Node.js', 'C#', '.NET', 'Flask', 'REST APIs', 'Authentication', 'Database Integration'],
  },
  {
    category: 'Databases',
    icon: faDatabase,
    items: ['SQL Server', 'Oracle', 'MySQL', 'Query Optimization', 'PostGIS', 'Dynamic Queries', 'Cloud SQL'],
  },
  {
    category: 'Cloud & DevOps',
    icon: faRocket,
    items: ['AWS (EC2, Lambda, S3)', 'Google Cloud Platform (GCP)', 'Docker', 'Git', 'CI/CD', 'Firebase', 'Supabase', 'N8N'],
  },
  {
    category: 'Blockchain',
    icon: faCubes,
    items: ['Solidity', 'Ethereum', 'Web3.js', 'Smart Contracts', 'IPFS'],
  },
  {
    category: 'Data',
    icon: faChartColumn,
    items: ['SQL Analytics', 'Python', 'Apache Spark', 'Databricks'],
  },
];

export interface Project {
  name: string;
  description: string;
  tags: string[];
  image?: string; // imagen del proyecto
  url?: string; // demo / sitio
  repo?: string; // repositorio
}

// TODO: reemplazar imágenes con capturas reales de tus proyectos.
export const PROJECTS: Project[] = [
  {
    name: 'Geoportal Institucional - VLIRUOS',
    description:
      'Optimización de renderizado de componentes geoespaciales. Reducción de tiempo de carga de 5s → 1.2s mediante lazy loading, memoización y gestión eficiente de estados en Mapbox.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f5ae4e8e90f?w=600&h=400&fit=crop',
    tags: ['Angular', 'TypeScript', 'Tailwind CSS', 'Nest.js', 'Mapbox'],
  },
  {
    name: 'API REST + Autenticación',
    description:
      'Backend robusto con autenticación JWT, consultas dinámicas, validación de entrada y control de acceso. Testing con Postman en escenarios multi-usuario.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d440a150?w=600&h=400&fit=crop',
    tags: ['MongoDB', 'Node.js', 'Docker', 'TypeScript', 'Nest.js'],
  },
  {
    name: 'Smart Contract dApp Agrícola',
    description:
      'Plataforma Web3 para trazabilidad inmutable de cosechas en la Amazonía ecuatoriana. Contratos en Ethereum (testnet Sepolia), almacenamiento descentralizado en IPFS e interfaz amigable para usuarios sin experiencia en blockchain.',
    image: 'https://images.unsplash.com/photo-1639762681033-6461854556c7?w=600&h=400&fit=crop',
    tags: ['Solidity', 'Web3.js', 'IPFS', 'React', 'Vite', 'Tailwind CSS'],
  },
  {
    name: 'Cacao_crops',
    description:
      'Plataforma institucional con agentes IA (OpenAI API) para análisis y síntesis de reportes de calidad de parcelas. Stack: React + Vite, Supabase, Cloudflare Workers, Python (análisis de datos a escala).',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
    tags: ['React', 'Vite', 'Tailwind CSS', 'OpenAI', 'Supabase', 'Cloudflare', 'Python'],
  },
  {
    name: 'Pawly',
    description: '[Demo público - descripción por definir]',
    image: 'https://images.unsplash.com/photo-1512941691920-25bda36dc643?w=600&h=400&fit=crop',
    tags: ['Demo', 'Proyecto Público', 'Mobile'],
    url: '#',
    repo: '#',
  },
  {
    name: 'KIRU Analytics',
    description: '[En desarrollo - descripción por definir]',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    tags: ['Desarrollo', 'Analytics', 'Privado'],
  },
];

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  url?: string;
}


export const CERTIFICATIONS: Certification[] = [
  { name: 'Angular de cero a experto', issuer: 'Udemy', year: '2025', url: 'https://www.udemy.com/certificate/UC-aaddb287-fea9-4095-abe7-cde64a8cbc89/' },
  { name: 'Master en APIs RESTful con Node.js', issuer: 'Udemy', year: '2026', url: 'https://www.udemy.com/certificate/UC-2747e31d-8e8d-4b9f-a25b-e97fa9f6af16/' },
  { name: 'Master en Automatización con NBN', issuer: 'Udemy', year: '2026', url: 'https://www.udemy.com/certificate/UC-3327abcf-11eb-4cbb-858b-b163e5a49801/' },
  { name: 'C# Fundamental', issuer: 'Microsoft', year: '2025' },
  { name: 'Claude Code 101', issuer: 'Anthropic', year: '2025' },
  { name: 'APIs con Python', issuer: 'Udemy', year: '2025' },
  { name: 'NestJS - Construir APIs Escalables', issuer: 'Udemy', year: '2025' },
  { name: 'Express.js y Node.js Avanzado', issuer: 'Udemy', year: '2025' },
  { name: 'Oracle Database Fundamentals', issuer: 'Oracle', year: '2024' },
  { name: 'Data Analytics with AI', issuer: 'Sololearn', year: '2025' },
  { name: 'Generative AI in Practice', issuer: 'Sololearn', year: '2025'},
  { name: 'Smart Contract y Blockchain', issuer: 'Udemy', year: '2024' },
  { name: 'Databricks & Apache Spark para Big Data', issuer: 'Udemy', year: '2024', url: 'https://www.udemy.com/certificate/UC-3323faf5-de2f-44d9-9295-5e244eda590f/'},
  { name: 'SQL Aplicado al Análisis de Datos', issuer: 'CEC-EPN', year: '2024'},
  { name: 'Despliegue de Modelos ML', issuer: 'Sociedad Ecuatoriana de Estadística', year: '2023' },
];

export const CERT_ICON = faAward;

export interface SearchEntry {
  label: string;
  route: string;
  fragment?: string;
  keywords: string;
}

// Índice de búsqueda usado por el searchbar del navbar.
// Secciones + cada skill apuntando a su página.
const SECTION_ENTRIES: SearchEntry[] = [
  { label: 'Inicio', route: '/', keywords: 'inicio home hero presentacion' },
  { label: 'Resumen', route: '/about', keywords: 'resumen about sobre mi perfil que hago optimizar renderizado negocio capacitacion' },
  { label: 'Skills', route: '/skills', keywords: 'skills habilidades tecnologias stack' },
  { label: 'Proyectos', route: '/proyectos', keywords: 'proyectos projects trabajos portafolio demos' },
  { label: 'Certificaciones', route: '/certificaciones', keywords: 'certificaciones certificados cursos credenciales' },
];

const SKILL_ENTRIES: SearchEntry[] = SKILL_GROUPS.flatMap((g) =>
  g.items.map((item) => ({
    label: item,
    route: '/skills',
    fragment: g.category.toLowerCase(),
    keywords: `${item} ${g.category}`.toLowerCase(),
  }))
);

const PROJECT_ENTRIES: SearchEntry[] = PROJECTS.map((p) => ({
  label: p.name,
  route: '/proyectos',
  keywords: `${p.name} ${p.tags.join(' ')}`.toLowerCase(),
}));

export const SEARCH_INDEX: SearchEntry[] = [
  ...SECTION_ENTRIES,
  ...SKILL_ENTRIES,
  ...PROJECT_ENTRIES,
];
