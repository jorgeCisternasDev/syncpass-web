import { NativeSelect } from '@mantine/core'
import type { NativeSelectProps } from '@mantine/core'

export function Select(props: NativeSelectProps) {
  return <NativeSelect radius="md" withAsterisk={false} {...props} />
}
