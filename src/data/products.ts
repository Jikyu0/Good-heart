import type { Product } from '../types/product'

export const products: Product[] = [
  {
    id: '23432252',
    name: 'Necklace of Butterfly',
    description: 'Beautiful necklace with butterfly design.',
    price: 25.99,
    image: 'assets/butterfly.jfif',
    imageAlt: 'Silver butterfly necklace with delicate crystal details',
  },
  {
    id: '23432253',
    name: 'Necklace of Heart',
    description: 'Heart-shaped necklace.',
    price: 19.99,
    image: 'assets/heart.jfif',
    imageAlt: 'Delicate heart-shaped pendant necklace',
  },
  {
    id: '23432254',
    name: 'Necklace of Flowers',
    description: 'Charming necklace with flower patterns.',
    price: 45.99,
    image: 'assets/flowers.jfif',
    imageAlt: 'Floral necklace with small flower details',
  },
  {
    id: '23432255',
    name: 'Necklace of Coquette',
    description: 'Elegant necklace for coquette fashion.',
    price: 35.99,
    image: 'assets/coquette.jfif',
    imageAlt: 'Coquette-inspired necklace with a bow detail',
  },
]

export const findProduct = (id: string) => products.find((product) => product.id === id)
