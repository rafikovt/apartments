import { defineStore } from 'pinia'

export type Rooms = 1 | 2 | 3 | 4

export interface Filters {
  rooms: Rooms[]
  price: [number, number]
  area: [number, number]
}

type SortKey = 'price' | 'area' | 'floor' | 'rooms' | 'number'
interface State {
  filters: Filters
  items: any[]
  total: number
  loading: boolean
  locked: boolean
  skip: number
  limit: number
  hasMore: boolean
  sortKey: SortKey
  sortDir: 'asc' | 'desc'
}

export const useApartmentsStore = defineStore('apartments', {
  state: (): State => ({
    filters: {
      rooms: [2],
      price: [5_500_000, 18_900_000],
      area: [33, 123]
    },
    items: [],
    total: 0,
    loading: false,
    locked: false,
    skip: 0,
    limit: 20,
    hasMore: false,
    sortKey: 'price',
    sortDir: 'asc'
  }),
  getters: {
    formattedTotal: (s) => s.total.toLocaleString('ru-RU')
  },
  actions: {
    setSort(key: SortKey) {
      if (this.sortKey === key) {
        this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc'
      } else {
        this.sortKey = key
        this.sortDir = 'asc'
      }
      this.fetchFirst()
    },
    async fetchFirst() {
      this.skip = 0
      this.items = []
      await this.fetchMore(true)
    },
    async fetchMore(reset = false) {
      if (this.loading) return
      this.loading = true
      this.locked = true
      try {
        const params = new URLSearchParams({
          rooms: this.filters.rooms.join(','),
          priceMin: String(this.filters.price[0]),
          priceMax: String(this.filters.price[1]),
          areaMin: String(this.filters.area[0]),
          areaMax: String(this.filters.area[1]),
          skip: String(this.skip),
          limit: String(this.limit),
          sortKey: this.sortKey,
          sortDir: this.sortDir
        })
        const res = await $fetch('/api/apartments', { query: Object.fromEntries(params as any) }) as any
        if (reset) this.items = res.items
        else this.items.push(...res.items)
        this.total = res.total
        this.hasMore = res.hasMore
        this.skip += this.limit
        this.loading = false
        setTimeout(() => (this.locked = false), 150)
      } catch (e) {
        console.error(e)
      }
    }
  }
})
