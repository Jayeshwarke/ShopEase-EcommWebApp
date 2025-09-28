import { User, Product, Order, OrderItem, CartItem, Role, OrderStatus } from '@prisma/client'

export type { User, Product, Order, OrderItem, CartItem, Role, OrderStatus }

export interface ProductWithImage extends Product {
  imageUrl: string
}

export interface CartItemWithProduct extends CartItem {
  product: Product
}

export interface OrderWithItems extends Order {
  items: (OrderItem & { product: Product })[]
}

export interface UserWithOrders extends User {
  orders: OrderWithItems[]
}

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginationParams {
  page?: number
  limit?: number
  search?: string
  category?: string
  sortBy?: 'name' | 'price' | 'createdAt'
  sortOrder?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}
