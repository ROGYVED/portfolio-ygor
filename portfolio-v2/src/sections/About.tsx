import { Reveal } from '../components/Reveal'

export function About() {
  return (
    <section className="about section" id="sobre">
      <Reveal className="about-heading">
        <p className="section-kicker">Sobre</p>
        <h2>Mais do que desenvolver interfaces. <em>Construir experiências.</em></h2>
      </Reveal>
      <Reveal className="about-copy" delay={0.12}>
        <p>Atuo da concepção à execução de produtos digitais, transformando ideias e necessidades reais em soluções tecnológicas funcionais.</p>
        <p>Trabalho com desenvolvimento, arquitetura, integrações, experiências de usuário e inteligência artificial.</p>
      </Reveal>
      <div className="about-orbit" aria-hidden="true">
        <div className="orbit-ring ring-a" />
        <div className="orbit-ring ring-b" />
        <span />
      </div>
    </section>
  )
}
