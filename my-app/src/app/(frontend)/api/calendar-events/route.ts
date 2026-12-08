import { NextRequest, NextResponse } from 'next/server'
import { getEventsInMonths } from '@/lib/events'
import { MONTH_KEY_PATTERN } from '@/lib/event-range'

// カレンダーで表示範囲の外の月へ移動したときに、その月のイベントを取りに来る。
// /api/events は Payload の REST と重なるため別名にしている。
export async function GET(request: NextRequest) {
  const month = request.nextUrl.searchParams.get('month') ?? ''
  if (!MONTH_KEY_PATTERN.test(month)) {
    return NextResponse.json({ error: 'month は YYYY-MM 形式で指定してください' }, { status: 400 })
  }

  try {
    const docs = await getEventsInMonths(month, month)
    return NextResponse.json(
      { docs },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } },
    )
  } catch (error) {
    console.error('[calendar-events] 取得に失敗しました:', error)
    return NextResponse.json({ error: '取得に失敗しました' }, { status: 500 })
  }
}
