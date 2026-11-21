import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import portrait from '../assets/ygor-meireles.png'
import { useReducedMotion } from '../hooks/useReducedMotion'

export function Hero() {
  const reduced = useReducedMotion()

  return (
    <section className="hero" id="inicio">
      <div className="hero-atmosphere" aria-hidden="true">
        <div className="light-beam beam-one" />
        <div className="light-beam beam-two" />
        <div className="noise" />
      </div>
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.15 }}>
        <p className="hero-kicker"><span /> Interface · Produto · Tecnologia</p>
        <h1><span>Ygor</span><strong>Meireles</strong></h1>
        <p className="hero-tagline">Transformo ideias em<br /><em>experiências digitais.</em></p>
        <a className="hero-cta" href="#projetos">Explorar projetos <ArrowDown size={18} /></a>
      </motion.div>
      <motion.div className="hero-portrait" initial={{ opacity: 0, x: 42, scale: 0.96 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 1.25, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>
        <div className="portrait-aura" />
        <div className="portrait-frame">
          <img src={portrait} alt="Retrato de Ygor Meireles" />
          <div className="portrait-glass" />
          <div className="portrait-scan" />
        </div>
        <motion.a
          className="portrait-status"
          href="#contato"
          animate={reduced ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="status-dot" />
          <div><small>Disponível para</small><strong>novos projetos</strong></div>
          <ArrowUpRight size={16} />
        </motion.a>
      </motion.div>
      <div className="hero-index" aria-hidden="true"><span>PORTFOLIO</span><i /></div>
    </section>
  )
}
