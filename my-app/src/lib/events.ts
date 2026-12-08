import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { unstable_cache } from 'next/cache'
import { FRONTEND_CACHE_TAG } from '@/hooks/revalidateFrontend'
import { monthRangeIso } from '@/lib/event-range'

const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'] as const

// from〜to（"YYYY-MM"、両端を含む）の月に日付があるイベントと、
// 曜日でくり返すイベント（フリースクールの開所日など。毎月出すため常に含める）を返す。
async function findEventsInMonths(from: string, to: string) {
  const payload = await getPayload({ config: configPromise })
  const { start, end } = monthRangeIso(from, to)

  const [dated, recurring] = await Promise.all([
    payload.find({
      collection: 'events',
      where: {
        and: [{ date: { greater_than_equal: start } }, { date: { less_than: end } }],
      },
      sort: 'date',
      limit: 0,
      pagination: false,
    }),
    payload.find({
      collection: 'events',
      where: { recurringDays: { in: [...WEEKDAYS] } },
      sort: 'date',
      limit: 0,
      pagination: false,
    }),
  ])

  const byId = new Map<number | string, (typeof dated.docs)[number]>()
  for (const doc of [...dated.docs, ...recurring.docs]) byId.set(doc.id, doc)
  return Array.from(byId.values())
}

// 公開ページと同じく、CMS 保存時にタグごと消す（bot や月移動で Neon の compute を起こさないため）
export const getEventsInMonths = unstable_cache(findEventsInMonths, ['events-in-months'], {
  tags: [FRONTEND_CACHE_TAG],
  revalidate: 86400,
})
