import { Boxes, Braces, Database, Orbit, PlugZap, Sparkles, PanelsTopLeft, Workflow, WandSparkles } from 'lucide-react'
import { Reveal } from '../components/Reveal'

const skills = [
  ['Desenvolvimento frontend', PanelsTopLeft],
  ['Desenvolvimento full stack', Braces],
  ['Arquitetura de aplicações', Boxes],
  ['Interfaces e experiências', Orbit],
  ['Integrações e APIs', PlugZap],
  ['Banco de dados', Database],
  ['Inteligência artificial', Sparkles],
  ['Automação', Workflow],
  ['Construção de produtos', WandSparkles],
] as const

export function Skills() {
  return (
    <section className="skills section" id="competencias">
      <Reveal className="skills-heading">
        <p className="section-kicker">Competências</p>
        <h2>Da ideia à<br /><em>experiência completa.</em></h2>
      </Reveal>
      <div className="skill-grid">
        {skills.map(([label, Icon], index) => (
          <Reveal key={label} delay={index * 0.035}>
            <article className="skill-card">
              <Icon size={22} strokeWidth={1.5} />
              <h3>{label}</h3>
              <span>0{index + 1}</span>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
