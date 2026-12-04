import { Badge as MantineBadge } from '@mantine/core'
import type { BadgeProps } from '@mantine/core'

export function Badge(props: BadgeProps) {
  return <MantineBadge radius="sm" {...props} />
}
