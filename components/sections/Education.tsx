import Image from 'next/image'
import { education } from '@/data/education'
import FadeIn from '@/components/ui/FadeIn'

export default function Education() {
  return (
    <section
      id="education"
      aria-label="Education"
      className="s"
      style={{ backgroundColor: 'var(--color-bg)', borderTop: 'var(--border-1)' }}
    >
      <div className="c">
        <FadeIn><span className="eyebrow">Education</span></FadeIn>

        {education.map((edu, i) => (
          <FadeIn key={edu.institution} delay={i * 0.06}>
            <article
              aria-label={`${edu.degree} at ${edu.institution}`}
              style={{
                paddingBottom: i < education.length - 1 ? 'var(--sp-8)' : 0,
                marginBottom: i < education.length - 1 ? 'var(--sp-8)' : 0,
                borderBottom: i < education.length - 1 ? 'var(--border-1)' : 'none',
              }}
            >
              <div
                className="exp-header"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 'var(--sp-4)',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-3)', flexWrap: 'wrap', marginBottom: 'var(--sp-2)' }}>
                    <h3
                      style={{
                        fontSize: 'var(--text-title)',
                        fontWeight: 'var(--text-title-weight)',
                        letterSpacing: 'var(--text-title-tracking)',
                        color: 'var(--color-fg)',
                        lineHeight: 1.2,
                      }}
                    >
                      {edu.institution}
                    </h3>

                    {edu.logo && (
                      <Image
                        src={edu.logo}
                        alt={`${edu.institution} logo`}
                        width={22}
                        height={30}
                        style={{ width: '22px', height: '30px', objectFit: 'contain', flexShrink: 0 }}
                      />
                    )}
                  </div>

                  <p
                    style={{
                      fontSize: 'var(--text-body)',
                      color: 'var(--color-fg-2)',
                      lineHeight: 'var(--text-body-leading)',
                    }}
                  >
                    {edu.degree}
                  </p>
                </div>

                <div className="exp-meta" style={{ textAlign: 'right', flexShrink: 0, paddingTop: '2px' }}>
                  <time
                    style={{
                      display: 'block',
                      fontSize: 'var(--text-meta)',
                      color: 'var(--color-fg-3)',
                    }}
                  >
                    {edu.period}
                  </time>
                  {edu.location && (
                    <p
                      style={{
                        fontSize: 'var(--text-meta)',
                        color: 'var(--color-fg-3)',
                        marginTop: '2px',
                      }}
                    >
                      {edu.location}
                    </p>
                  )}
                </div>
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
