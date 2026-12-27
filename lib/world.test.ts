import { describe, expect, it } from 'vitest'
import { projects } from '../data/projects'
import { START_X, coins, placeAt, places, stepPlayer, touchesCoin, worldWidth, type Input, type Player } from './world'

const start: Player = { x: START_X, height: 0, velocity: 0, facing: 1, walking: false }
const still: Input = { left: false, right: false, jump: false }

function run(player: Player, input: Input, frames: number) {
  for (let i = 0; i < frames; i++) player = stepPlayer(player, input)
  return player
}

describe('village', () => {
  it('has a building for every project and a coin for every distinct tag', () => {
    for (const p of projects) expect(places.some(place => place.href === `/projects/${p.slug}`)).toBe(true)
    expect(coins.map(c => c.tag).sort()).toEqual([...new Set(projects.flatMap(p => p.tags))].sort())
  })

  it('keeps the player inside the world', () => {
    expect(run(start, { ...still, left: true }, 2000).x).toBe(12)
    expect(run(start, { ...still, right: true }, 2000).x).toBe(worldWidth - 12)
  })

  it('lands after a jump', () => {
    const rising = stepPlayer(start, { ...still, jump: true })
    expect(rising.height).toBeGreaterThan(0)
    expect(run(rising, still, 60).height).toBe(0)
  })

  it('needs a jump for every coin, and a jump is high enough', () => {
    for (const coin of coins) {
      let player: Player = { ...start, x: coin.x }
      expect(touchesCoin(player, coin)).toBe(false)
      let reached = false
      for (let i = 0; i < 60; i++) {
        player = stepPlayer(player, { ...still, jump: i === 0 })
        reached ||= touchesCoin(player, coin)
      }
      expect(reached).toBe(true)
    }
  })

  it('finds the place the player stands at', () => {
    expect(placeAt(START_X)).toBeUndefined()
    for (const p of places) expect(placeAt(p.x + p.width / 2)).toBe(p)
  })
})
