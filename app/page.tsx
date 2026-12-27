import Hero from '../components/Hero'
import { projects } from '../data/projects'
import { ProjectCard } from '../components/ProjectCard'
import Link from 'next/link'

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="soil">
        <div className="wrap pt-14 pb-24">
          <h2 className="font-pixel text-4xl md:text-5xl leading-none mb-8">My projects</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {projects.map(p => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="bedrock">
        <div className="wrap py-16 md:py-20 grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <h2 className="font-pixel text-4xl md:text-5xl leading-none">Let&apos;s work together</h2>
            <p className="mt-4 max-w-xl text-lg">
              Have a project in mind or just want to chat? I&apos;d love to hear from you.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="key">Get in touch</Link>
            <Link href="/ask" className="key key-plain">Ask Ali</Link>
          </div>
        </div>
      </section>
    </>
  )
}
