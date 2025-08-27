import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

interface Query {
  rooms?: string // "1,2,3"
  priceMin?: string
  priceMax?: string
  areaMin?: string
  areaMax?: string
  skip?: string
  limit?: string
  sortKey?: 'price' | 'area' | 'floor' | 'rooms' | 'number'
  sortDir?: 'asc' | 'desc'
}

export default defineEventHandler(async (event) => {
  const q = getQuery<Query>(event)
  const filePath = resolve(process.cwd(), 'server/data/apartments.json')
  const json = await readFile(filePath, 'utf8')
  const all = JSON.parse(json) as Array<any>

  // Фильтрация
  let list = all
  if (q.rooms) {
    const set = new Set(q.rooms.split(',').map(x => Number(x)))
    list = list.filter(a => set.has(Number(a.rooms)))
  }
  const pMin = q.priceMin ? Number(q.priceMin) : -Infinity
  const pMax = q.priceMax ? Number(q.priceMax) : Infinity
  const aMin = q.areaMin ? Number(q.areaMin) : -Infinity
  const aMax = q.areaMax ? Number(q.areaMax) : Infinity
  list = list.filter(a => a.price >= pMin && a.price <= pMax && a.area >= aMin && a.area <= aMax)

  // Сортировка

const key = (q.sortKey || 'price') as 'price'|'area'|'floor'|'rooms'|'number'
const dir = (q.sortDir || 'asc') as 'asc'|'desc'
const mul = dir === 'asc' ? 1 : -1
list.sort((a:any,b:any) => {
  const va = key === 'number' ? Number(a.number) : Number(a[key])
  const vb = key === 'number' ? Number(b.number) : Number(b[key])
  if (va === vb) return 0
  return va > vb ? mul : -mul
})

  
  const skip = q.skip ? Number(q.skip) : 0
  const limit = q.limit ? Number(q.limit) : 20

  const slice = list.slice(skip, skip + limit)
  return {
    items: slice,
    total: list.length,
    hasMore: skip + limit < list.length
  }
})
