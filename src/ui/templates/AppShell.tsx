import type { ReactNode } from 'react'
import { PageHeader } from '../molecules/PageHeader'
import Nav from '../organisms/Nav'

export function AppShell({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <main className="shell">
      <PageHeader eyebrow={eyebrow} title={title}><Nav /></PageHeader>
      {children}
    </main>
  )
}
