import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { Hero } from './sections/hero'
import { News } from './sections/news'
import { Calendar } from './sections/calendar'
import { About } from './sections/about'
import { Support } from './sections/support'
import { Column } from './sections/column'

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

  const events = await payload.find({
    collection: 'events',
    // カレンダーは全期間のイベントが要るので件数で切らない（limit: 100 だと新しい予定が欠ける）
    limit: 0,
    pagination: false,
    sort: 'date',
  })

  return (
    <div className="font-zenMaruGothic">
      <Hero siteContent={siteContent} />
      <News />
      <Calendar
        events={events.docs}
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
