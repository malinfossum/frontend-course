export type Product = {
  id: number
  name: string
  price: number
}

export type CartItem = {
  productId: number
  quantity: number
}

export const products: Product[] = [
  { id: 1, name: 'Notebook', price: 89 },
  { id: 2, name: 'Thermo mug', price: 199 },
  { id: 3, name: 'Tote bag', price: 129 },
]

export function productOf(productId: number): Product | undefined {
  return products.find((product) => product.id === productId)
}

// An unknown id costs nothing, so a stale cart line never breaks the total.
export function priceOf(productId: number): number {
  return productOf(productId)?.price ?? 0
}
