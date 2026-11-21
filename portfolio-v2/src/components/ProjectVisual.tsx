import type { Project } from '../types/project'

export function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className={`project-visual visual-${project.visual}`} aria-hidden="true">
      {project.image && <img className="project-real-image" src={project.image} alt="" />}
      <div className="visual-grid" />
      <div className="visual-window">
        <div className="visual-topbar">
          <span /><span /><span />
          <i />
        </div>
        <div className="visual-body">
          <div className="visual-sidebar">
            <b /><b /><b /><b />
          </div>
          <div className="visual-stage">
            <div className="stage-orb" />
            <div className="stage-line line-a" />
            <div className="stage-line line-b" />
            <div className="stage-panel"><i /><i /><i /></div>
          </div>
        </div>
      </div>
    </div>
  )
}
