import type { Metadata } from 'next'
import Link from 'next/link'
import { projects } from '@/data/projects'
import ProjectsShowcase from '@/components/projects/ProjectsShowcase'
import Footer from '@/components/sections/Footer'
import FadeIn from '@/components/ui/FadeIn'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Projects - Ninad Belorkar',
  description: 'All projects by Ninad Belorkar - software engineering, cloud infrastructure, AI integration, and testing.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects - Ninad Belorkar',
    description: 'All projects by Ninad Belorkar.',
    url: 'https://ninadbelorkar.space/projects',
  },
}

export default function ProjectsPage() {
  return (
    <>
      <main style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)' }}>

        {/* Page header */}
        <div
          className="c"
          style={{ paddingTop: 'var(--sp-12)', paddingBottom: 'var(--sp-10)' }}
        >
          <FadeIn>
            <Link
              href="/"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                fontSize: 'var(--text-meta)', color: 'var(--color-fg-3)',
                marginBottom: 'var(--sp-8)', transition: 'color 0.15s',
              }}
            >
              <ArrowLeft size={13} /> Back
            </Link>
          </FadeIn>
          <FadeIn delay={0.06}>
            <h1 style={{
              fontSize: 'var(--text-h1)',
              fontWeight: 'var(--text-h1-weight)',
              letterSpacing: 'var(--text-h1-tracking)',
              color: 'var(--color-fg)',
              marginBottom: 'var(--sp-3)',
            }}>
              Projects
            </h1>
            <p style={{ fontSize: 'var(--text-body)', color: 'var(--color-fg-2)', lineHeight: 'var(--text-body-leading)', maxWidth: '480px' }}>
              Things I&apos;ve built: software engineering, cloud infrastructure, AI integration, and testing.
            </p>
          </FadeIn>
        </div>

        {/* Clean minimal project cards with morphing detail modal */}
        <div className="s" style={{ borderTop: 'var(--border-1)', backgroundColor: 'var(--color-bg-2)' }}>
          <div className="c">
            <FadeIn><span className="eyebrow">All Projects</span></FadeIn>
            <ProjectsShowcase projects={projects} />
          </div>
        </div>

      </main>
      <Footer />
    </>
  )
}
