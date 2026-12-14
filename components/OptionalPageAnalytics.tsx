'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const SITE_ORIGIN = 'https://claude.humanitarians.ai'
const PUBLIC_PAGES = new Set(["/", "/about", "/criteria", "/books", "/essays", "/projects", "/talks", "/tools", "/videos"])
const KEY = 'hai-optional-google-analytics-v1'
const ENABLED = process.env.NEXT_PUBLIC_ENABLE_GOOGLE_ANALYTICS === 'true'

function mayOfferAnalytics() {
  const browser = navigator as Navigator & { globalPrivacyControl?: boolean }
  return ENABLED && window.location.origin === SITE_ORIGIN
    && browser.globalPrivacyControl !== true && browser.doNotTrack !== '1'
}

export default function OptionalPageAnalytics() {
  const path = usePathname()
  const [available, setAvailable] = useState(false)
  const [optedIn, setOptedIn] = useState(false)
  const optedInNow = useRef(false)
  useEffect(() => {
    if (!mayOfferAnalytics()) return
    setAvailable(true)
    const refresh = () => {
      let next = false
      try { next = window.localStorage.getItem(KEY) === 'on' } catch {}
      optedInNow.current = next
      setOptedIn(next)
    }
    refresh()
    const onStorage = (event: StorageEvent) => {
      if (event.key === KEY || event.key === null) refresh()
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  function choose(next: boolean) {
    optedInNow.current = next
    setOptedIn(next)
    try { window.localStorage.setItem(KEY, next ? 'on' : 'off') } catch {}
  }

  if (!available || path === null || !PUBLIC_PAGES.has(path)) return null
  return (
    <aside aria-label="Optional Google Analytics" style={{ maxWidth: '70rem', margin: '0 auto', padding: '1rem', fontSize: '0.875rem' }}>
      <details>
        <summary style={{ cursor: 'pointer' }}>Optional Google Analytics: {optedIn ? 'on' : 'off'}</summary>
        <p>With your permission, we count visits to selected public pages with Google Analytics. We do not send search terms, form answers, or referring URLs. You can change your choice here at any time.</p>
        <button type="button" onClick={() => choose(!optedIn)}>
          {optedIn ? 'Turn off Google Analytics' : 'Allow Google Analytics'}
        </button>
      </details>
      {optedIn && <iframe
        key={path}
        title="Optional page visit measurement"
        src="/analytics/ga4-bridge.html"
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        hidden
        onLoad={event => {
          // The sandbox has an opaque origin. Pass only a known public route, never a full URL.
          if (optedInNow.current && mayOfferAnalytics() && window.location.pathname === path) {
            event.currentTarget.contentWindow?.postMessage({ type: 'hai-public-page-view-v1', path }, '*')
          }
        }}
      />}
    </aside>
  )
}
