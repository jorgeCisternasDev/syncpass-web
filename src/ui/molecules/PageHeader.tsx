import { Text, Title } from '@mantine/core'
import type { ReactNode } from 'react'

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="topbar">
      <div>
        <Text className="eyebrow" size="xs" tt="uppercase" fw={700}>{eyebrow}</Text>
        <Title order={1}>{title}</Title>
      </div>
      {children}
    </header>
  )
}
