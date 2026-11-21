import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { useEffect } from 'react'
import type { Project } from '../types/project'
import { ProjectVisual } from './ProjectVisual'

type Props = { project: Project | null; onClose: () => void }

export function ProjectDetails({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="detail-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
          <motion.article
            className="detail-panel"
            initial={{ y: '8%', opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: '5%', opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
          >
            <button className="detail-close" type="button" onClick={onClose} aria-label="Fechar detalhes"><X size={20} /></button>
            <div className="detail-visual"><ProjectVisual project={project} /></div>
            <div className="detail-content">
              <p className="section-kicker">{project.category}</p>
              <h2 id="detail-title">{project.name}</h2>
              <p className="detail-lead">{project.description}</p>
              <div className="detail-columns">
                <div><span>Contexto</span><p>{project.context}</p></div>
                <div><span>Desafio</span><p>{project.problem}</p></div>
                <div><span>Solução</span><p>{project.solution}</p></div>
              </div>
              <div className="detail-meta">
                <div><span>Tecnologias</span><div className="tag-list">{project.technologies.map((item) => <i key={item}>{item}</i>)}</div></div>
                <div><span>Funcionalidades verificadas</span><ul>{project.features.map((item) => <li key={item}>{item}</li>)}</ul></div>
              </div>
              {project.links.map((link) => (
                <a className="detail-link" href={link.url} target="_blank" rel="noreferrer" key={link.url}>{link.label}<ArrowUpRight size={18} /></a>
              ))}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
