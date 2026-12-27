import type { Metadata } from 'next'
import PageTop from '../../components/PageTop'
import { profile } from '../../data/profile'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with me.',
}

export default function ContactPage() {
  return (
    <>
      <PageTop title="Get in touch" place="mailbox">
        <p>Have a question or want to work together? Email is the best place to start.</p>
      </PageTop>
      <section className="soil">
        <div className="wrap py-14 grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <a href={`mailto:${profile.email}`} className="panel panel-link p-6 md:p-8">
            <h2 className="font-pixel text-3xl leading-none">Email</h2>
            <p className="mt-3 text-lg md:text-2xl font-bold break-words">{profile.email}</p>
          </a>
          <a
            href={`https://github.com/${profile.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="panel panel-link p-6 md:p-8"
          >
            <h2 className="font-pixel text-3xl leading-none">GitHub</h2>
            <p className="mt-3 text-lg md:text-2xl font-bold break-words">{profile.github}</p>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="panel panel-link p-6 md:p-8"
          >
            <h2 className="font-pixel text-3xl leading-none">LinkedIn</h2>
            <p className="mt-3 text-lg md:text-2xl font-bold break-words">Ali Hussin</p>
          </a>
        </div>
      </section>
    </>
  )
}
