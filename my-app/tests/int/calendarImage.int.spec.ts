import { describe, expect, it } from 'vitest'
import { monthKeyFromDate, pickInitialMonth } from '@/lib/calendar-image'
import { toCalendarImageProps } from '@/lib/calendar-image-data'

describe('monthKeyFromDate', () => {
  it('日本時間の月で返す（UTC の月末夜は翌月になる）', () => {
    expect(monthKeyFromDate('2026-11-01T12:00:00.000Z')).toBe('2026-11')
    expect(monthKeyFromDate('2026-10-31T15:00:00.000Z')).toBe('2026-11')
    expect(monthKeyFromDate('2026-10-31T14:59:59.000Z')).toBe('2026-10')
  })
})

describe('pickInitialMonth', () => {
  const now = new Date('2026-12-09T03:00:00Z')
  it('今月に画像があれば今月', () => {
    expect(pickInitialMonth(['2026-11', '2026-12'], now)).toBe('2026-12')
  })
  it('今月が無ければ今月以前で一番新しい月', () => {
    expect(pickInitialMonth(['2026-09', '2026-11', '2027-02'], now)).toBe('2026-11')
  })
  it('過去が無ければ一番古い月、登録が無ければ今月', () => {
    expect(pickInitialMonth(['2027-02', '2027-01'], now)).toBe('2027-01')
    expect(pickInitialMonth([], now)).toBe('2026-12')
  })
})

describe('toCalendarImageProps', () => {
  it('画像の無い行・重複した月を除く', () => {
    const media = { id: 1, url: '/a.webp', width: 100, height: 50 } as never
    const { items } = toCalendarImageProps([
      { month: '2026-11-01T12:00:00.000Z', image: media },
      { month: '2026-11-15T12:00:00.000Z', image: media },
      { month: '2026-12-01T12:00:00.000Z', image: 5 },
    ])
    expect(items.map((i) => i.monthKey)).toEqual(['2026-11'])
    expect(items[0].alt).toBe('はなたねカレンダー 2026年11月')
  })
})
