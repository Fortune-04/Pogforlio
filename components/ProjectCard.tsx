import Link from 'next/link'
import { Project } from '../data/projects'
import PixelScene from './PixelScene'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="panel panel-link group flex flex-col">
      <PixelScene place={project.slug} height={104} className="sky" />
      <div className="p-5 md:p-6 flex-1 flex flex-col">
        <h3 className="font-pixel text-3xl leading-none group-hover:text-coral-dark">{project.name}</h3>
        <p className="mt-3 mb-4">{project.description}</p>
        <p className="mt-auto text-sm font-bold text-soil">{project.tags.join(', ')}</p>
      </div>
    </Link>
  )
}
