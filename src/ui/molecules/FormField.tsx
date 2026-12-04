import type { TextInputProps } from '@mantine/core'
import { Input } from '../atoms/Input'

export function FormField({ label, ...props }: TextInputProps) {
  return <Input label={label} {...props} />
}
