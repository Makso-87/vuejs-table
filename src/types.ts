import type { TableColumn } from 'naive-ui/es/data-table/src/interface'

export type TTableColumn = {
  key: string
  render?: (row: TData) => void
  sorter?: (row1: TData, row2: TData) => number
} & Partial<TableColumn>

export type TData = {
  id: number
  steName: string
  isActual: boolean
  priceEndDate: string
  priceNotNds: number
  nds: number
  price: string
  fillEndDate: string
}
