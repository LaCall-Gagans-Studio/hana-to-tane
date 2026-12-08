'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { fetchColumnList } from './actions'
import type { ColumnListFilters } from '@/lib/column-list'

const categoryLabels: { [key: string]: string } = {
  free_school: 'フリースクール',
  event: 'イベント',
  other: 'その他',
}

type ColumnGridProps = {
  initialDocs: any[]
  initialNextPage: number | null
  filters: ColumnListFilters
}

// 最初の1ページ分はサーバーで描画し、「もっと見る」で続きを順に読み込む
export const ColumnGrid = ({ initialDocs, initialNextPage, filters }: ColumnGridProps) => {
  const [docs, setDocs] = useState<any[]>(initialDocs)
  const [nextPage, setNextPage] = useState<number | null>(initialNextPage)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  const loadMore = async () => {
    if (!nextPage || loading) return
    setLoading(true)
    setError(false)
    try {
      const result = await fetchColumnList(filters, nextPage)
      setDocs((prev) => {
        const seen = new Set(prev.map((d) => d.id))
        return [...prev, ...result.docs.filter((d) => !seen.has(d.id))]
      })
      setNextPage(result.nextPage)
    } catch (e) {
      console.error('Failed to load columns:', e)
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {docs.map((col: any) => (
          <Link href={`/column/${col.slug}`} key={col.id} className="group block h-full">
            <article className="bg-white border-3 border-border p-4 pb-6 shadow-hard transition-all hover:-translate-y-2 hover:shadow-hard-lg h-full flex flex-col">
              <div className="relative aspect-video w-full bg-gray-100 border-3 border-border mb-6 overflow-hidden rounded-lg">
                {col.image && typeof col.image !== 'string' && col.image.url ? (
                  <Image
                    src={col.image.url}
                    alt={col.image.alt || col.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-300 bg-gray-50">
                    <svg
                      className="w-12 h-12"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-black border-2 border-border text-text shadow-sm ${col.category === 'event' ? 'bg-pink' : 'bg-lime'}`}
                  >
                    {categoryLabels[col.category] || col.category}
                  </span>
                </div>
              </div>

              <div className="px-2 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-500 mb-3">
                  <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                  <time dateTime={col.publishedDate}>
                    {new Date(col.publishedDate).toLocaleDateString('ja-JP')}
                  </time>
                </div>

                <h2 className="text-xl font-black text-text mb-4 group-hover:text-blue transition-colors line-clamp-2 leading-snug">
                  {col.title}
                </h2>

                <div className="mt-auto pt-2 flex flex-wrap gap-2">
                  {col.tags?.map((tagItem: any) => (
                    <span
                      key={tagItem.tag}
                      className="inline-flex items-center px-2 py-1 rounded-md text-xs font-bold bg-gray-50 text-gray-600 border border-transparent group-hover:border-border group-hover:bg-yellow group-hover:text-text transition-all"
                    >
                      #{tagItem.tag}
                    </span>
                  ))}
                </div>

                <div className="flex justify-end mt-4">
                  <span className="text-sm font-bold text-blue border-b-2 border-transparent group-hover:border-blue transition-all">
                    READ MORE &rarr;
                  </span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>

      {error && (
        <p className="text-center mt-8 font-bold text-pink" role="alert">
          読み込めませんでした。もう一度お試しください。
        </p>
      )}
      {nextPage && (
        <div className="text-center mt-16">
          <button
            type="button"
            onClick={loadMore}
            disabled={loading}
            className="px-8 py-3 bg-white text-text font-black rounded-full border-3 border-border shadow-hard hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? '読み込み中...' : 'もっと見る'}
          </button>
        </div>
      )}
    </>
  )
}
