import { Text, Title } from '@mantine/core'
import { Card } from '../atoms/Card'

export function StatCard({ label, value, detail }: { label: string; value: string | number; detail?: string }) {
  return (
    <Card>
      <Text size="xs" tt="uppercase" c="dimmed" fw={700}>{label}</Text>
      <Title order={2} mt={4}>{value}</Title>
      {detail && <Text size="sm" c="dimmed" mt={4}>{detail}</Text>}
    </Card>
  )
}
