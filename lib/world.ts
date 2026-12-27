import { projects } from '../data/projects'

// The village on the home page. Units are art pixels; x runs left to right.
export interface Place {
  id: string
  kind: 'project' | 'ask' | 'mailbox'
  name: string
  description: string
  href: string
  action: string
  x: number
  width: number
}

export interface Coin {
  tag: string
  x: number
  /** Height above the ground. */
  height: number
}

export interface Player {
  x: number
  /** Height above the ground. */
  height: number
  velocity: number
  facing: 1 | -1
  walking: boolean
}

export interface Input {
  left: boolean
  right: boolean
  jump: boolean
}

const PROJECT_WIDTH = 84
const GAP = 48
const WALK_SPEED = 1.5
const JUMP_SPEED = 3.4
const GRAVITY = 0.18

export const START_X = 64

function layOut() {
  const places: Place[] = []
  let x = 100
  const add = (place: Omit<Place, 'x'>) => {
    places.push({ ...place, x })
    x += place.width + GAP
  }

  add({
    id: 'ask',
    kind: 'ask',
    name: 'Ask Ali',
    description: 'An automated chat that answers questions about my work.',
    href: '/ask',
    action: 'Start chat',
    width: 26
  })
  for (const p of projects) {
    add({
      id: p.slug,
      kind: 'project',
      name: p.name,
      description: p.description,
      href: `/projects/${p.slug}`,
      action: 'Go inside',
      width: PROJECT_WIDTH
    })
  }
  add({
    id: 'mailbox',
    kind: 'mailbox',
    name: 'Mailbox',
    description: 'Have a project in mind? Send me a message.',
    href: '/contact',
    action: 'Write to me',
    width: 20
  })
  return { places, worldWidth: x + 20 }
}

export const { places, worldWidth } = layOut()

/** One coin per distinct project tag, floating in front of the project that uses it first. */
export const coins: Coin[] = projects.flatMap((project, i) => {
  const place = places.find(p => p.id === project.slug)!
  const earlier = projects.slice(0, i).flatMap(p => p.tags)
  const tags = project.tags.filter(t => !earlier.includes(t))
  return tags.map((tag, n) => ({
    tag,
    x: place.x + (place.width * (n + 1)) / (tags.length + 1),
    height: n % 2 ? 46 : 34
  }))
})

/** Advances the player by one 60th of a second. */
export function stepPlayer(player: Player, input: Input): Player {
  const direction = Number(input.right) - Number(input.left)
  const x = Math.min(worldWidth - 12, Math.max(12, player.x + direction * WALK_SPEED))
  const grounded = player.height <= 0
  let velocity = grounded ? (input.jump ? JUMP_SPEED : 0) : player.velocity - GRAVITY
  let height = player.height + velocity
  if (height <= 0) {
    height = 0
    velocity = 0
  }
  return {
    x,
    height,
    velocity,
    facing: direction === 0 ? player.facing : direction > 0 ? 1 : -1,
    walking: direction !== 0
  }
}

export function placeAt(x: number): Place | undefined {
  return places.find(p => x >= p.x - 8 && x <= p.x + p.width + 8)
}

export function touchesCoin(player: Player, coin: Coin) {
  return Math.abs(player.x - coin.x) < 9 && coin.height > player.height - 4 && coin.height < player.height + 26
}
