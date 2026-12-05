import { revalidatePath, revalidateTag } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionConfig,
  GlobalAfterChangeHook,
  GlobalConfig,
} from 'payload'

// 公開ページのデータキャッシュに付けるタグ
export const FRONTEND_CACHE_TAG = 'frontend'

// CMS の更新時だけ公開ページを作り直す。
// 時間での作り直し（revalidate）に頼ると、bot の巡回のたびに Neon の compute が起きるため。
function revalidateFrontend() {
  try {
    revalidateTag(FRONTEND_CACHE_TAG)
    revalidatePath('/', 'layout')
  } catch (error) {
    // payload の CLI やスクリプトなど、Next の外で呼ばれたときは何もしない
    console.warn('[revalidate] 公開ページの再生成をスキップしました:', error)
  }
}

const afterCollectionChange: CollectionAfterChangeHook = ({ doc }) => {
  revalidateFrontend()
  return doc
}

const afterCollectionDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidateFrontend()
  return doc
}

const afterGlobalChange: GlobalAfterChangeHook = ({ doc }) => {
  revalidateFrontend()
  return doc
}

export function withFrontendRevalidate(collection: CollectionConfig): CollectionConfig {
  return {
    ...collection,
    hooks: {
      ...collection.hooks,
      afterChange: [...(collection.hooks?.afterChange ?? []), afterCollectionChange],
      afterDelete: [...(collection.hooks?.afterDelete ?? []), afterCollectionDelete],
    },
  }
}

export function withGlobalFrontendRevalidate(global: GlobalConfig): GlobalConfig {
  return {
    ...global,
    hooks: {
      ...global.hooks,
      afterChange: [...(global.hooks?.afterChange ?? []), afterGlobalChange],
    },
  }
}
