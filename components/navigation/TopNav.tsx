'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, ExternalLink, FileText, Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

export default function TopNav() {
  const pathname = usePathname()
  const isHome = pathname === '/'

  const [active, setActive] = useState<string>('home')
  const effectiveActive = isHome
    ? active
    : pathname?.startsWith('/projects')
      ? 'projects'
      : 'home'
  const [scrolled, setScrolled] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const resumeRef = useRef<HTMLDivElement>(null)

  /* Track scroll state & active section */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
      if (isHome && window.scrollY < 80) {
        setActive('home')
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    if (!isHome) {
      return () => window.removeEventListener('scroll', onScroll)
    }

    const observers: IntersectionObserver[] = []
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && window.scrollY >= 80) {
            setActive(id)
          }
        },
        { rootMargin: '-38% 0px -45% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observers.forEach(o => o.disconnect())
    }
  }, [isHome, pathname])

  /* Close dropdowns on outside click / Escape */
  useEffect(() => {
    if (!resumeOpen && !mobileOpen) return
    const onMouseDown = (e: MouseEvent) => {
      if (resumeRef.current && !resumeRef.current.contains(e.target as Node)) {
        setResumeOpen(false)
      }
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setResumeOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', onMouseDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [resumeOpen, mobileOpen])

  const handleNavClick = (id: string) => {
    setMobileOpen(false)
    setResumeOpen(false)
    if (isHome) {
      setActive(id)
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        width: '100%',
        backgroundColor: scrolled || mobileOpen ? 'var(--color-nav-scrolled-bg)' : 'transparent',
        backdropFilter: scrolled || mobileOpen ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled || mobileOpen ? 'blur(16px)' : 'none',
        borderBottom: scrolled || mobileOpen ? 'var(--border-1)' : '1px solid transparent',
        transition: 'background-color 0.25s ease, border-color 0.25s ease, backdrop-filter 0.25s ease',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 clamp(20px, 4vw, 48px)',
          height: '76px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
        }}
      >
        {/* Left: Brand name + orange accent dot */}
        <Link
          href={isHome ? '#home' : '/'}
          onClick={e => {
            if (isHome) {
              e.preventDefault()
              handleNavClick('home')
            }
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'baseline',
            fontSize: 'clamp(20px, 2vw, 23px)',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: 'var(--color-fg)',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            flexShrink: 0,
          }}
        >
          Ninad Belorkar
          <span
            aria-hidden="true"
            style={{
              display: 'inline-block',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-orange)',
              marginLeft: '4px',
            }}
          />
        </Link>

        {/* Centre: Horizontal navigation links */}
        <nav
          aria-label="Primary navigation"
          className="topnav-desktop-links"
          style={{
            alignItems: 'center',
            gap: '6px',
          }}
        >
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = effectiveActive === id
            const href = isHome ? `#${id}` : `/#${id}`
            return (
              <Link
                key={id}
                href={href}
                onClick={e => {
                  if (isHome) {
                    e.preventDefault()
                    handleNavClick(id)
                  }
                }}
                aria-current={isActive ? 'page' : undefined}
                style={{
                  padding: '7px 14px',
                  borderRadius: '9999px',
                  fontSize: '15px',
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                  textDecoration: 'none',
                  color: isActive ? 'var(--color-fg)' : 'var(--color-fg-2)',
                  border: isActive ? '1px solid rgba(242, 140, 40, 0.78)' : '1px solid transparent',
                  backgroundColor: isActive ? 'rgba(242, 140, 40, 0.10)' : 'transparent',
                  transition: 'color 0.18s ease, border-color 0.18s ease, background-color 0.18s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Right: Resume CTA */}
        <div
          className="topnav-desktop-actions"
          style={{
            alignItems: 'center',
            gap: '10px',
            flexShrink: 0,
          }}
        >
          <div ref={resumeRef} style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setResumeOpen(v => !v)}
              aria-expanded={resumeOpen}
              aria-haspopup="menu"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                height: '38px',
                padding: '0 16px',
                borderRadius: '10px',
                border: 'none',
                backgroundColor: 'var(--color-orange)',
                color: 'var(--color-orange-fg)',
                fontSize: '14.5px',
                fontWeight: 600,
                letterSpacing: '-0.01em',
                cursor: 'pointer',
                transition: 'transform 0.15s ease, opacity 0.15s ease',
              }}
            >
              <FileText size={15} />
              Resume
            </button>

            <AnimatePresence>
              {resumeOpen && (
                <motion.div
                  key="topnav-resume-menu"
                  role="menu"
                  aria-label="Resume options"
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    position: 'absolute',
                    top: '48px',
                    right: 0,
                    width: '184px',
                    backgroundColor: 'var(--color-surface)',
                    border: 'var(--border-1)',
                    borderRadius: '12px',
                    boxShadow: 'var(--shadow-card-hover)',
                    overflow: 'hidden',
                    zIndex: 60,
                  }}
                >
                  <a
                    href="/resume/Ninad_Belorkar_VIT.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setResumeOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '11px 14px',
                      fontSize: '13.5px',
                      color: 'var(--color-fg)',
                      textDecoration: 'none',
                      borderBottom: 'var(--border-1)',
                    }}
                  >
                    <ExternalLink size={14} style={{ color: 'var(--color-fg-3)' }} />
                    View Resume
                  </a>
                  <a
                    href="/resume/Ninad_Belorkar_VIT.pdf"
                    download="Ninad-Belorkar-Resume.pdf"
                    role="menuitem"
                    onClick={() => setResumeOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '11px 14px',
                      fontSize: '13.5px',
                      color: 'var(--color-fg)',
                      textDecoration: 'none',
                    }}
                  >
                    <Download size={14} style={{ color: 'var(--color-fg-3)' }} />
                    Download PDF
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          className="topnav-mobile-toggle"
          onClick={() => setMobileOpen(v => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            border: 'var(--border-1)',
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-fg)',
            cursor: 'pointer',
          }}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{
              overflow: 'hidden',
              borderTop: 'var(--border-1)',
              backgroundColor: 'var(--color-bg)',
            }}
          >
            <div style={{ padding: '16px clamp(20px, 4vw, 48px) 22px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {NAV_ITEMS.map(({ id, label }) => {
                const isActive = effectiveActive === id
                const href = isHome ? `#${id}` : `/#${id}`
                return (
                  <Link
                    key={id}
                    href={href}
                    onClick={e => {
                      if (isHome) {
                        e.preventDefault()
                        handleNavClick(id)
                      } else {
                        setMobileOpen(false)
                      }
                    }}
                    style={{
                      padding: '10px 14px',
                      borderRadius: '10px',
                      fontSize: '15px',
                      fontWeight: 500,
                      textDecoration: 'none',
                      color: isActive ? 'var(--color-fg)' : 'var(--color-fg-2)',
                      border: isActive ? '1px solid rgba(242, 140, 40, 0.75)' : '1px solid transparent',
                      backgroundColor: isActive ? 'rgba(242, 140, 40, 0.10)' : 'transparent',
                    }}
                  >
                    {label}
                  </Link>
                )
              })}

              <div
                style={{
                  marginTop: '10px',
                  paddingTop: '14px',
                  borderTop: 'var(--border-1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', gap: '8px' }}>
                  <a
                    href="/resume/Ninad_Belorkar_VIT.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      height: '38px',
                      padding: '0 14px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-orange)',
                      color: 'var(--color-orange-fg)',
                      fontSize: '13.5px',
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    <ExternalLink size={14} />
                    Resume
                  </a>
                  <a
                    href="/resume/Ninad_Belorkar_VIT.pdf"
                    download="Ninad-Belorkar-Resume.pdf"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Download Resume"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      border: 'var(--border-1)',
                      backgroundColor: 'var(--color-surface)',
                      color: 'var(--color-fg)',
                      textDecoration: 'none',
                    }}
                  >
                    <Download size={15} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
