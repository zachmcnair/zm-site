'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { DarkModeToggle } from './dark-mode-toggle'
import { ModeToggle } from './mode-toggle'
import { Logo } from './logo'

const MOBILE_NAV = [
  { label: 'About', href: '/', match: '/' },
  { label: 'Portfolio', href: '/portfolio', match: '/portfolio' },
  { label: 'CV', href: '/ZACH MCNAIR - CV.pdf', external: true, note: 'opens in new tab' },
  { label: 'Email', href: 'mailto:hello@zachmcnair.com', external: true },
] as const

const ArrowRight = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h13m0 0-5-5m5 5-5 5" />
  </svg>
)
const ArrowUpRight = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M9 7h8v8" />
  </svg>
)

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Gradient Strip at Top */}
      <div className="gradient-bar h-2 w-full"></div>
      
      <nav className="py-6 px-8 md:px-20 nav-backdrop">
        <div className="flex items-center justify-between">
          {/* Left side - Z logo mark (links home) */}
          <Link
            href="/"
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded"
            aria-label="Zach McNair — home"
          >
            <Logo size="lg" className="w-11 h-11" />
          </Link>
          
          {/* Right side - Navigation and Toggle */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="/portfolio" 
              className="transition-colors hover:underline font-faktum-regular focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded px-1 -mx-1"
              style={{ 
                color: pathname === '/portfolio' ? 'var(--primary)' : 'var(--text-secondary)',
                fontSize: 'var(--unit-sm)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--primary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = pathname === '/portfolio' ? 'var(--primary)' : 'var(--text-secondary)'
              }}
              aria-current={pathname === '/portfolio' ? 'page' : undefined}
            >
              Portfolio
            </Link>
            <Link 
              href="/" 
              className="transition-colors hover:underline font-faktum-regular focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded px-1 -mx-1"
              style={{ 
                color: pathname === '/' ? 'var(--primary)' : 'var(--text-secondary)',
                fontSize: 'var(--unit-sm)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--primary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = pathname === '/' ? 'var(--primary)' : 'var(--text-secondary)'
              }}
              aria-current={pathname === '/' ? 'page' : undefined}
            >
              About
            </Link>
            <a 
              href="/ZACH MCNAIR - CV.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:underline font-faktum-regular flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded px-1 -mx-1"
              style={{ color: 'var(--text-secondary)', fontSize: 'var(--unit-sm)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--primary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)'
              }}
            >
              CV
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span className="sr-only">(opens in new tab)</span>
            </a>
            <Link 
              href="mailto:hello@zachmcnair.com" 
              className="transition-colors hover:underline font-faktum-regular focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded px-1 -mx-1"
              style={{ color: 'var(--text-secondary)', fontSize: 'var(--unit-sm)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--primary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)'
              }}
            >
              Email
            </Link>
            <div className="flex items-center gap-0.5">
              <ModeToggle />
              <DarkModeToggle />
            </div>
          </div>

          {/* Mobile - Toggle and Hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <ModeToggle />
            <DarkModeToggle />
            <button
              className="min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
              aria-expanded={isMobileMenuOpen}
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {/* inert removes the hidden overlay from tab order and assistive tech when closed */}
      <div
        className={`md:hidden fixed inset-0 z-30 transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        {...(!isMobileMenuOpen && { inert: '' } as React.HTMLAttributes<HTMLDivElement>)}
      >
        {/* Background that drops to bottom of viewport */}
        <button 
          className="fixed top-0 left-0 right-0 bottom-0 cursor-default"
          style={{ backgroundColor: 'var(--background)' }}
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close menu"
          tabIndex={-1}
        />
        
        {/* Mobile nav header with logo, toggle, and close button */}
        <div className="fixed top-0 left-0 right-0 z-40">
          {/* Rainbow gradient bar */}
          <div className="gradient-bar h-2 w-full"></div>
          <div className="py-6 px-8">
            <div className="flex items-center justify-between">
              {/* Logo — must match the main nav logo exactly so the header
                  doesn't visibly shift when the mobile menu opens. */}
              <Link href="/" aria-label="Zach McNair — home">
                <Logo size="lg" className="w-11 h-11" />
              </Link>
              
              {/* Toggle and Close button */}
              <div className="flex items-center gap-2">
                <ModeToggle />
                <DarkModeToggle />
                <button
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close mobile menu"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--text)' }} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Menu panel: numbered nav centered in the space, thoughtful footer pinned. */}
        <div className="mobile-menu fixed inset-0 z-40 flex flex-col px-8 pt-32 pb-10 pointer-events-none">
          <nav className="mobile-menu__list flex-1 flex flex-col justify-center" aria-label="Primary">
            {MOBILE_NAV.map((item, i) => {
              const isActive = 'match' in item && pathname === item.match
              const inner = (
                <>
                  <span className="mobile-menu__label">{item.label}</span>
                  {'note' in item && item.note && <span className="sr-only"> ({item.note})</span>}
                  <span className="mobile-menu__marker">
                    {'external' in item && item.external ? <ArrowUpRight /> : <ArrowRight />}
                  </span>
                </>
              )
              const cls = `mobile-menu__item ${isMobileMenuOpen ? 'animate-in fade-in slide-in-from-bottom-4' : ''}`
              const style = {
                animationDelay: `${0.05 * (i + 1)}s`,
                animationDuration: '0.5s',
                animationFillMode: 'both' as const,
                pointerEvents: (isMobileMenuOpen ? 'auto' : 'none') as React.CSSProperties['pointerEvents'],
              }
              return 'external' in item && item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                  style={style}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {inner}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cls}
                  style={style}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {inner}
                </Link>
              )
            })}
          </nav>

          {/* Thoughtful footer: what I'm up for + where to find me. */}
          <div
            className={`mobile-menu__footer ${isMobileMenuOpen ? 'animate-in fade-in slide-in-from-bottom-4' : ''}`}
            style={{ animationDelay: '0.3s', animationDuration: '0.5s', animationFillMode: 'both', pointerEvents: isMobileMenuOpen ? 'auto' : 'none' }}
          >
            <p className="mobile-menu__avail font-faktum-regular">
              <span
                className="w-2 h-2 rounded-full status-indicator"
                style={{ backgroundColor: '#E2B237' }}
                aria-hidden="true"
              />
              Open to the right project
            </p>
            <div className="mobile-menu__socials">
              <a href="https://twitter.com/zachmcnair" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="https://linkedin.com/in/zachmcnair" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="https://pinterest.com/zachmcnair" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}