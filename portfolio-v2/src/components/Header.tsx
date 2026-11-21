import { Github } from 'lucide-react'

export function Header() {
  return (
    <header className="header">
      <a className="brand" href="#inicio" aria-label="Ygor Meireles, início">
        <span className="brand-mark">Y</span>
        <span>YGOR / MEIRELES</span>
      </a>
      <nav aria-label="Navegação principal">
        <a href="#sobre">Sobre</a>
        <a href="#projetos">Projetos</a>
        <a href="#competencias">Atuação</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="github-button" href="https://github.com/ROGYVED" target="_blank" rel="noreferrer" aria-label="GitHub de Ygor Meireles">
        <Github size={16} />
        <span>GitHub</span>
      </a>
    </header>
  )
}
