import { describe, expect, it } from 'vitest'
import {
  MONTH_KEY_PATTERN,
  addMonths,
  currentMonthKeyJst,
  monthKeysBetween,
  monthRangeIso,
  toMonthKey,
} from '@/lib/event-range'

describe('event-range', () => {
  it('月の加減算が年をまたいでも正しい', () => {
    expect(addMonths('2026-11', 1)).toBe('2026-12')
    expect(addMonths('2026-12', 1)).toBe('2027-01')
    expect(addMonths('2026-01', -1)).toBe('2025-12')
    expect(addMonths('2026-12', -3)).toBe('2026-09')
    expect(toMonthKey(2026, 11)).toBe('2026-12')
  })

  it('monthKeysBetween は両端を含む', () => {
    expect(monthKeysBetween('2026-11', '2027-02')).toEqual([
      '2026-11',
      '2026-12',
      '2027-01',
      '2027-02',
    ])
    expect(monthKeysBetween('2026-12', '2026-12')).toEqual(['2026-12'])
  })

  it('monthRangeIso は日本時間の月初から翌月初まで', () => {
    expect(monthRangeIso('2026-11', '2026-12')).toEqual({
      start: '2026-11-01T00:00:00+09:00',
      end: '2027-01-01T00:00:00+09:00',
    })
  })

  it('currentMonthKeyJst は UTC の月末夜でも日本時間の月で返す', () => {
    // UTC 11/30 20:00 = 日本時間 12/1 05:00
    expect(currentMonthKeyJst(new Date('2026-11-30T20:00:00Z'))).toBe('2026-12')
    expect(currentMonthKeyJst(new Date('2026-11-30T14:59:00Z'))).toBe('2026-11')
  })

  it('MONTH_KEY_PATTERN は YYYY-MM だけ通す', () => {
    expect(MONTH_KEY_PATTERN.test('2026-11')).toBe(true)
    expect(MONTH_KEY_PATTERN.test('2026-13')).toBe(false)
    expect(MONTH_KEY_PATTERN.test('2026-1')).toBe(false)
    expect(MONTH_KEY_PATTERN.test('2026-11-01')).toBe(false)
  })
})
