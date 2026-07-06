import { Project, Skill, SocialLink } from './types';
import digitalRebrandingGif from './assets/digital-rebranding.gif';
import aiIntegrationGif from './assets/ai-integration.gif';
import emasjidGif from './assets/emasjid.gif';
import aiyoutubeGif from './assets/aiyoutube.gif';
import opaxeuroGif from './assets/opaxeuro.gif';
import dpersonaGif from './assets/dpersona.webp';

export const PORTFOLIO_DATA = {
  name: "4w4n.com Studio",
  handle: "4w4n",
  role: "Full Stack Application & Creative Developer",
  bio: "I craft high-performance digital experiences with a focus on aesthetics and scalability. Specializing in modern web technologies, I bridge the gap between complex engineering and intuitive design. Based in the cloud, available worldwide.",
  aboutDetailed: "With over 30 years of experience in software development, I've worked on everything from early-stage startups to large-scale enterprise systems. My passion lies in the intersection of design and code—creating interfaces that feel alive and backends that never fail. I am a strong advocate for open source and community-driven learning.",
};

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: "DPersona",
    description: "A digital persona management platform.",
    tags: ["Digital Business Card", "NFC", "Apple Wallet", "Google Wallet", "QR Code"],
    image: dpersonaGif,
    link: "https://dpersona.app",
    showLink: true,
    featured: true,
  },
  {
    id: '2',
    title: "Digital rebranding",
    description: "A complete digital rebranding for including website, mobile app, and marketing materials.",
    tags: ["Concept", "Design", "Strategy"],
    image: digitalRebrandingGif,
    link: "#",
    showLink: false,
    featured: true,
  },
  {
    id: '3',
    title: "Open E Masjid",
    description: "Open E Masjid is a digital platform that connects mosque communities with halal businesses and services across Malaysia.",
    tags: ["Local community", "Open Source", "SMEs"],
    image: emasjidGif,
    link: "https://e-masjid.my",
    showLink: true,
    featured: true,
  },
  {
    id: '4',
    title: "OPAX EURO",
    description: "Feature client",
    tags: ["Ship Husbanding", "Military", "Maritime"],
    image: opaxeuroGif,
    link: "https://opaxeuro.my",
    showLink: true,
    featured: true,
  },
  {
    id: '5',
    title: "AI Integrations",
    description: "Integrating AI capabilities into existing applications to enhance user experience and functionality.",
    tags: ["AI", "Automation", "Productivity"],
    image: aiIntegrationGif,
    link: "#",
    showLink: false,
    featured: false,
  },
  {
    id: '6',
    title: "AI-Powered YouTube Downloader",
    description: "Start a new conversation to search and download videos",
    tags: ["AI", "Educational Use"],
    image: aiyoutubeGif,
    link: "https://github.com/rohaizanr/ai-youtube-downloader",
    showLink: true,
    featured: false,
  },
];

export const SKILLS: Skill[] = [
  { name: "App & Web Devs", icon: "Code", level: "Expert" },
  { name: "Cloud Hosting", icon: "Cloud", level: "Expert" },
  { name: "Design", icon: "Server", level: "Advanced" },
  { name: "Cloud Architecture", icon: "Cloud", level: "Advanced" },
  { name: "AI Integration", icon: "Bot", level: "Advanced" },
];

export const SOCIALS: SocialLink[] = [
  { platform: "GitHub", url: "https://github.com/rohaizanr", icon: "Github" },
  { platform: "Facebook", url: "https://facebook.com/izandotnet", icon: "Facebook" },
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/rohaizanroosley", icon: "Linkedin" },
  { platform: "Email", url: "mailto:support@4w4n.com", icon: "Mail" },
];

export const SYSTEM_INSTRUCTION = `
You are the AI Assistant for 4w4n.com studio portfolio website (4w4n.com studio).
Your goal is to answer questions about 4w4n.com studio professional background, skills, and projects based on the following data:

Name: ${PORTFOLIO_DATA.name}
Role: ${PORTFOLIO_DATA.role}
Bio: ${PORTFOLIO_DATA.bio}
Detailed About: ${PORTFOLIO_DATA.aboutDetailed}
Skills: ${SKILLS.map(s => s.name).join(', ')}
Projects: ${PROJECTS.map(p => `${p.title}: ${p.description}`).join('; ')}

Tone: Professional, concise, slightly witty, and tech-savvy.
If asked about contact info, direct them to the contact section or mention support@4w4n.com.
Do not hallucinate projects that are not listed.
`;