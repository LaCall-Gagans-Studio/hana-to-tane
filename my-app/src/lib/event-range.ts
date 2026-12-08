// カレンダーの月単位の範囲計算（サーバーとクライアントの両方から使う純粋な関数）

// 初回表示で先に取っておく範囲（今月から数えて前・後ろの月数）
export const INITIAL_MONTHS_BEFORE = 3
export const INITIAL_MONTHS_AFTER = 12

export const MONTH_KEY_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/

export function toMonthKey(year: number, monthIndex: number): string {
  const d = new Date(Date.UTC(year, monthIndex, 1))
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`
}

// 日本時間での「今月」。サーバー（UTC）でも月の境目がずれないようにする
export function currentMonthKeyJst(now: Date = new Date()): string {
  const jst = new Date(now.getTime() + 9 * 60 * 60 * 1000)
  return toMonthKey(jst.getUTCFullYear(), jst.getUTCMonth())
}

export function addMonths(monthKey: string, delta: number): string {
  const [y, m] = monthKey.split('-').map(Number)
  return toMonthKey(y, m - 1 + delta)
}

export function monthKeysBetween(from: string, to: string): string[] {
  const keys: string[] = []
  let cur = from
  while (cur <= to) {
    keys.push(cur)
    cur = addMonths(cur, 1)
  }
  return keys
}

// 月の範囲（日本時間の月初〜翌月初）を ISO 文字列で返す
export function monthRangeIso(from: string, to: string): { start: string; end: string } {
  return {
    start: `${from}-01T00:00:00+09:00`,
    end: `${addMonths(to, 1)}-01T00:00:00+09:00`,
  }
}
