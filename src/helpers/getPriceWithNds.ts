const percentRatio = 100
export const getPriceWithNds = (price: number, nds: number) => {
  return new Intl.NumberFormat('ru-RU').format(price + price * (nds / percentRatio))
}
