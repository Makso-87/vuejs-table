import type { TData } from '@/types'

export const log = (fn: (value?: unknown) => TData): ((value: unknown) => void) => {
  return (value?: unknown) => {
    const result = fn(value)

    if (result) {
      // Используем методы JSON чтобы избавиться от Proxy объекта для удобства просморта лога
      console.log('[row]', JSON.parse(JSON.stringify(result)))
    }
  }
}
