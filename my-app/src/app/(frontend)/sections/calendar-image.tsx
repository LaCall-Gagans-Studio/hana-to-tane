import React from 'react'
import Image from 'next/image'
import type { Freeschool } from '@/payload-types'

type CalendarImageProps = {
  images?: NonNullable<Freeschool['schedule']>['calendarImages']
}

// 他の用途で使っているカレンダー画像をそのまま見せるセクション。
// 画像は CMS の「フリースクール → スケジュール → カレンダー画像」で登録する（上から順に表示）。
export const CalendarImage = ({ images }: CalendarImageProps) => {
  const items = (images ?? []).flatMap((item) =>
    item.image && typeof item.image === 'object' && item.image.url
      ? [{ id: item.id, title: item.title, media: item.image }]
      : [],
  )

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

        {items.length > 0 ? (
          <div className="flex flex-col gap-10 max-w-5xl mx-auto">
            {items.map(({ id, title, media }, index) => (
              <figure
                key={id ?? media.id}
                className="bg-surface p-3 md:p-6 rounded-3xl border-3 border-border shadow-[12px_12px_0px_0px_var(--color-text)]"
              >
                <Image
                  src={media.url as string}
                  alt={title ? `はなたねカレンダー ${title}` : media.alt || 'はなたねカレンダー'}
                  width={media.width || 1920}
                  height={media.height || 1080}
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="w-full h-auto rounded-xl"
                  priority={index === 0}
                />
              </figure>
            ))}
          </div>
        ) : (
          <p className="text-center text-xl font-bold text-text bg-surface max-w-xl mx-auto px-6 py-4 border-3 border-border shadow-hard">
            カレンダーは準備中です。
          </p>
        )}
      </div>
    </section>
  )
}
