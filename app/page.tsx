import type { Metadata } from 'next'
import Link from 'next/link'
import { getEntries, CATALOG_META } from '@/data/catalog/entries'
import CatalogSearch from '@/components/CatalogSearch/CatalogSearch'

export const metadata: Metadata = {
  title: 'claude.humanitarians.ai — HAI Research',
  description: 'How do you algorithmically find the best tools for Claude in a sea of 59,000+? Humanitarians AI fellows build and test discovery, ranking, audit, and dedup methods.',
}

const hr = (
  <hr style={{ border: 'none', borderTop: '1px solid var(--p-border)', margin: 0 }} />
)

const researchAreas = [
  {
    label: 'Discovery',
    description: 'Crawling GitHub, the claude.ai marketplace, and community indexes to find candidate tools at scale — then filtering to what is actually installable.',
  },
  {
    label: 'Ensemble Ranking',
    description: 'Combining multiple signals algorithmically: install success rate, risk scan results, code-to-prose ratio, commit activity, and star count — no single metric is sufficient.',
  },
  {
    label: 'Audit Pipeline',
    description: 'Sandboxed install checks, static risk scans (outbound network calls, exec patterns, prompt-injection strings), and triviality filters on each candidate. Each audit is signed with the commit SHA it ran against.',
  },
  {
    label: 'Dedup & Clustering',
    description: 'Identifying near-identical tools by code-similarity clustering and verifying whether the clusters are genuine duplicates or independent implementations of the same idea.',
  },
]

export default function Home() {
  const entries = getEntries()
  const { entriesListed, entriesTested, lastAuditDate } = CATALOG_META

  return (
    <div style={{ background: 'var(--p-bg)', minHeight: '100vh' }}>

      {/* Hero — research question */}
      <section style={{
        padding: 'clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px) clamp(40px, 5vw, 60px)',
        maxWidth: '860px',
      }}>
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '11px',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--p-ink-muted)',
          marginBottom: '20px',
        }}>
          claude.humanitarians.ai · HAI Fellows Research Project
        </p>
        <h1 style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(28px, 4.5vw, 52px)',
          fontWeight: 700,
          lineHeight: 1.15,
          color: 'var(--p-ink)',
          letterSpacing: '-0.02em',
          marginBottom: '28px',
        }}>
          How do you algorithmically find the best tools for Claude in a sea of 59,000+?
        </h1>
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '17px',
          lineHeight: 1.7,
          color: 'var(--p-ink-soft)',
          maxWidth: '640px',
          marginBottom: '16px',
        }}>
          This is an active research project. Humanitarians AI fellows build and test the methods — discovery pipelines, ensemble ranking signals, sandboxed audits, dedup clustering — and publish the results that hold up to scrutiny.
        </p>
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '15px',
          lineHeight: 1.7,
          color: 'var(--p-ink-muted)',
          maxWidth: '640px',
        }}>
          The catalog below is the publication surface. Every listing requires a completed audit signed with the commit SHA it ran against. The research is the process; the catalog is the evidence.
        </p>
      </section>

      {hr}

      {/* Four research areas */}
      <section style={{
        padding: 'clamp(40px, 5vw, 64px) clamp(24px, 5vw, 80px)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '32px',
        maxWidth: '1100px',
      }}>
        {researchAreas.map(area => (
          <div key={area.label}>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--p-vermilion)',
              fontWeight: 600,
              marginBottom: '8px',
            }}>
              {area.label}
            </p>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              lineHeight: 1.65,
              color: 'var(--p-ink-soft)',
            }}>
              {area.description}
            </p>
          </div>
        ))}
      </section>

      {hr}

      {/* Get involved */}
      <section style={{
        padding: 'clamp(32px, 4vw, 48px) clamp(24px, 5vw, 80px)',
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
        flexWrap: 'wrap',
      }}>
        <p style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '15px',
          color: 'var(--p-ink-soft)',
          lineHeight: 1.6,
          maxWidth: '480px',
          margin: 0,
        }}>
          Fellows contribute discovery runs, audit methodology, and ranking experiments. Research happens in the open — findings ship to this catalog when they pass scrutiny.
        </p>
        <a
          href="https://humanitarians.ai/fellows"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '14px',
            fontWeight: 600,
            color: 'var(--hai-white)',
            background: 'var(--hai-blood-red)',
            border: '1px solid var(--hai-blood-red)',
            borderRadius: '6px',
            padding: '10px 20px',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            transition: 'opacity 0.15s',
            display: 'inline-block',
          }}
        >
          Join as a Fellow →
        </a>
        <Link
          href="/criteria"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '14px',
            fontWeight: 500,
            color: 'var(--p-ink)',
            border: '1px solid var(--p-border-strong)',
            borderRadius: '6px',
            padding: '10px 20px',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            display: 'inline-block',
          }}
        >
          See listing criteria
        </Link>
      </section>

      {hr}

      {/* Stats bar */}
      <section style={{
        padding: 'clamp(20px, 3vw, 36px) clamp(24px, 5vw, 80px)',
        display: 'flex',
        gap: '40px',
        flexWrap: 'wrap',
        borderBottom: '1px solid var(--p-border)',
      }}>
        {[
          { label: 'Entries listed', value: entriesListed.toString() },
          { label: 'Entries tested', value: entriesTested.toString() },
          { label: 'Last audit', value: lastAuditDate || '—' },
        ].map(stat => (
          <div key={stat.label}>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: 'var(--p-ink-muted)',
              marginBottom: '4px',
            }}>
              {stat.label}
            </p>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '28px',
              fontWeight: 700,
              color: 'var(--p-ink)',
              lineHeight: 1,
            }}>
              {stat.value}
            </p>
          </div>
        ))}
      </section>

      {/* Directory grid + search */}
      <section style={{
        padding: 'clamp(32px, 4vw, 56px) clamp(24px, 5vw, 80px)',
      }}>
        <CatalogSearch entries={entries} />
      </section>

    </div>
  )
}
