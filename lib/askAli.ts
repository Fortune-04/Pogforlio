import { faqs, profile, skills } from '../data/profile'
import { projects, type Project } from '../data/projects'

export interface Reply {
  text: string
  links?: { href: string; label: string }[]
}

export const suggestedQuestions = [
  'Who are you?',
  'What have you built?',
  'What technologies do you use?',
  'What’s your work experience?',
  'Where did you study?',
  'Are you available for work?'
]

const contactLink = { href: '/contact', label: 'Contact me' }

function normalize(text: string) {
  const words = text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
  return ` ${words} `.replace(/ (next|node) js /g, ' $1js ')
}

function list(items: string[]) {
  if (items.length < 3) return items.join(' and ')
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`
}

const projectLink = (p: Project) => ({ href: `/projects/${p.slug}`, label: p.name })

/** Answers a visitor's question using only the site's own data. */
export function askAli(question: string): Reply {
  const q = normalize(question)
  const mentions = (...phrases: string[]) => phrases.some(p => q.includes(normalize(p)))

  const faq = faqs.find(f => mentions(...f.keywords))
  if (faq) return { text: faq.answer }

  const named = projects.filter(p => mentions(p.name))
  if (named.length) {
    return {
      text: named.map(p => `${p.name}: ${p.description} Tags: ${p.tags.join(', ')}.`).join('\n\n'),
      links: named.map(projectLink)
    }
  }

  if (mentions('are you real', 'are you human', 'are you a bot', 'are you a chatbot', 'are you an ai', 'are you ai')) {
    return {
      text: `This is an automated chat that answers from the information on this site. To talk to the real ${profile.name}, use the contact page.`,
      links: [contactLink]
    }
  }

  const tags = [...new Set(projects.flatMap(p => p.tags))]
  const askedTags = tags.filter(t => mentions(t))
  if (askedTags.length) {
    const matches = projects.filter(p => p.tags.some(t => askedTags.includes(t)))
    return {
      text: `Here’s what I’ve built related to ${list(askedTags)}:\n\n${matches.map(p => `${p.name}: ${p.description}`).join('\n\n')}`,
      links: matches.map(projectLink)
    }
  }

  const askedSkills = skills.filter(s => (s === 'Go' ? mentions('golang', 'know go', 'use go') : mentions(s)))
  if (askedSkills.length) {
    return { text: `Yes, ${list(askedSkills)} ${askedSkills.length > 1 ? 'are' : 'is'} part of my skill set. Ask me about my work experience to see where I’ve worked.` }
  }

  if (mentions('contact', 'email', 'reach', 'get in touch', 'github', 'linkedin', 'message you')) {
    return {
      text: `Email me at ${profile.email}, find me on GitHub as ${profile.github}, or connect on LinkedIn: ${profile.linkedin}`,
      links: [contactLink]
    }
  }

  if (mentions('available', 'availability', 'hire', 'hiring', 'freelance', 'work with you', 'work together', 'open to work')) {
    return { text: profile.availability, links: [contactLink] }
  }

  if (mentions('skill', 'skills', 'tech', 'stack', 'technology', 'technologies', 'tools', 'programming languages', 'good at')) {
    return { text: `Professionally I specialise in Java, Go, Oracle PL/SQL, and Microsoft Azure. My projects cover ${list(tags)}.` }
  }

  if (mentions('project', 'projects', 'built', 'build', 'made', 'portfolio', 'shipped', 'working on')) {
    return {
      text: `I’ve built ${list(projects.map(p => p.name))}. Ask me about any of them.`,
      links: projects.map(projectLink)
    }
  }

  if (mentions('who are you', 'who is ali', 'about you', 'about yourself', 'about ali', 'introduce yourself', 'your name', 'what do you do', 'what does ali do')) {
    return { text: `I’m ${profile.name}. ${profile.bio}` }
  }

  if (mentions('hi', 'hello', 'hey')) {
    return { text: 'Hi! Ask me about my projects, the technologies I use, or working together.' }
  }

  if (mentions('thanks', 'thank you')) {
    return { text: 'You’re welcome! Anything else you’d like to know?' }
  }

  return {
    text: 'I don’t have an answer to that one. I can tell you about my experience, projects, the technologies I use, and my availability, or you can ask me directly.',
    links: [contactLink]
  }
}
