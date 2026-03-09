/**
 * Portfolio Data — Single source of truth
 * =========================================
 * Edit ONLY this file to update every section of the portfolio.
 * Sections without data are automatically hidden from the site and navigation.
 */

/* ------------------------------------------------------------------ */
/*  Type definitions                                                   */
/* ------------------------------------------------------------------ */

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  title: string;
  subtitle: string;
  emails: string[];
  phone?: string;
  location: string;
  avatarUrl: string;
  availabilityBadge: string;
  aboutParagraphs: string[];
  resumeSummary: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface SkillCategory {
  icon: string;       // Lucide icon key
  category: string;
  skills: string[];
}

export interface SoftSkill {
  icon: string;
  name: string;
  description: string;
}

export interface Education {
  period: string;
  degree: string;
  field: string;
  institution: string;
  institutionUrl?: string;
  description: string;
  isLatest?: boolean;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  companyUrl?: string;
  description: string;
  isCurrent?: boolean;
}

export interface Publication {
  year: string;
  title: string;
  journal: string;
  authors: string;
  doi?: string;
  url?: string;
  isFirstAuthor: boolean;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  url?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  type?: string;          // Course, Certificate, Specialization
  skills?: string[];
  credentialUrl?: string;
}

export interface SocialLink {
  platform: string;
  icon: string;      // Lucide icon key
  url: string;
  label: string;
}

/* ------------------------------------------------------------------ */
/*  Personal Information                                               */
/* ------------------------------------------------------------------ */

export const personalInfo: PersonalInfo = {
  firstName: "Abdelmoujib",
  lastName: "Bricha",
  title: "Étudiant Ingénieur en Informatique",
  subtitle: "Passionné par le développement web, l'intelligence artificielle et les nouvelles technologies. Toujours en quête de nouveaux défis techniques.",
  emails: ["a.bricha@esisa.ac.ma"],
  phone: undefined,
  location: "Fès, Maroc",
  avatarUrl: "https://avatars.githubusercontent.com/u/264985756?v=4",
  availabilityBadge: "Disponible pour un stage",
  aboutParagraphs: [
    "Étudiant ingénieur à l'ESISA (École Supérieure d'Ingénierie en Sciences Appliquées) à Fès, je me forme aux fondamentaux de l'ingénierie logicielle et des systèmes d'information.",
    "Je m'intéresse particulièrement au développement web moderne (front-end et back-end), aux bases de données, et à la résolution de problèmes algorithmiques.",
    "Curieux et motivé, je cherche constamment à apprendre de nouvelles technologies et à les mettre en pratique à travers des projets concrets.",
    "Mon objectif est de devenir un ingénieur complet capable de concevoir, développer et déployer des solutions logicielles de qualité professionnelle."
  ],
  resumeSummary: "Étudiant ingénieur en informatique à l'ESISA (Fès, Maroc), passionné par le développement web, les algorithmes et les nouvelles technologies. À la recherche d'un stage pour mettre en pratique mes compétences techniques et contribuer à des projets innovants."
};

/* ------------------------------------------------------------------ */
/*  Key Statistics                                                     */
/* ------------------------------------------------------------------ */

export const stats: Stat[] = [
  { label: "Projets réalisés", value: "5+" },
  { label: "Technologies maîtrisées", value: "10+" },
  { label: "Années d'études", value: "2+" },
  { label: "Certificats", value: "3+" },
];

/* ------------------------------------------------------------------ */
/*  Technical Skills                                                   */
/* ------------------------------------------------------------------ */

export const technicalSkills: SkillCategory[] = [
  {
    icon: "code",
    category: "Langages de programmation",
    skills: ["Java", "Python", "C", "JavaScript", "TypeScript", "SQL"],
  },
  {
    icon: "layout",
    category: "Développement Web",
    skills: ["HTML5", "CSS3", "React", "Astro", "Node.js", "Express"],
  },
  {
    icon: "database",
    category: "Bases de données",
    skills: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    icon: "terminal",
    category: "Outils & DevOps",
    skills: ["Git", "GitHub", "VS Code", "Linux", "Docker"],
  },
];

/* ------------------------------------------------------------------ */
/*  Soft Skills (optional — set to [] to hide)                         */
/* ------------------------------------------------------------------ */

export const softSkills: SoftSkill[] = [
  { icon: "users", name: "Travail d'équipe", description: "Collaboration efficace en groupe et communication claire." },
  { icon: "lightbulb", name: "Résolution de problèmes", description: "Approche analytique et méthodique face aux défis techniques." },
  { icon: "clock", name: "Gestion du temps", description: "Organisation rigoureuse et respect des délais." },
  { icon: "rocket", name: "Adaptabilité", description: "Capacité à apprendre rapidement et à s'adapter aux nouvelles situations." },
];

