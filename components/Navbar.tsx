'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/ask', label: 'Ask Ali' },
  { href: '/contact', label: 'Contact' }
]

export default function Navbar() {
  const pathname = usePathname().replace(/(.)\/$/, '$1')
  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))
  return (
    <header className="bg-ink text-paper sticky top-0 z-50">
      <nav aria-label="Main" className="wrap flex items-center justify-between gap-2">
        <Link href="/" className="hidden sm:block font-pixel text-3xl leading-none py-3">
          Ali
        </Link>
        <ul className="flex flex-1 sm:flex-none justify-between font-pixel text-base min-[400px]:text-lg sm:text-xl sm:gap-2">
          {links.map(l => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isCurrent(l.href) ? 'page' : undefined}
                className="nav-link block whitespace-nowrap px-1 sm:px-3 py-3"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
