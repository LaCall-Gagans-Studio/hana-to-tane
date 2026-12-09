import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  admin: {
    group: '更新コンテンツ',
    description:
      '※ JPEG・PNG・WebP をアップロードできます。保存時に自動で WebP に変換されます。',
  },
  labels: {
    singular: 'メディア',
    plural: 'メディア',
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: {
    // JPEG / PNG もアップロードでき、保存時に自動で WebP に変換される
    mimeTypes: ['image/webp', 'image/jpeg', 'image/png'],
    formatOptions: {
      format: 'webp',
      options: { quality: 85 },
    },
  },
}
