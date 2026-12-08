import { getPayload } from 'payload'
import configPromise from '@payload-config'

// メンバー・協賛は「全員を種別ごとに並べて見せる」一覧のため、「もっと見る」では隠さず、
// 100件ずつ最後まで取る（limit: 100 の固定だと101人目以降が黙って消える）。
const PAGE = 100

export async function findAllMembers() {
  const payload = await getPayload({ config: configPromise })
  const docs = []
  let page = 1
  for (;;) {
    const res = await payload.find({ collection: 'members', sort: 'createdAt', limit: PAGE, page })
    docs.push(...res.docs)
    if (!res.hasNextPage) return docs
    page = res.nextPage ?? page + 1
  }
}

export async function findAllSponsors() {
  const payload = await getPayload({ config: configPromise })
  const docs = []
  let page = 1
  for (;;) {
    const res = await payload.find({ collection: 'sponsors', sort: 'createdAt', limit: PAGE, page })
    docs.push(...res.docs)
    if (!res.hasNextPage) return docs
    page = res.nextPage ?? page + 1
  }
}
