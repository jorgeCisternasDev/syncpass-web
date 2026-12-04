import { Button as MantineButton } from '@mantine/core'
import type { ButtonProps as MantineButtonProps } from '@mantine/core'
import type { ButtonHTMLAttributes } from 'react'

type Props = MantineButtonProps & ButtonHTMLAttributes<HTMLButtonElement>

export function Button(props: Props) {
  return <MantineButton radius="md" {...props} />
}
