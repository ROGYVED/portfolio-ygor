export type ProjectLink = {
  label: string
  url: string
}

export type Project = {
  id: string
  name: string
  category: string
  description: string
  context: string
  problem: string
  solution: string
  features: string[]
  technologies: string[]
  links: ProjectLink[]
  accent: 'blue' | 'cyan' | 'violet'
  visual: 'studio' | 'desk' | 'insight' | 'office' | 'energy' | 'finance' | 'vault' | 'intranet'
  image?: string
}
