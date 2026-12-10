import { BarChart3, BookOpen, Code2, Database, Download, GraduationCap, Github, Mail, MessageCircle, Network, Quote, Server, Users, Workflow, type LucideIcon } from 'lucide-react';
import profile from '../data/profile.json';
import career from '../data/career.json';
import projects from '../data/projects.json';
import education from '../data/education.json';
import skills from '../data/skills.json';
import certificateData from '../data/certificates.json';
import reviewData from '../data/reviews.json';
import contacts from '../data/contacts.json';
import type { Certificate, Review, Contact } from '../types';
import { assetUrl, resumeExists } from '../lib/assets';
import ProjectCard from '../components/ProjectCard';
import Gallery from '../components/Gallery';

const certificates: Certificate[] = certificateData;
const reviews: Review[] = reviewData;
const skillIcons: Record<string, LucideIcon> = { analysis: Workflow, development: Code2, database: Database, management: Users, administration: Server, soft: Network };

export function Cases() {
  return <section id="cases" className="section section-cases"><div className="container">
    <div className="section-heading"><div><span className="eyebrow">Практика в проектах</span><h2>Задачи. Действия. Результаты.</h2></div><p>Как я применяю анализ<br className="desktop-break" /> и разработку на практике.</p></div>
    <div className="projects-grid">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</div>
  </div></section>;
}

export function Career() {
  return <section id="career" className="section"><div className="container career-layout">
    <div className="career-intro"><span className="eyebrow">Резюме и карьера</span><h2>Мой вектор —<br />IT-аналитика.</h2><p>{career.goal}</p>
      {resumeExists(profile.resume) && <a className="button primary" href={assetUrl(profile.resume)} download><Download size={18} />Скачать резюме PDF</a>}
      <div className="career-note"><BarChart3 size={22} /><span>От понимания потребности<br />до проектирования решения</span></div>
    </div>
    <div className="timeline">{career.items.map(item => <article key={item.title} className="timeline-item"><span className="timeline-dot" /><span className="eyebrow">{item.label}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
  </div></section>;
}

export function Education() {
  return <section id="education" className="section section-muted"><div className="container">
    <div className="section-heading"><div><span className="eyebrow">Образование и сертификаты</span><h2>Основа профессионального роста.</h2></div></div>
    <article className="education-card"><span className="education-icon"><GraduationCap size={34} strokeWidth={1.5} /></span><div><span className="small-label">Высшее образование · {education.status}</span><h3>{education.institution}</h3><p className="education-program">{education.program}</p><p>{education.description}</p></div><BookOpen className="education-watermark" size={100} strokeWidth={.7} aria-hidden="true" /></article>
    {certificates.length > 0 && <div className="certificate-section"><h3>Дипломы и сертификаты</h3><Gallery images={certificates.map(c => ({ src: c.src, alt: [c.title, c.issuer, c.date].filter(Boolean).join(' · ') }))} label="Дипломы и сертификаты" /></div>}
  </div></section>;
}

export function Skills() {
  return <section id="skills" className="section"><div className="container">
    <div className="section-heading"><div><span className="eyebrow">Компетенции</span><h2>Аналитический взгляд.<br />Техническая база.</h2></div><p>Навыки, которые помогают проходить<br className="desktop-break" /> путь от задачи до работающего продукта.</p></div>
    <div className="skills-grid">{skills.map(group => { const Icon = skillIcons[group.id] || Workflow; return <article className="skill-card" key={group.id}><Icon size={25} strokeWidth={1.6} /><h3>{group.title}</h3><ul>{group.items.map(skill => <li key={skill}>{skill}</li>)}</ul></article>; })}</div>
  </div></section>;
}

export function Reviews() {
  return <section id="reviews" className="section section-muted"><div className="container reviews-layout"><div><span className="eyebrow">Отзывы и рекомендации</span><h2>Обратная связь<br />о совместной работе.</h2></div><div className="reviews-content">{reviews.length ? reviews.map(review => <figure className="review-card" key={`${review.author}-${review.text}`}><Quote size={25} /><blockquote>{review.text}</blockquote><figcaption><strong>{review.author}</strong><span>{review.position}</span></figcaption></figure>) : <div className="empty-review"><Quote size={30} strokeWidth={1.3} /><h3>Этот раздел ещё впереди</h3><p>Здесь появятся отзывы преподавателей, наставников и участников совместных проектов.</p><span className="small-label">Отзывы пока не добавлены</span></div>}</div></div></section>;
}

export function Contacts() {
  const links: (Contact & { icon: LucideIcon })[] = [];
  if (contacts.email) links.push({ label: contacts.email, url: `mailto:${contacts.email}`, icon: Mail });
  if (contacts.telegram) links.push({ label: 'Telegram', url: contacts.telegram, icon: MessageCircle });
  if (contacts.github) links.push({ label: 'GitHub', url: contacts.github, icon: Github });
  (contacts.other as Contact[]).forEach(link => links.push({ ...link, icon: Network }));
  return <section id="contacts" className="section contacts-section"><div className="container contacts-layout"><div><span className="eyebrow">Контакты</span><h2>Хорошие решения<br />начинаются с диалога.</h2><p>IT-аналитика, проектирование систем<br className="desktop-break" /> и командная работа — мои направления развития.</p></div><div className="contact-links">{links.length ? links.map(link => <a key={link.url} href={link.url} target={link.url.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer"><link.icon size={21} /><span>{link.label}</span></a>) : <div className="contacts-empty"><Mail size={28} strokeWidth={1.4} /><h3>Контакты скоро появятся</h3><p>Контактные данные пока не добавлены.</p></div>}</div></div></section>;
}
