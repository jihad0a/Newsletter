import { useState, useEffect, useRef } from 'react'
import { supabase } from '../lib/supabase'
import { Product } from '../types'

// Simple in-memory cache to avoid duplicate requests
const cache = new Map<string, { data: Product[], timestamp: number }>()
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

function normalizeArrayField<T = string>(field: any, fallback: T[] = []): T[] {
  if (Array.isArray(field)) return field
  if (typeof field === 'string') {
    const trimmed = field.trim()
    if (!trimmed) return fallback

    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      try {
        const parsed = JSON.parse(trimmed)
        return Array.isArray(parsed) ? parsed : fallback
      } catch {
        // continue to fallback below
      }
    }

    if (/^(https?:\/\/|\/)/.test(trimmed)) {
      return [trimmed as unknown as T]
    }

    if (trimmed.includes(',')) {
      return trimmed.split(',').map(item => item.trim()).filter(Boolean) as unknown as T[]
    }

    return [trimmed as unknown as T]
  }
  return fallback
}

export function useProducts(filters?: {
  category?: string
  featured?: boolean
  isNew?: boolean
  limit?: number
}) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const mountedRef = useRef(true)
  const [retryCount, setRetryCount] = useState(0)
  const [fetchKey, setFetchKey] = useState(0) // Used to force refetch

  // Create a stable cache key
  const cacheKey = JSON.stringify({ ...filters, fetchKey })

  const refetch = () => {
    setFetchKey(prev => prev + 1)
    setRetryCount(0)
  }

  useEffect(() => {
    mountedRef.current = true
    
    async function fetchProducts() {
      // Check cache first
      const cached = cache.get(cacheKey)
      if (cached && Date.now() - cached.timestamp < CACHE_DURATION && !fetchKey) {
        if (mountedRef.current) {
          setProducts(cached.data)
          setLoading(false)
        }
        return
      }

      if (mountedRef.current) {
        setLoading(true)
        setError(null)
      }
      
      try {
        let query = supabase.from('products').select('*')

        if (filters?.category && filters.category !== 'ALL') {
          query = query.eq('category', filters.category)
        }
        if (filters?.featured) {
          query = query.eq('is_featured', true)
        }
        if (filters?.isNew) {
          query = query.eq('is_new', true)
        }
        if (filters?.limit) {
          query = query.limit(filters.limit)
        }

        query = query.order('created_at', { ascending: false })

        const { data, error: supabaseError } = await query

        if (!mountedRef.current) return

        if (supabaseError) {
          throw supabaseError
        } else {
          const productsData = (data || []).map((product: any) => ({
            ...product,
            images: normalizeArrayField<string>(product.images, []),
            sizes: normalizeArrayField<string>(product.sizes, ['M']),
            colors: normalizeArrayField<string>(product.colors, []),
          }))
          setProducts(productsData)
          setError(null)
          // Cache the result
          cache.set(cacheKey, { data: productsData, timestamp: Date.now() })
        }
      } catch (err: any) {
        console.error('Error fetching products:', err)
        if (retryCount < 3) {
          const nextRetry = retryCount + 1
          setRetryCount(nextRetry)
          setTimeout(() => setFetchKey(prev => prev + 1), 1000 * nextRetry)
          return
        }
        if (mountedRef.current) {
          setError(err.message || 'Failed to load products from archive')
          setProducts([])
        }
      } finally {
        if (mountedRef.current) {
          setLoading(false)
        }
      }
    }

    fetchProducts()
    
    return () => {
      mountedRef.current = false
    }
  }, [cacheKey, fetchKey])

  return { products, loading, error, refetch }
}

export function useProduct(id: string) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const retryCount = useRef(0)
  const maxRetries = 3

  useEffect(() => {
    async function fetchProduct() {
      if (!id) {
        setError('Invalid product ID')
        setLoading(false)
        setProduct(null)
        return
      }
      
      setLoading(true)
      setError(null)
      
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single()

        if (error) {
          throw error
        } else {
          setProduct(data)
          setError(null)
        }
      } catch (err) {
        console.error('Error fetching product:', err)
        if (retryCount.current < maxRetries) {
          retryCount.current++
          setTimeout(() => fetchProduct(), 1000 * retryCount.current) // Exponential backoff
        } else {
          setError(err.message || 'Failed to load product')
        }
      } finally {
        setLoading(false)
      }
    }

    retryCount.current = 0
    fetchProduct()
  }, [id])

  return { product, loading, error }
}
