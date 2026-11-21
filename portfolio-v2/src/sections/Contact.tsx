import { ArrowUpRight, Github, MessageCircle } from 'lucide-react'
import { Reveal } from '../components/Reveal'

export function Contact() {
  return (
    <section className="contact section" id="contato">
      <div className="contact-glow" aria-hidden="true" />
      <Reveal className="contact-content">
        <p className="section-kicker">Contato</p>
        <h2>Vamos criar algo<br /><em>extraordinário.</em></h2>
        <div className="contact-links">
          <a href="https://wa.me/5579991009652?text=Ol%C3%A1%2C%20Ygor!%20Conheci%20seu%20portf%C3%B3lio%20e%20quero%20conversar%20sobre%20um%20projeto." target="_blank" rel="noreferrer">
            <MessageCircle size={20} /><span>Conversar pelo WhatsApp</span><ArrowUpRight size={18} />
          </a>
          <a href="https://github.com/ROGYVED" target="_blank" rel="noreferrer">
            <Github size={20} /><span>Explorar no GitHub</span><ArrowUpRight size={18} />
          </a>
        </div>
      </Reveal>
    </section>
  )
}
