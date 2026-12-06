import Image from 'next/image'
import { Mail } from 'lucide-react'
import { social } from '@/data/social'
import { GitHubIcon, InstagramIcon, LinkedInIcon } from '@/components/ui/SocialIcons'

export default function Footer() {
  return (
    <footer
      aria-label="Site footer"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderTop: 'var(--border-1)',
        paddingTop: 'var(--sp-6)',
        paddingBottom: '96px', /* clearance for floating dock */
      }}
    >
      <div
        className="c"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--sp-4)' }}
      >
        {/* Left: name + subtitle */}
        <div>
          <p style={{ fontSize: 'var(--text-meta)', fontWeight: 700, color: 'var(--color-fg)', marginBottom: '2px' }}>
            Ninad Belorkar
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <p style={{ fontSize: 'var(--text-meta)', color: 'var(--color-fg-3)' }}>
              Software Intern at ifm
            </p>
            <Image
              src="/images/experience/ifm.png"
              alt="ifm logo"
              width={16}
              height={16}
              style={{ width: '16px', height: '16px', borderRadius: '50%', objectFit: 'contain', flexShrink: 0 }}
            />
          </div>
        </div>

        {/* Right: tagline + social icons */}
        <div
          className="footer-right"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--sp-3)' }}
        >
          <p style={{ fontSize: 'var(--text-meta)', color: 'var(--color-fg-3)', letterSpacing: '-0.005em' }}>
            Learning technology. Building solutions. Growing as an engineer.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-4)', flexWrap: 'wrap' }}>
            <a href={social.email} aria-label="Email" className="footer-social-link">
              <Mail size={16} />
            </a>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="footer-social-link"
            >
              <LinkedInIcon size={16} />
            </a>
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="footer-social-link"
            >
              <GitHubIcon size={16} />
            </a>
            {social.instagram && (
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="footer-social-link"
              >
                <InstagramIcon size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
