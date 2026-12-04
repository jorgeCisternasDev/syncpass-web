import type { ReactNode } from 'react'
import { Table } from '../atoms/Table'

export function DataTable({ headers, children }: { headers: string[]; children: ReactNode }) {
  return (
    <Table>
      <thead>
        <tr>{headers.map((header) => <th key={header}>{header}</th>)}</tr>
      </thead>
      <tbody>{children}</tbody>
    </Table>
  )
}
