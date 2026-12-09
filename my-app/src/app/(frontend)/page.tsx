import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Hero } from './sections/hero'
import { News } from './sections/news'
import { Calendar } from './sections/calendar'
import { CalendarImage } from './sections/calendar-image'
import { USE_CALENDAR_IMAGE } from '@/lib/calendar-mode'
import { toCalendarImageProps } from '@/lib/calendar-image-data'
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
import { findAllMembers, findAllSponsors } from '@/lib/people'
import { getPlantStats } from './sections/plant-actions'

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

  const calendarData = USE_CALENDAR_IMAGE ? await payload.findGlobal({ slug: 'calendar' }) : null

  const members = await findAllMembers()
  const sponsors = await findAllSponsors()

  // 今月の前後だけ先に取り、範囲の外の月はカレンダーが移動時に取りに行く
  const thisMonth = currentMonthKeyJst()
  const loadedFrom = addMonths(thisMonth, -INITIAL_MONTHS_BEFORE)
  const loadedTo = addMonths(thisMonth, INITIAL_MONTHS_AFTER)
  const events = USE_CALENDAR_IMAGE ? [] : await getEventsInMonths(loadedFrom, loadedTo)

  // 全員の合計・最大の高さはページと一緒に作る（訪問のたびに DB を読まない）
  const plantStats = await getPlantStats()

  return (
    <div className="font-zenMaruGothic">
      <Hero siteContent={siteContent} plantStats={plantStats} />
      <News />
      {USE_CALENDAR_IMAGE ? (
        <CalendarImage {...toCalendarImageProps(calendarData?.images)} />
      ) : (
        <Calendar
          events={events}
          loadedFrom={loadedFrom}
          loadedTo={loadedTo}
          freeschoolActivityDays={freeschoolData.schedule?.activityDays}
          freeschoolSpecialClosures={freeschoolData.schedule?.specialClosures}
        />
      )}
      <About
        aboutData={aboutData}
        freeschoolData={freeschoolData}
        members={members}
        sponsors={sponsors}
      />
      <Support />
      <Column />
    </div>
  )
}
