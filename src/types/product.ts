export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  imageAlt: string
}

export interface CartItem {
  productId: Product['id']
  quantity: number
}
