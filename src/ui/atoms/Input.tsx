import { TextInput } from '@mantine/core'
import type { TextInputProps } from '@mantine/core'

export function Input(props: TextInputProps) {
  return <TextInput radius="md" withAsterisk={false} {...props} />
}
