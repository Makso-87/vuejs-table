import type { TData, TTableColumn } from './types'

export const INPUT_PLACEHOLDER_TEXT = 'Введите значение'
export const INPUT_DATE_PLACEHOLDER_TEXT = 'Введите дату'
export const TABLE_HEADERS: TTableColumn[] = [
  {
    key: 'steName',
    title: 'Наименование СТЕ',
    sorter: (row1: TData, row2: TData) => row1.steName.localeCompare(row2.steName),
    width: '300px',
    align: 'center',
    cellProps: () => ({ style: 'text-align: left;' }),
  },
  {
    key: 'isActual',
    title: 'В наличии',
    width: '100px',
    align: 'center',
  },
  {
    key: 'priceEndDate',
    title: 'Срок действия предоставленных сведений',
    align: 'center',
    width: '150px',
  },
  {
    key: 'priceNotNds',
    title: 'Цена, руб. без НДС',
    align: 'center',
    width: '160px',
  },
  {
    key: 'nds',
    title: 'НДС, %',
    align: 'center',
    width: '160px',
  },
  {
    key: 'price',
    title: 'Цена, руб. с НДС',
    width: '150px',
    align: 'center',
  },
  {
    key: 'fillEndDate',
    title: 'Срок заполнения',
    width: '100px',
    align: 'center',
  },
]
