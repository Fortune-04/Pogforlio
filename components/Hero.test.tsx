import { render, screen } from '@testing-library/react'
import Hero from './Hero'
import { describe, it, expect, vi } from 'vitest'

describe('Hero', () => {
  it('introduces Ali and links to projects and contact without needing the game', () => {
    // jsdom has no canvas, which is also the no-canvas fallback case
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe("Hi, I'm Ali")
    expect(screen.getByRole('link', { name: 'View my projects' }).getAttribute('href')).toBe('/projects')
    expect(screen.getByRole('link', { name: 'Get in touch' }).getAttribute('href')).toBe('/contact')
  })
})
