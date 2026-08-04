"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import ThemeToggle from "@/components/ThemeToggle"

const baseButtonStyles = "inline-flex h-10 items-center justify-center rounded-md px-8 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
const headerButtonStyles = "bg-primary text-primary-foreground shadow hover:bg-primary/90 dark:border dark:border-input dark:bg-background dark:text-foreground dark:shadow-sm dark:hover:bg-accent dark:hover:text-accent-foreground"

// Links to the main humanitarians.ai site so visitors can navigate back
const HAI_NAV = [
  { name: "AI+1",     href: "https://humanitarians.ai/ai1" },
  { name: "Fellows",  href: "https://humanitarians.ai/fellows" },
  { name: "Projects", href: "https://humanitarians.ai/projects" },
  { name: "Videos",   href: "https://humanitarians.ai/videos" },
]

// This site's own section
const SITE_NAV = [
  { name: "Directory", href: "/" },
  { name: "Criteria",  href: "/criteria" },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen])

  const isSiteActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container px-4 md:px-6 mx-auto flex h-16 items-center justify-between">
        <div className="flex items-center gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold tracking-tighter">Humanitarians AI</span>
          </Link>
          <nav className="hidden lg:flex gap-6">
            {/* HAI site links — get back to the main org */}
            {HAI_NAV.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-foreground/60 transition-colors hover:text-foreground/80"
              >
                {item.name}
              </a>
            ))}
            {/* Divider */}
            <span className="h-5 w-px self-center bg-border" />
            {/* This site's sections */}
            {SITE_NAV.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-foreground/80",
                  isSiteActive(item.href) ? "text-foreground" : "text-foreground/60",
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-4">
            <a href="https://www.youtube.com/@humanitariansai" target="_blank" rel="noopener noreferrer">
              <button className={cn(baseButtonStyles, headerButtonStyles)}>YouTube</button>
            </a>
            <a href="https://humanitariansai.substack.com/" target="_blank" rel="noopener noreferrer">
              <button className={cn(baseButtonStyles, headerButtonStyles)}>Substack</button>
            </a>
            <a href="https://open.spotify.com/artist/3cj3R4pDpYQHaWx0MM2vFV" target="_blank" rel="noopener noreferrer">
              <button className={cn(baseButtonStyles, headerButtonStyles)}>Spotify</button>
            </a>
            <a href="https://humanitarians.ai/donate" target="_blank" rel="noopener noreferrer">
              <button className={cn(baseButtonStyles, headerButtonStyles)}>Donate</button>
            </a>
          </div>
          <ThemeToggle />
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring lg:hidden"
            aria-label="Toggle menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden">
          <div
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          <div ref={menuRef} className="fixed inset-x-0 top-16 z-50 mt-px bg-background border-b p-6 shadow-lg">
            <nav className="flex flex-col space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">humanitarians.ai</p>
              {HAI_NAV.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-medium text-foreground/60 transition-colors hover:text-foreground/80"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <p className="pt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">this site</p>
              {SITE_NAV.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "text-base font-medium transition-colors hover:text-foreground/80",
                    isSiteActive(item.href) ? "text-foreground" : "text-foreground/60",
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col gap-4 mt-4 pt-4 border-t">
                <a href="https://www.youtube.com/@humanitariansai" target="_blank" rel="noopener noreferrer" className="text-base font-medium">YouTube</a>
                <a href="https://humanitariansai.substack.com/" target="_blank" rel="noopener noreferrer" className="text-base font-medium">Substack</a>
                <a href="https://open.spotify.com/artist/3cj3R4pDpYQHaWx0MM2vFV" target="_blank" rel="noopener noreferrer" className="text-base font-medium">Spotify</a>
                <a href="https://humanitarians.ai/donate" target="_blank" rel="noopener noreferrer">
                  <button className={cn(baseButtonStyles, headerButtonStyles, "w-full")}>Donate</button>
                </a>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
