import { projects } from '../../data/projects'
import { ProjectCard } from '../../components/ProjectCard'
import PageTop from '../../components/PageTop'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'All projects I have built and shipped.',
}

export default function ProjectsPage() {
  return (
    <>
      <PageTop title="All projects" place={projects[0].slug}>
        <p>A collection of everything I&apos;ve built, from side projects to full products.</p>
      </PageTop>
      <section className="soil">
        <h2 className="sr-only">Project list</h2>
        <div className="wrap py-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map(p => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </>
  )
}
