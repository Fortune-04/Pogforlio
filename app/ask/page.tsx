import type { Metadata } from 'next'
import AskChat from '../../components/AskChat'
import PageTop from '../../components/PageTop'

export const metadata: Metadata = {
  title: 'Ask Ali',
  description: 'Ask about Ali’s projects, skills, and availability.',
}

export default function AskPage() {
  return (
    <>
      <PageTop title="Ask Ali" place="ask">
        <p>Ask about my projects, skills, or availability. Replies are automated, based on what’s on this site.</p>
      </PageTop>
      <section className="soil">
        <div className="wrap py-14 max-w-4xl">
          <AskChat />
        </div>
      </section>
    </>
  )
}
