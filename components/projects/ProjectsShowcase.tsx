'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, X } from 'lucide-react'
import type { Project } from '@/data/projects'
import FadeIn from '@/components/ui/FadeIn'
import LinkButton from '@/components/ui/LinkButton'
import { GitHubIcon } from '@/components/ui/SocialIcons'

export default function ProjectsShowcase({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null)

  /* Lock body scroll and listen for Escape while modal is open */
  useEffect(() => {
    if (!selected) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  return (
    <LayoutGroup>
      {/* Grid of minimal cards — blurs smoothly when modal is open */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: 'var(--sp-6)',
          transition: 'filter 0.3s cubic-bezier(0.22, 1, 0.36, 1), transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease',
          filter: selected ? 'blur(10px)' : 'blur(0px)',
          transform: selected ? 'scale(0.985)' : 'scale(1)',
          opacity: selected ? 0.65 : 1,
          pointerEvents: selected ? 'none' : 'auto',
        }}
      >
        {projects.map((project, i) => (
          <FadeIn key={project.slug} delay={i * 0.06} style={{ display: 'flex' }}>
            <motion.article
              layoutId={`project-card-${project.slug}`}
              aria-label={project.title}
              whileHover={{ y: -4, boxShadow: 'var(--shadow-card-hover)' }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                width: '100%',
                backgroundColor: 'var(--color-surface)',
                border: 'var(--border-1)',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              {/* Card Body — strictly minimal */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  padding: 'var(--sp-7, 28px)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--sp-4)', marginBottom: 'var(--sp-6)' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <motion.h2
                      layoutId={`project-title-${project.slug}`}
                      style={{
                        fontSize: 'var(--text-title)',
                        fontWeight: 'var(--text-title-weight)',
                        letterSpacing: 'var(--text-title-tracking)',
                        color: 'var(--color-fg)',
                        lineHeight: 1.25,
                        marginBottom: 'var(--sp-3)',
                      }}
                    >
                      {project.title}
                    </motion.h2>

                    <motion.p
                      layoutId={`project-desc-${project.slug}`}
                      style={{
                        fontSize: 'var(--text-small)',
                        color: 'var(--color-fg-2)',
                        lineHeight: 'var(--text-small-leading)',
                      }}
                    >
                      {project.description}
                    </motion.p>
                  </div>

                  {project.companyLogo && (
                    <Image
                      src={project.companyLogo}
                      alt={`${project.title} partner logo`}
                      width={56}
                      height={56}
                      className="project-card-logo"
                      style={{ width: '56px', height: '56px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }}
                    />
                  )}
                </div>

                {/* Actions pinned to bottom */}
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 'var(--sp-4)',
                    borderTop: 'var(--border-1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--sp-3)',
                    flexWrap: 'wrap',
                  }}
                >
                  {project.github ? (
                    <LinkButton href={project.github} variant="secondary" id={`gh-${project.slug}`}>
                      <GitHubIcon size={13} />
                      GitHub
                    </LinkButton>
                  ) : (
                    <span />
                  )}

                  <motion.button
                    type="button"
                    onClick={() => setSelected(project)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 15px',
                      fontSize: 'var(--text-meta)',
                      fontWeight: 500,
                      borderRadius: 'var(--radius-btn)',
                      border: 'none',
                      backgroundColor: 'var(--color-fg)',
                      color: 'var(--color-btn-primary-fg)',
                      cursor: 'pointer',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    More Details
                    <ArrowUpRight size={14} />
                  </motion.button>
                </div>
              </div>
            </motion.article>
          </FadeIn>
        ))}
      </div>

      {/* Centered Morphing Modal + Neutral Blur Backdrop */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="project-modal-backdrop"
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelected(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'var(--sp-6)',
              backgroundColor: 'var(--color-modal-backdrop)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
            }}
          >
            <motion.article
              layoutId={`project-card-${selected.slug}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`modal-title-${selected.slug}`}
              onClick={e => e.stopPropagation()}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '720px',
                maxHeight: '88vh',
                overflowY: 'auto',
                backgroundColor: 'var(--color-surface)',
                border: 'var(--border-1)',
                borderRadius: '18px',
                boxShadow: 'var(--color-modal-shadow)',
              }}
            >
              {/* Modal Body */}
              <div className="project-modal-body" style={{ padding: 'var(--sp-8)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--sp-4)', marginBottom: 'var(--sp-3)' }}>
                  <motion.h2
                    id={`modal-title-${selected.slug}`}
                    layoutId={`project-title-${selected.slug}`}
                    style={{
                      fontSize: '24px',
                      fontWeight: 'var(--text-title-weight)',
                      letterSpacing: 'var(--text-title-tracking)',
                      color: 'var(--color-fg)',
                      lineHeight: 1.25,
                      flex: 1,
                    }}
                  >
                    {selected.title}
                  </motion.h2>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)', flexShrink: 0 }}>
                    {selected.status && (
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          color: 'var(--color-fg-3)',
                          backgroundColor: 'var(--color-bg)',
                          border: 'var(--border-1)',
                          borderRadius: '9999px',
                          padding: '3px 10px',
                        }}
                      >
                        {selected.status}
                      </span>
                    )}

                    <motion.button
                      type="button"
                      aria-label="Close project details"
                      onClick={() => setSelected(null)}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.18, delay: 0.08 }}
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.94 }}
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        border: 'var(--border-1)',
                        backgroundColor: 'var(--color-bg)',
                        color: 'var(--color-fg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <X size={15} />
                    </motion.button>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--sp-5)', marginBottom: 'var(--sp-6)' }}>
                  <motion.p
                    layoutId={`project-desc-${selected.slug}`}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      fontSize: 'var(--text-body)',
                      color: 'var(--color-fg-2)',
                      lineHeight: 'var(--text-body-leading)',
                    }}
                  >
                    {selected.description}
                  </motion.p>

                  {selected.companyLogo && (
                    <Image
                      src={selected.companyLogo}
                      alt={`${selected.title} partner logo`}
                      width={60}
                      height={60}
                      className="project-card-logo"
                      style={{ width: '60px', height: '60px', borderRadius: '12px', objectFit: 'cover', flexShrink: 0 }}
                    />
                  )}
                </div>

                {/* Extended details revealed smoothly after morph */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.25, delay: 0.1 }}
                >
                  {(selected.problem || selected.whatIBuilt || selected.engineering) && (
                    <div
                      style={{
                        borderTop: 'var(--border-1)',
                        paddingTop: 'var(--sp-5)',
                        marginBottom: 'var(--sp-6)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'var(--sp-4)',
                      }}
                    >
                      {selected.problem && <DetailRow label="Problem" text={selected.problem} />}
                      {selected.whatIBuilt && <DetailRow label="Built" text={selected.whatIBuilt} />}
                      {selected.engineering && <DetailRow label="Engineering" text={selected.engineering} />}
                    </div>
                  )}

                  {selected.technologies.length > 0 && (
                    <div style={{ marginBottom: 'var(--sp-6)' }}>
                      <span
                        style={{
                          display: 'block',
                          fontSize: '10px',
                          fontWeight: 700,
                          letterSpacing: '0.13em',
                          textTransform: 'uppercase',
                          color: 'var(--color-fg-3)',
                          marginBottom: 'var(--sp-2)',
                        }}
                      >
                        Technologies
                      </span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {selected.technologies.map(tech => (
                          <span
                            key={tech}
                            style={{
                              fontSize: '12px',
                              color: 'var(--color-fg-2)',
                              backgroundColor: 'var(--color-bg)',
                              border: 'var(--border-1)',
                              borderRadius: '6px',
                              padding: '4px 10px',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Footer action links */}
                  <div
                    style={{
                      borderTop: 'var(--border-1)',
                      paddingTop: 'var(--sp-5)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 'var(--sp-3)',
                      flexWrap: 'wrap',
                    }}
                  >
                    <div style={{ display: 'flex', gap: 'var(--sp-2)', flexWrap: 'wrap' }}>
                      {selected.github && (
                        <LinkButton href={selected.github} variant="primary" id={`modal-gh-${selected.slug}`}>
                          <GitHubIcon size={13} />
                          GitHub Repository
                        </LinkButton>
                      )}
                      {selected.liveDemo && (
                        <LinkButton href={selected.liveDemo} variant="secondary" id={`modal-demo-${selected.slug}`}>
                          <ExternalLink size={13} />
                          Live Demo
                        </LinkButton>
                      )}
                      {selected.additionalLinks?.map(l => (
                        <LinkButton key={l.label} href={l.url} variant="secondary">
                          {l.label}
                        </LinkButton>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: 'var(--text-meta)',
                        color: 'var(--color-fg-3)',
                        padding: '6px 4px',
                      }}
                    >
                      Close
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  )
}

function DetailRow({ label, text }: { label: string; text: string }) {
  return (
    <div className="detail-row" style={{ display: 'flex', gap: 'var(--sp-4)', alignItems: 'baseline' }}>
      <span
        className="detail-row-label"
        style={{
          fontSize: '10px',
          fontWeight: 700,
          letterSpacing: '0.13em',
          textTransform: 'uppercase',
          color: 'var(--color-fg-3)',
          flexShrink: 0,
          minWidth: '84px',
        }}
      >
        {label}
      </span>
      <p style={{ fontSize: 'var(--text-small)', color: 'var(--color-fg-2)', lineHeight: 'var(--text-small-leading)' }}>
        {text}
      </p>
    </div>
  )
}
