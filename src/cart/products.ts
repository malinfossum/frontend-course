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
