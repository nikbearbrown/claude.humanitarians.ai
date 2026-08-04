import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Cookie Policy — claude.humanitarians.ai',
  description: 'Cookie policy for claude.humanitarians.ai',
}

export default function CookiePolicyPage() {
  redirect('/privacy#cookies')
}
