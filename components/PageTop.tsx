import type { ReactNode } from 'react'
import PixelScene from './PixelScene'

interface Props {
  title: string
  place: string
  children?: ReactNode
}

/** The sky and ground at the top of every inner page. */
export default function PageTop({ title, place, children }: Props) {
  return (
    <header className="sky">
      <div className="wrap pt-10 md:pt-14">
        <h1 className="font-pixel text-5xl md:text-6xl leading-none">{title}</h1>
        {children && <div className="mt-4 max-w-xl text-lg">{children}</div>}
      </div>
      <PixelScene place={place} at={0.74} scale={2} height={104} withPlayer className="mt-2" />
    </header>
  )
}
