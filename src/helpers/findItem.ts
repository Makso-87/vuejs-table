import type { Ref } from 'vue'
import type { TData } from '@/types'

export const findItem = (data: Ref<TData[]>, id: number): TData | undefined => {
  return data.value.find((item) => item.id === id)
}
