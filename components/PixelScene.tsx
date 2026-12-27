'use client'
import { useEffect, useRef } from 'react'
import { drawBackdrop, drawGround, drawPlace, drawPlayer, drawTrees } from '../lib/pixelArt'

interface Props {
  /** Project slug, 'ask' or 'mailbox'. */
  place: string
  /** Height in art pixels. */
  height?: number
  scale?: number
  /** Where the place stands, from 0 (left) to 1 (right). */
  at?: number
  withPlayer?: boolean
  className?: string
}

/** A still picture of one place in the village. Decorative: the text beside it names the place. */
export default function PixelScene({ place, height = 100, scale = 2, at = 0.5, withPlayer = false, className = '' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const parent = canvas?.parentElement
    if (!canvas || !parent) return
    const draw = () => {
      const width = Math.ceil(parent.clientWidth / scale)
      canvas.width = width
      canvas.height = height
      canvas.style.width = `${width * scale}px`
      const g = canvas.getContext('2d')
      if (!g) return
      const ground = height - 14
      const small = place === 'ask' || place === 'mailbox'
      const size = small ? 26 : 84
      const x = Math.round(Math.min(width - size - 8, Math.max(8, width * at - size / 2)))
      drawBackdrop(g, width, ground, place.length * 60)
      drawTrees(g, [x - 34, x + size + 30, x - 190, x + size + 170], ground)
      drawGround(g, width, height, ground)
      drawPlace(g, place, x, ground, true)
      if (withPlayer) drawPlayer(g, x - 16, ground)
    }
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(parent)
    return () => observer.disconnect()
  }, [place, height, scale, at, withPlayer])

  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <canvas ref={ref} className="pixelated block max-w-none" style={{ height: height * scale }} />
    </div>
  )
}
