import { Textarea as MantineTextarea } from '@mantine/core'
import type { TextareaProps } from '@mantine/core'

export function Textarea(props: TextareaProps) {
  return <MantineTextarea radius="md" withAsterisk={false} {...props} />
}
