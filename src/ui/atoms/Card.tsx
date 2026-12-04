import { Paper } from '@mantine/core'
import type { PaperProps } from '@mantine/core'
import type { ReactNode } from 'react'

export function Card({ className, children, ...props }: PaperProps & { children?: ReactNode }) {
  const classes = ['card', className].filter(Boolean).join(' ')
  return (
    <Paper withBorder={false} className={classes} {...props}>
      {children}
    </Paper>
  )
}
