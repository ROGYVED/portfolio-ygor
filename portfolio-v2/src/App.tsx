import { useState } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ProjectDetails } from './components/ProjectDetails'
import { projects } from './data/projects'
import type { Project } from './types/project'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'
import { Contact } from './sections/Contact'
import './styles/global.css'

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects projects={projects} onOpen={setSelectedProject} />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <ProjectDetails project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  )
}
