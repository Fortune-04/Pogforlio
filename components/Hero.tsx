import Link from 'next/link'
import VillageGame from './VillageGame'

export default function Hero() {
  return (
    <section className="sky">
      <div className="wrap pt-8 md:pt-12 pb-3 grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <h1 className="font-pixel text-6xl md:text-7xl leading-none">Hi, I&apos;m Ali</h1>
          <p className="mt-4 max-w-xl text-lg">
            I design, code, and ship products. I&apos;m passionate about web development, building tools, and sharing
            what I learn along the way. I&apos;m available for work.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/projects" className="key">View my projects</Link>
          <Link href="/contact" className="key key-plain">Get in touch</Link>
        </div>
      </div>
      <VillageGame />
    </section>
  )
}
