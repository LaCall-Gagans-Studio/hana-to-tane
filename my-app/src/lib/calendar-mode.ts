// カレンダーの表示方式。
// true : CMS（各種リンク等 → カレンダー画像）に登録した画像を表示する（現在の運用）
// false: 従来のイベント連動カレンダー（sections/calendar.tsx）を表示する
// 従来のカレンダーのコード・イベントの管理画面・API はそのまま残してあるので、
// false に戻すだけで復活する（この 1 行を書き換えて再デプロイ）。
export const USE_CALENDAR_IMAGE = true
