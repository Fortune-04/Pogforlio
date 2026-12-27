'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { drawBackdrop, drawCoin, drawGround, drawPlace, drawPlayer, drawTrees } from '../lib/pixelArt'
import { START_X, coins, placeAt, places, stepPlayer, touchesCoin, worldWidth, type Place, type Player } from '../lib/world'

const HEIGHT = 150
const GROUND = 128
const FRAME = 1000 / 60

const keys: Record<string, 'left' | 'right' | 'jump'> = {
  ArrowLeft: 'left', a: 'left', A: 'left',
  ArrowRight: 'right', d: 'right', D: 'right',
  ArrowUp: 'jump', w: 'jump', W: 'jump', ' ': 'jump'
}

export default function VillageGame() {
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const enterRef = useRef<HTMLAnchorElement>(null)
  const padRef = useRef<HTMLDivElement>(null)
  const input = useRef({ left: false, right: false, jump: false })
  const [near, setNear] = useState<Place>()
  const [found, setFound] = useState<string[]>([])

  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    const g = canvas?.getContext('2d')
    if (!stage || !canvas || !g) return

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const collected = new Set<string>()
    let player: Player = { x: START_X, height: 0, velocity: 0, facing: 1, walking: false }
    let target: number | null = null
    let nearId: string | undefined
    let camera = 0
    let width = 0
    let scale = 2
    let tick = 0
    let last = 0
    let owed = 0
    let frame = 0
    let label = { text: '', x: 0, age: 999 }

    const viewStart = () => Math.min(Math.max(0, player.x - width * 0.38), Math.max(0, worldWidth - width))

    function resize() {
      scale = stage!.clientWidth >= 900 && window.innerHeight >= 760 ? 3 : 2
      width = Math.ceil(stage!.clientWidth / scale)
      canvas!.width = width
      canvas!.height = HEIGHT
      canvas!.style.width = `${width * scale}px`
      canvas!.style.height = `${HEIGHT * scale}px`
      camera = viewStart()
      draw()
    }

    function update() {
      tick++
      const pressed = input.current
      if (pressed.left || pressed.right) target = null
      const move = { ...pressed }
      if (target !== null) {
        if (Math.abs(target - player.x) < 2) target = null
        else if (target > player.x) move.right = true
        else move.left = true
      }
      const before = player.x
      player = stepPlayer(player, move)
      if (target !== null && player.x === before) target = null
      camera += (viewStart() - camera) * (calm ? 1 : 0.12)
      label.age++

      for (const coin of coins) {
        if (!collected.has(coin.tag) && touchesCoin(player, coin)) {
          collected.add(coin.tag)
          label = { text: coin.tag, x: coin.x, age: 0 }
          setFound([...collected])
        }
      }
      const place = placeAt(player.x)
      if (place?.id !== nearId) {
        nearId = place?.id
        setNear(place)
      }
    }

    function draw() {
      const cam = Math.round(camera)
      const t = calm ? 0 : tick
      g!.clearRect(0, 0, width, HEIGHT)
      drawBackdrop(g!, width, GROUND, cam, t)
      drawTrees(g!, [18, ...places.map(p => p.x + p.width + 24)].map(x => x - cam), GROUND)
      drawGround(g!, width, HEIGHT, GROUND, cam)
      for (const p of places) drawPlace(g!, p.id, p.x - cam, GROUND, p.id === nearId, t)
      for (const c of coins) {
        if (!collected.has(c.tag)) drawCoin(g!, c.x - cam, GROUND - c.height, t)
      }
      const pose = player.height > 0 ? 'stride' : player.walking ? (Math.floor(tick / 7) % 2 ? 'stride' : 'pass') : 'stand'
      drawPlayer(g!, Math.round(player.x) - cam, GROUND + 3 - Math.round(player.height), player.facing, pose)
      if (label.age < 80) {
        g!.font = '16px ' + getComputedStyle(stage!).getPropertyValue('--font-pixel')
        g!.textAlign = 'center'
        g!.lineWidth = 3
        g!.strokeStyle = '#231a2e'
        g!.fillStyle = '#fff3d1'
        const y = GROUND - 58 - Math.min(12, label.age / 2)
        g!.strokeText(label.text, label.x - cam, y)
        g!.fillText(label.text, label.x - cam, y)
      }
    }

    function loop(now: number) {
      owed = Math.min(owed + now - last, FRAME * 6)
      last = now
      while (owed >= FRAME) {
        update()
        owed -= FRAME
      }
      draw()
      frame = requestAnimationFrame(loop)
    }

    // Stops iOS turning a held button into a long-press that selects nearby text.
    const pad = padRef.current
    const noLongPress = (e: TouchEvent) => e.preventDefault()
    pad?.addEventListener('touchstart', noLongPress, { passive: false })

    const release = () => { input.current = { left: false, right: false, jump: false } }

    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const focused = document.activeElement === stage
      // Arrow keys start the game from anywhere on the page, unless something else has focus.
      const idle = document.activeElement === document.body && visible
      const action = keys[e.key]
      if (action && (focused || (idle && e.key.startsWith('Arrow') && action !== 'jump'))) {
        e.preventDefault()
        if (!focused) stage!.focus({ preventScroll: true })
        input.current[action] = true
      } else if (e.key === 'Enter' && focused) {
        enterRef.current?.click()
      }
    }
    function onKeyUp(e: KeyboardEvent) {
      const action = keys[e.key]
      if (action) input.current[action] = false
    }
    function onClick(e: MouseEvent) {
      const x = (e.clientX - canvas!.getBoundingClientRect().left) / scale + camera
      const place = placeAt(x)
      target = place ? place.x + place.width / 2 : Math.min(worldWidth - 14, Math.max(14, x))
    }

    let visible = false
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible) {
        last = performance.now()
        frame = requestAnimationFrame(loop)
      } else release()
    })
    const resizer = new ResizeObserver(resize)
    resize()
    observer.observe(stage)
    resizer.observe(stage)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', release)
    stage.addEventListener('blur', release)
    canvas.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizer.disconnect()
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', release)
      stage.removeEventListener('blur', release)
      canvas.removeEventListener('click', onClick)
      pad?.removeEventListener('touchstart', noLongPress)
    }
  }, [])

  const hold = (action: 'left' | 'right' | 'jump') => ({
    onPointerDown: () => { input.current[action] = true },
    onPointerUp: () => { input.current[action] = false },
    onPointerLeave: () => { input.current[action] = false },
    onPointerCancel: () => { input.current[action] = false },
    onContextMenu: (e: React.MouseEvent) => e.preventDefault()
  })

  return (
    <div className="select-none [-webkit-touch-callout:none]">
      <div
        ref={stageRef}
        tabIndex={0}
        role="group"
        aria-label="Playable village. Left and right arrows walk, space jumps, Enter opens the place you are standing at. Everything here is also linked below."
        className="stage overflow-hidden"
      >
        <canvas ref={canvasRef} className="pixelated block max-w-none cursor-pointer" />
      </div>
      <div className="bg-ink text-paper">
        <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-3 py-4 min-h-[9.5rem] sm:min-h-[6rem]">
          {/* First, so the buttons stay under the thumb when the text below changes height. */}
          <div ref={padRef} className="touch-only gap-3 w-full">
            <button type="button" aria-label="Walk left" className="key pad" {...hold('left')}>
              <svg viewBox="0 0 8 8" className="w-5 h-5" shapeRendering="crispEdges" fill="currentColor"><path d="M5 0h1v8H5V7H4V6H3V5H2V3h1V2h1V1h1z" /></svg>
            </button>
            <button type="button" aria-label="Walk right" className="key pad" {...hold('right')}>
              <svg viewBox="0 0 8 8" className="w-5 h-5" shapeRendering="crispEdges" fill="currentColor"><path d="M3 0H2v8h1V7h1V6h1V5h1V3H5V2H4V1H3z" /></svg>
            </button>
            <button type="button" className="key pad ml-auto" {...hold('jump')}>Jump</button>
          </div>
          <div className="flex-1 basis-64 min-w-0">
            {near ? (
              <>
                <p className="font-pixel text-2xl leading-tight">{near.name}</p>
                <p className="text-paper/80">{near.description}</p>
              </>
            ) : (
              <>
                <p className="font-pixel text-2xl leading-tight">Walk around the village</p>
                <p className="text-paper/80 fine-only">Arrow keys to walk, space to jump, Enter to go inside. Or click where to go.</p>
                <p className="text-paper/80 touch-only">Tap a building to walk there, or use the buttons.</p>
              </>
            )}
          </div>
          {near && (
            <Link ref={enterRef} href={near.href} className="key">
              {near.action}
            </Link>
          )}
          <p className="font-pixel text-xl tabular-nums" aria-label={`${found.length} of ${coins.length} coins collected`}>
            <span className="text-gold">Coins</span> {found.length}/{coins.length}
          </p>
        </div>
      </div>
    </div>
  )
}
