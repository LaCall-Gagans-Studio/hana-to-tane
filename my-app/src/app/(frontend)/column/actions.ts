'use server'

import { findColumnList } from '@/lib/column-list'
import type { ColumnListFilters } from '@/lib/column-list'

const MAX_TEXT = 200

function cleanText(value: unknown): string | undefined {
  return typeof value === 'string' && value.length > 0 ? value.slice(0, MAX_TEXT) : undefined
}

// 「もっと見る」用。クライアントから渡された値は信用せず、型と長さを確かめてから使う
export async function fetchColumnList(filters: ColumnListFilters, page: number) {
  const safePage = Number.isInteger(page) && page >= 1 && page <= 1000 ? page : 1
  const result = await findColumnList(
    {
      q: cleanText(filters?.q),
      category: cleanText(filters?.category),
      tag: cleanText(filters?.tag),
    },
    safePage,
  )
  return {
    docs: result.docs,
    nextPage: result.hasNextPage ? (result.nextPage ?? null) : null,
  }
}
