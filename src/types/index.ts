export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  sizes: string[]
  colors: string[]
  images: string[]
  stock: number
  is_new: boolean
  is_featured: boolean
  sku: string
  created_at: string
}

export interface CartItem {
  product: Product
  quantity: number
  selectedSize: string
}

export interface Order {
  id: string
  order_number: string
  full_name: string
  mobile: string
  email?: string
  city: string
  area: string
  address: string
  postal_code?: string
  order_note?: string
  payment_method: string
  status: string
  subtotal: number
  delivery_charge: number
  total: number
  created_at: string
}

export interface OrderItem {
  order_id: string
  product_id: string
  product_name: string
  product_image: string
  selected_size: string
  quantity: number
  unit_price: number
  total_price: number
}
