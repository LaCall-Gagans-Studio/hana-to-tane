import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Hero } from './sections/hero'
import { News } from './sections/news'
import { Calendar } from './sections/calendar'
import { About } from './sections/about'
import { Support } from './sections/support'
import { Column } from './sections/column'
import { getEventsInMonths } from '@/lib/events'
import {
  INITIAL_MONTHS_AFTER,
  INITIAL_MONTHS_BEFORE,
  addMonths,
  currentMonthKeyJst,
} from '@/lib/event-range'

// CMS の保存時に作り直す（src/hooks/revalidateFrontend.ts）。日付で変わる表示のため 1 日ごとにも作り直す
export const revalidate = 86400

export default async function Page() {
  const payload = await getPayload({ config: configPromise })

  const aboutData = await payload.findGlobal({
    slug: 'about',
  })

  const freeschoolData = await payload.findGlobal({
    slug: 'freeschool',
  })

  // サイトコンテンツの取得
  const siteContent = await payload.findGlobal({
    slug: 'siteContent' as any,
  })

  const members = await payload.find({
    collection: 'members',
    sort: 'createdAt',
    limit: 100,
  })

  const sponsors = await payload.find({
    collection: 'sponsors',
    sort: 'createdAt',
    limit: 100,
  })

  // 今月の前後だけ先に取り、範囲の外の月はカレンダーが移動時に取りに行く
  const thisMonth = currentMonthKeyJst()
  const loadedFrom = addMonths(thisMonth, -INITIAL_MONTHS_BEFORE)
  const loadedTo = addMonths(thisMonth, INITIAL_MONTHS_AFTER)
  const events = await getEventsInMonths(loadedFrom, loadedTo)

  return (
    <div className="font-zenMaruGothic">
      <Hero siteContent={siteContent} />
      <News />
      <Calendar
        events={events}
        loadedFrom={loadedFrom}
        loadedTo={loadedTo}
        freeschoolActivityDays={freeschoolData.schedule?.activityDays}
        freeschoolSpecialClosures={freeschoolData.schedule?.specialClosures}
      />
      <About
        aboutData={aboutData}
        freeschoolData={freeschoolData}
        members={members.docs}
        sponsors={sponsors.docs}
      />
      <Support />
      <Column />
    </div>
  )
}
