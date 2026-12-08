import { getPayload } from 'payload'
import type { Where } from 'payload'
import configPromise from '@payload-config'

// 一覧は1ページずつ取る（件数が増えても1回の取得量を一定にする）
export const COLUMN_PAGE_SIZE = 12

export type ColumnListFilters = {
  q?: string
  category?: string
  tag?: string
}

export async function findColumnList(filters: ColumnListFilters, page = 1) {
  const payload = await getPayload({ config: configPromise })

  const and: Where[] = [{ _status: { equals: 'published' } }]
  if (filters.q) and.push({ title: { contains: filters.q } })
  if (filters.category) and.push({ category: { equals: filters.category } })
  if (filters.tag) and.push({ 'tags.tag': { equals: filters.tag } })

  return payload.find({
    collection: 'column',
    where: { and },
    sort: '-publishedDate',
    limit: COLUMN_PAGE_SIZE,
    page,
  })
}
