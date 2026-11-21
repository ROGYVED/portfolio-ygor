import { ArrowUpRight, Plus } from 'lucide-react'
import type { Project } from '../types/project'
import { ProjectVisual } from '../components/ProjectVisual'
import { Reveal } from '../components/Reveal'

type Props = { projects: Project[]; onOpen: (project: Project) => void }

export function Projects({ projects, onOpen }: Props) {
  return (
    <section className="projects section" id="projetos">
      <Reveal className="projects-heading">
        <p className="section-kicker">Projetos selecionados</p>
        <h2>Produtos construídos para<br /><em>serem vividos.</em></h2>
      </Reveal>
      <div className="project-list">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={Math.min(index * 0.04, 0.16)}>
            <article className="project-row">
              <button type="button" className="project-open" onClick={() => onOpen(project)} aria-label={`Abrir detalhes de ${project.name}`}>
                <div className="project-row-copy">
                  <div className="project-category"><span>{project.category}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tech">{project.technologies.slice(0, 3).map((item) => <span key={item}>{item}</span>)}</div>
                </div>
                <div className="project-preview"><ProjectVisual project={project} /></div>
                <div className="project-action"><Plus size={20} /><ArrowUpRight className="project-arrow" size={18} /></div>
              </button>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
