import { BarChart3, Calculator, ChevronDown, FileImage, Github, Layers, ListChecks, ShoppingBasket, Wallet, type LucideIcon } from 'lucide-react';
import type { Project } from '../types';
import Gallery from './Gallery';

const projectFlows: Record<string, [LucideIcon, string, string][]> = {
  'teach-say-no': [
    [ListChecks, 'Анкетирование', '30 вопросов'],
    [Layers, 'Обработка данных', 'Веб-система'],
    [BarChart3, 'Результаты', 'Рекомендации'],
  ],
  'receipt-calculator': [
    [ShoppingBasket, 'Товары', 'Список покупок'],
    [Calculator, 'Расчёт стоимости', 'Автоматически'],
    [Wallet, 'Итог', 'Три валюты'],
  ],
};

export default function ProjectCard({ project }: { project: Project }) {
  const flow = projectFlows[project.id];
  return <article className="project-card">
    <div className={`project-visual visual-${project.id}`} aria-label="Концептуальная схема проекта">
      {flow ? <>
        <div className="flow-diagram">
          {flow.map(([Icon, title, subtitle], index) => (
            <div className={`flow-node${index === 1 ? ' flow-central' : ''}`} key={title}>
              <Icon aria-hidden="true" /><span>{title}</span><small>{subtitle}</small>
            </div>
          ))}
        </div>
        <span className="visual-caption">Концептуальная схема · не скриншот</span>
      </> : <div className="project-symbol"><Layers size={54} strokeWidth={1.25} aria-hidden="true" /><span>{project.category}</span></div>}
    </div>
    <div className="project-content">
      <div className="project-meta"><span>{project.category}</span>{project.id === 'teach-say-no' && <span className="small-label">Командный проект</span>}</div>
      <h3>{project.title}</h3><p>{project.summary}</p>
      <p className="project-role">{project.role}</p>
      <div className="tags">{project.technologies.map(technology => <span key={technology}>{technology}</span>)}</div>
      {project.plannedTechnologies.length > 0 && <p className="planned">Планируемая интеграция: {project.plannedTechnologies.join(', ')}</p>}
      <details className="case-details">
        <summary>Подробнее о кейсе<ChevronDown size={18} /></summary>
        <div className="case-body">
          {([['Ситуация', project.situation], ['Задача', project.task], ['Действия', project.actions], ['Результат', project.result]]).map(([title, text]) => <div className="case-part" key={title}><h4>{title}</h4><p>{text}</p></div>)}
          <div className="case-part"><h4>Мои навыки</h4><ul>{project.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></div>
          <div className="case-part"><h4>Скриншоты проекта</h4>
            {project.screenshots.length ? <Gallery images={project.screenshots} label={`Скриншоты: ${project.title}`} /> : <div className="media-empty"><FileImage size={25} /><p>Скриншоты пока не добавлены.</p></div>}
          </div>
          {project.repository && <a className="button secondary" href={project.repository} target="_blank" rel="noopener noreferrer"><Github size={18} />Репозиторий GitHub</a>}
        </div>
      </details>
    </div>
  </article>;
}
