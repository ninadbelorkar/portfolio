'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import HeroFog from '@/components/ui/HeroFog'

const EASE_OUT = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const prefersReduced = useReducedMotion()

  const scrollToExperience = () => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      aria-label="Introduction"
      style={{
        position: 'relative',
        backgroundColor: 'var(--color-bg)',
        minHeight: 'calc(100svh - 76px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderBottom: 'var(--border-1)',
        overflow: 'hidden',
      }}
    >
      {/* Full-bleed organic animated grey fog — zero rectangular clipping */}
      <HeroFog />

      {/* Main Hero Canvas */}
      <div
        className="hero-alex-stage"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: '1400px',
          margin: '0 auto',
          padding: 'clamp(28px, 4vh, 48px) clamp(20px, 4vw, 48px) clamp(24px, 3vh, 36px)',
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          gridTemplateRows: 'auto 1fr auto',
          alignItems: 'center',
        }}
      >
        {/* Top-Left: Hi, I'm + Ninad Belorkar (Alex-style) */}
        <div
          className="hero-alex-title"
          style={{
            gridColumn: '1 / 2',
            gridRow: '1 / 2',
            alignSelf: 'start',
            paddingTop: 'clamp(8px, 3vh, 36px)',
            zIndex: 3,
          }}
        >
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
            style={{
              fontSize: 'clamp(20px, 2.2vw, 28px)',
              fontWeight: 500,
              color: 'var(--color-fg)',
              letterSpacing: '-0.02em',
              marginBottom: '6px',
            }}
          >
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT }}
            style={{
              fontSize: 'clamp(52px, 6.2vw, 90px)',
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: '-0.045em',
              color: 'var(--color-orange)',
            }}
          >
            Ninad
            <br />
            Belorkar
          </motion.h1>
        </div>

        {/* Center: Unfiltered Portrait */}
        <motion.div
          className="hero-alex-portrait"
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: EASE_OUT }}
          style={{
            gridColumn: '2 / 3',
            gridRow: '1 / 4',
            alignSelf: 'end',
            justifySelf: 'center',
            width: 'clamp(300px, 32vw, 460px)',
            height: 'clamp(420px, 70vh, 620px)',
            overflow: 'hidden',
            position: 'relative',
            zIndex: 2,
            maskImage: 'linear-gradient(to bottom, black 0%, black 76%, transparent 99%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 76%, transparent 99%)',
          }}
        >
          <Image
            src="/images/profile/hero-portrait.png"
            alt="Ninad Belorkar"
            width={576}
            height={1024}
            priority
            style={{
              width: '175%',
              maxWidth: 'none',
              height: 'auto',
              display: 'block',
              transform: 'translate(-38%, -29%)',
            }}
          />
        </motion.div>

        {/* Middle-Right: Exact existing tagline (Alex-style right-aligned statement) */}
        <motion.div
          className="hero-alex-tagline"
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.34, ease: EASE_OUT }}
          style={{
            gridColumn: '3 / 4',
            gridRow: '2 / 3',
            justifySelf: 'end',
            textAlign: 'right',
            maxWidth: '280px',
            zIndex: 3,
          }}
        >
          <p
            style={{
              fontSize: 'clamp(16px, 1.35vw, 19px)',
              fontWeight: 400,
              color: 'var(--color-fg-2)',
              lineHeight: 1.55,
              letterSpacing: '-0.01em',
            }}
          >
            Learning technology.
            <br />
            Building solutions.
            <br />
            Growing as an engineer.
          </p>
        </motion.div>

        {/* Bottom-Left: Exact existing role & degree subtitle */}
        <motion.div
          className="hero-alex-role"
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.40, ease: EASE_OUT }}
          style={{
            gridColumn: '1 / 2',
            gridRow: '3 / 4',
            alignSelf: 'end',
            zIndex: 3,
          }}
        >
          <p
            style={{
              fontSize: 'clamp(15px, 1.25vw, 18px)',
              fontWeight: 600,
              color: 'var(--color-fg)',
              letterSpacing: '-0.015em',
              marginBottom: '4px',
            }}
          >
            Software Intern
          </p>
          <p
            style={{
              fontSize: 'clamp(14px, 1.1vw, 16px)',
              fontWeight: 400,
              color: 'var(--color-fg-2)',
              letterSpacing: '-0.01em',
            }}
          >
            Computer Science Engineer
          </p>
        </motion.div>

        {/* Bottom-Right: Minimal { Scroll Down } trigger */}
        <motion.div
          className="hero-alex-scroll"
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.46, ease: EASE_OUT }}
          style={{
            gridColumn: '3 / 4',
            gridRow: '3 / 4',
            alignSelf: 'end',
            justifySelf: 'end',
            zIndex: 3,
          }}
        >
          <motion.button
            type="button"
            onClick={scrollToExperience}
            aria-label="Scroll to Experience section"
            whileHover={{ color: 'var(--color-orange)' }}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '14.5px',
              fontWeight: 500,
              color: 'var(--color-fg-2)',
              letterSpacing: '-0.01em',
              padding: '4px 0',
              transition: 'color 0.18s ease',
            }}
          >
            {'{ '}
            <motion.span
              style={{ display: 'inline-block' }}
              animate={prefersReduced ? undefined : { y: [0, 2, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              Scroll Down
            </motion.span>
            {' }'}
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
