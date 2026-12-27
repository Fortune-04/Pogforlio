import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { askAli } from '../lib/askAli'
import AskChat from './AskChat'

describe('askAli', () => {
  it.each([
    ['Who are you?', /I design, code, and ship/],
    ['What have you built?', /NextLife, Affly, SBot, and Lumi/],
    ['What technologies do you use?', /My projects cover Next\.js/],
    ['What’s your work experience?', /Mercedes-Benz Malaysia \(June 2023/],
    ['Where did you study?', /University of Malaya/],
    ['Where are you based?', /Seremban/],
    ['Where do you work?', /Full Stack Developer at Mercedes/],
    ['Do you know Kafka?', /Yes, Kafka is/],
    ['Do you know Java?', /Yes, Java is/],
    ['Are you available for work?', /available for work/],
    ['Tell me about lumi', /^Lumi: /],
    ['Have you used NextJS?', /related to Next\.js:\n\nNextLife/],
    ['Any Node.js work?', /Affly/],
    ['Are you a chatbot?', /automated chat/],
    ['How can I email you?', /ali\.arelee48@gmail\.com/],
    ['Do you know Rust?', /don’t have an answer/],
    ['What is this?', /don’t have an answer/]
  ])('answers %s', (question, expected) => {
    expect(askAli(question).text).toMatch(expected)
  })
})

describe('AskChat', () => {
  it('answers a typed question and clears the input', () => {
    render(<AskChat />)
    const input = screen.getByLabelText('Your question') as HTMLInputElement
    fireEvent.change(input, { target: { value: 'Tell me about Affly' } })
    fireEvent.submit(input.form!)
    expect(screen.getByText('Tell me about Affly')).toBeTruthy()
    expect(screen.getByText(/affiliate marketing platform/)).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Affly' }).getAttribute('href')).toBe('/projects/affly')
    expect(input.value).toBe('')
  })
})
