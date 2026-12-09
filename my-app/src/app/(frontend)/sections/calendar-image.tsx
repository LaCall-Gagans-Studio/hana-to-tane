'use client'

import React, { useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import { addMonths, currentMonthKeyJst } from '@/lib/event-range'
import { pickInitialMonth, type CalendarImageItem } from '@/lib/calendar-image'

type CalendarImageProps = {
  items: CalendarImageItem[]
  // 最初に表示する月（"YYYY-MM"）。サーバー側で決める
  initialMonth: string
  // 「今月」（"YYYY-MM"）。これより先の月へは、画像が登録されている月まで進める
  currentMonth: string
}

const formatMonth = (key: string) => {
  const [y, m] = key.split('-')
  return `${y}年${Number(m)}月`
}

// 登録した月ごとの画像を見せるセクション。画像は CMS の
// 「フリースクール → スケジュール → カレンダー画像（月ごと）」で、年月を選んで登録する。
export const CalendarImage = ({
  items,
  initialMonth,
  currentMonth: serverCurrentMonth,
}: CalendarImageProps) => {
  const byMonth = useMemo(() => new Map(items.map((item) => [item.monthKey, item])), [items])
  const [month, setMonth] = useState(initialMonth)
  const [currentMonth, setCurrentMonth] = useState(serverCurrentMonth)

  // ページは作り置きなので、開いた時点の「今月」に合わせ直す（月をまたいでも古い月が出ないように）
  useEffect(() => {
    const now = currentMonthKeyJst()
    setCurrentMonth(now)
    setMonth(
      pickInitialMonth(
        items.map((i) => i.monthKey),
        new Date(),
      ),
    )
  }, [items])

  // 行ける範囲: 一番古い登録月 〜 max(一番新しい登録月, 今月)
  const keys = items.map((i) => i.monthKey).sort()
  const first = keys[0] ?? currentMonth
  const last = keys.length > 0 && keys[keys.length - 1] > currentMonth ? keys[keys.length - 1] : currentMonth
  const canPrev = month > first
  const canNext = month < last
  const item = byMonth.get(month)

  return (
    <section
      id="calendar"
      className="py-12 md:py-24 bg-blue border-y-4 border-border text-surface overflow-hidden relative"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_2px,transparent_2px)] bg-size-[20px_20px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="inline-block text-3xl md:text-5xl font-black text-text bg-surface px-8 py-2 border-3 border-border shadow-hard">
            はなたねカレンダー
          </h2>
        </div>

        <div className="max-w-5xl mx-auto bg-surface p-3 md:p-6 rounded-3xl border-3 border-border shadow-[12px_12px_0px_0px_var(--color-text)] text-text">
          <div className="flex items-center justify-between mb-4 border-b-3 border-border pb-3">
            <button
              type="button"
              onClick={() => setMonth(addMonths(month, -1))}
              disabled={!canPrev}
              aria-label="前の月"
              className="text-2xl font-black px-3 transition-transform enabled:hover:scale-125 disabled:opacity-20"
            >
              &lt;
            </button>
            <div className="text-center">
              <h3 className="text-2xl md:text-4xl font-black tracking-tight">{formatMonth(month)}</h3>
              {month !== currentMonth && (
                <button
                  type="button"
                  onClick={() => setMonth(currentMonth)}
                  className="mt-1 text-sm font-bold underline underline-offset-2"
                >
                  今月に戻る
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setMonth(addMonths(month, 1))}
              disabled={!canNext}
              aria-label="次の月"
              className="text-2xl font-black px-3 transition-transform enabled:hover:scale-125 disabled:opacity-20"
            >
              &gt;
            </button>
          </div>

          {item ? (
            <Image
              key={item.monthKey}
              src={item.url}
              alt={item.alt}
              width={item.width}
              height={item.height}
              sizes="(min-width: 1024px) 960px, 100vw"
              className="w-full h-auto rounded-xl"
              priority
            />
          ) : (
            <p className="text-center text-xl font-bold py-16">
              この月のカレンダーは準備中です。
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
