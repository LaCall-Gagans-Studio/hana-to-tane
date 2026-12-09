import { GlobalConfig } from 'payload'
import { monthKeyFromDate } from '../lib/calendar-image'

// 「はなたねカレンダー」に表示する画像。月ごとに 1 枚ずつ登録する
export const Calendar: GlobalConfig = {
  slug: 'calendar',
  label: 'カレンダー',
  access: {
    read: () => true,
  },
  admin: {
    group: '更新コンテンツ',
    description:
      'サイトの「はなたねカレンダー」に表示する画像を、月ごとに登録します。行を追加して「対象月」と画像を選んでください。トップページでは今月の画像が表示され、過去の月にも戻れます。同じ月は重複して登録できません。画像は自動で WebP に変換されます。',
  },
  fields: [
    {
      name: 'images',
      label: '月ごとの画像',
      type: 'array',
      validate: (value: unknown) => {
        const rows = Array.isArray(value) ? (value as { month?: string | null }[]) : []
        const seen = new Set<string>()
        for (const row of rows) {
          if (!row?.month) continue
          const key = monthKeyFromDate(row.month)
          if (seen.has(key)) {
            return `${key.replace('-', '年')}月が重複しています。同じ月は 1 枚だけ登録できます。`
          }
          seen.add(key)
        }
        return true
      },
      fields: [
        {
          name: 'month',
          label: '対象月',
          type: 'date',
          required: true,
          admin: {
            description: '年と月を選んでください（日付は何日でも構いません）。',
            date: {
              pickerAppearance: 'monthOnly',
              displayFormat: 'yyyy年M月',
            },
          },
        },
        { name: 'image', label: '画像', type: 'upload', relationTo: 'media', required: true },
      ],
    },
  ],
}
