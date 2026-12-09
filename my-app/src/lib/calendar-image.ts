// カレンダー画像（月ごと）の純粋な補助関数。サーバー・クライアント・管理画面の検証で共有する
import { currentMonthKeyJst, toMonthKey } from './event-range'

export type CalendarImageItem = {
  // "YYYY-MM"
  monthKey: string
  url: string
  alt: string
  width: number
  height: number
}

// CMS に保存された日時から、日本時間の "YYYY-MM" を取り出す
export function monthKeyFromDate(value: string | Date): string {
  const jst = new Date(new Date(value).getTime() + 9 * 60 * 60 * 1000)
  return toMonthKey(jst.getUTCFullYear(), jst.getUTCMonth())
}

// 最初に表示する月: 今月に画像があれば今月、無ければ今月以前で一番新しい月、それも無ければ一番古い月
export function pickInitialMonth(monthKeys: string[], now: Date = new Date()): string {
  const current = currentMonthKeyJst(now)
  if (monthKeys.length === 0) return current
  const sorted = [...monthKeys].sort()
  if (sorted.includes(current)) return current
  const past = sorted.filter((k) => k <= current)
  return past.length > 0 ? past[past.length - 1] : sorted[0]
}
