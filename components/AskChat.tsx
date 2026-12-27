'use client'
import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { askAli, suggestedQuestions, type Reply } from '../lib/askAli'

interface Message extends Reply {
  from: 'visitor' | 'ask'
}

const greeting: Message = {
  from: 'ask',
  text: `Hi! This is an automated chat about my work. What would you like to know?`
}

export default function AskChat() {
  const [messages, setMessages] = useState<Message[]>([greeting])
  const [input, setInput] = useState('')
  const logRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [messages])

  function ask(question: string) {
    const text = question.trim()
    if (!text) return
    setMessages(prev => [...prev, { from: 'visitor', text }, { from: 'ask', ...askAli(text) }])
    setInput('')
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    ask(input)
  }

  return (
    <div className="panel">
      <div
        ref={logRef}
        role="log"
        aria-label="Chat messages"
        tabIndex={0}
        className="h-[24rem] md:h-[28rem] overflow-y-auto p-4 md:p-6 space-y-4"
      >
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === 'visitor' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] px-4 py-3 leading-relaxed ${
                m.from === 'visitor' ? 'bg-ink text-paper' : 'bg-[#f3dfa9]'
              }`}
            >
              <span className="sr-only">{m.from === 'visitor' ? 'You: ' : 'Ask Ali: '}</span>
              <p className="whitespace-pre-line break-words">{m.text}</p>
              {m.links && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                  {m.links.map(l => (
                    <Link key={l.href} href={l.href} className="font-bold underline underline-offset-4 decoration-2 hover:text-coral-dark">
                      {l.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t-4 border-ink p-4 md:p-6 space-y-4">
        <div className="flex flex-wrap gap-2">
          {suggestedQuestions.map(q => (
            <button
              key={q}
              type="button"
              onClick={() => ask(q)}
              className="border-2 border-ink px-3 min-h-[44px] hover:bg-gold"
            >
              {q}
            </button>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            maxLength={300}
            autoComplete="off"
            aria-label="Your question"
            placeholder="Ask me a question"
            className="flex-1 min-w-0 min-h-[48px] px-4 bg-white border-4 border-ink placeholder:text-ink/60"
          />
          <button type="submit" disabled={!input.trim()} className="key">
            Send
          </button>
        </form>
      </div>
    </div>
  )
}