/* ------------------------------------------------------------------ */
/*  Education                                                          */
/* ------------------------------------------------------------------ */

export const education: Education[] = [
  {
    period: "2023 — Présent",
    degree: "Cycle Ingénieur en Informatique",
    field: "Génie Logiciel & Systèmes d'Information",
    institution: "ESISA — École Supérieure d'Ingénierie en Sciences Appliquées",
    institutionUrl: "https://www.esisa.ac.ma",
    description: "Formation d'ingénieur couvrant le développement logiciel, les bases de données, les réseaux, l'algorithmique avancée et la gestion de projets informatiques.",
    isLatest: true,
  },
];

/* ------------------------------------------------------------------ */
/*  Experience (optional — set to [] to hide the section)              */
/* ------------------------------------------------------------------ */

export const experience: Experience[] = [];

/* ------------------------------------------------------------------ */
/*  Publications (optional — set to [] to hide the section)            */
/* ------------------------------------------------------------------ */

export const publications: Publication[] = [];

/* ------------------------------------------------------------------ */
/*  Projects                                                           */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    title: "Portfolio Personnel",
    description: "Site web portfolio moderne construit avec Astro et déployé sur Vercel. Design glassmorphism, thème sombre/clair, chatbot IA intégré, et export CV automatique.",
    tags: ["Astro", "TypeScript", "CSS3", "Vercel"],
    url: "https://github.com/abdelmoujibbr/portfolio",
  },
  {
    title: "Application de Gestion de Tâches",
    description: "Application web CRUD complète pour la gestion de tâches avec authentification utilisateur, filtrage et tri dynamique.",
    tags: ["Java", "MySQL", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Système de Chat en Temps Réel",
    description: "Application de messagerie instantanée avec WebSocket, permettant les conversations en temps réel entre utilisateurs.",
    tags: ["Node.js", "Express", "Socket.io", "MongoDB"],
  },
  {
    title: "Analyseur de Données",
    description: "Script Python pour l'analyse et la visualisation de jeux de données, avec génération de rapports automatiques et graphiques interactifs.",
    tags: ["Python", "Pandas", "Matplotlib", "NumPy"],
  },
  {
    title: "Site E-commerce",
    description: "Plateforme e-commerce responsive avec panier d'achat, système de paiement simulé et gestion des produits.",
    tags: ["React", "Node.js", "MongoDB", "CSS3"],
  },
];

/* ------------------------------------------------------------------ */
/*  Certifications (optional — set to [] to hide the section)          */
/* ------------------------------------------------------------------ */

export const certifications: Certification[] = [];

/* ------------------------------------------------------------------ */
/*  Social Links                                                       */
/* ------------------------------------------------------------------ */

export const socialLinks: SocialLink[] = [
  {
    platform: "GitHub",
    icon: "github",
    url: "https://github.com/abdelmoujibbr",
    label: "GitHub",
  },
  {
    platform: "LinkedIn",
    icon: "linkedin",
    url: "https://www.linkedin.com/in/abdelmoujib-bricha-84b8a5376/",
    label: "LinkedIn",
  },
  {
    platform: "Email",
    icon: "mail",
    url: "mailto:a.bricha@esisa.ac.ma",
    label: "Email",
  },
];

/* ------------------------------------------------------------------ */
/*  Navigation — auto-generated from sections with data                */
/* ------------------------------------------------------------------ */

interface NavItem {
  label: string;
  href: string;
  icon: string;
}

function buildNavItems(): NavItem[] {
  const items: NavItem[] = [];
  items.push({ label: "Accueil", href: "#hero", icon: "home" });
  if (personalInfo.aboutParagraphs.length > 0)
    items.push({ label: "À propos", href: "#about", icon: "user" });
  if (technicalSkills.length > 0)
    items.push({ label: "Compétences", href: "#skills", icon: "cpu" });
  if (education.length > 0)
    items.push({ label: "Éducation", href: "#education", icon: "graduation-cap" });
  if (experience.length > 0)
    items.push({ label: "Expérience", href: "#experience", icon: "briefcase" });
  if (publications.length > 0)
    items.push({ label: "Publications", href: "#publications", icon: "file-text" });
  if (projects.length > 0)
    items.push({ label: "Projets", href: "#projects", icon: "folder" });
  if (certifications.length > 0)
    items.push({ label: "Certifications", href: "#certifications", icon: "award" });
  items.push({ label: "Contact", href: "#contact", icon: "mail" });
  return items;
}

export const navItems = buildNavItems();
