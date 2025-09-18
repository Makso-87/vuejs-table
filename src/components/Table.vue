<template>
  <n-data-table :columns="columns" :data="data"></n-data-table>
</template>

<script lang="ts">
import { ref, h } from 'vue'
import { NDataTable, NDatePicker, NInputNumber, NSwitch } from 'naive-ui'

import type { TData, TTableColumn } from '@/types'
import { INPUT_DATE_PLACEHOLDER_TEXT, INPUT_PLACEHOLDER_TEXT, TABLE_HEADERS } from '@/constants'
import { defaultData } from '@/data'
import { log } from '@/helpers/log'
import { findItem } from '@/helpers/findItem'
import { getDateString } from '@/helpers/getDateString'
import { getPriceWithNds } from '@/helpers/getPriceWithNds'

export default {
  components: {
    NDataTable,
  },
  name: 'Table',
  setup() {
    const data = ref([...defaultData])
    const columnsMap: Record<string, Pick<TTableColumn, 'render'>> = {
      steName: {},
      price: {},
      fillEndDate: {},
      isActual: {
        render: (row: TData) => {
          return h(NSwitch, {
            value: row.isActual,
            'on-update:value': log(() => {
              const dataItem = findItem(data, row.id)

              if (dataItem) {
                dataItem.isActual = !dataItem.isActual

                return dataItem
              }

              return row
            }),
          })
        },
      },
      priceEndDate: {
        render: (row: TData) => {
          return h(NDatePicker, {
            placeholder: INPUT_DATE_PLACEHOLDER_TEXT,
            format: 'dd.MM.yyyy',
            'on-update:value': log((value) => {
              const dataItem = findItem(data, row.id)

              if (dataItem) {
                dataItem.priceEndDate = getDateString(value as number)

                return dataItem
              }

              return row
            }),
          })
        },
      },
      priceNotNds: {
        render: (row: TData) => {
          return h(NInputNumber, {
            placeholder: INPUT_PLACEHOLDER_TEXT,
            'show-button': false,
            'on-update:value': log((value) => {
              const dataItem = findItem(data, row.id)

              if (dataItem) {
                dataItem.priceNotNds = value as number
                dataItem.price = getPriceWithNds(dataItem.priceNotNds, dataItem.nds)

                return dataItem
              }

              return row
            }),
          })
        },
      },
      nds: {
        render: (row: TData) => {
          return h(NInputNumber, {
            placeholder: INPUT_PLACEHOLDER_TEXT,
            'show-button': false,
            'on-update:value': log((value: unknown) => {
              const dataItem = findItem(data, row.id)

              if (dataItem) {
                dataItem.nds = value as number
                dataItem.price = getPriceWithNds(dataItem.priceNotNds, dataItem.nds)

                return dataItem
              }

              return row
            }),
          })
        },
      },
    }

    const columns = TABLE_HEADERS.map((column) => {
      return {
        ...column,
        ...columnsMap[column.key],
      }
    })

    return {
      columns,
      data,
    }
  },
}
</script>

<style scoped></style>
