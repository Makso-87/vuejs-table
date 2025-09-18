export const getDateString = (value?: number) => {
  const date = value ? new Date(value) : new Date()

  return date.toLocaleDateString()
}
