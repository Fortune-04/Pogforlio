import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap py-8 flex flex-wrap items-center justify-center gap-4">
        <div className="flex gap-6">
          <a href={`https://github.com/${profile.github}`} target="_blank" rel="noopener noreferrer" className="link-plain">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link-plain">LinkedIn</a>
          <a href={`mailto:${profile.email}`} className="link-plain">Email</a>
        </div>
      </div>
    </footer>
  )
}
