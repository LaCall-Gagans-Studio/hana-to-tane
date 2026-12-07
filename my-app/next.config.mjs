import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // 最適化済み画像を長く使い回す。既定の60秒だと、期限切れのたびに元画像（/api/media/file/...）を
    // Payload 経由で取り直し、Neon の compute が起きるため。画像はファイル名が変わる運用なので長くてよい。
    minimumCacheTTL: 31536000,
    remotePatterns: [
      { protocol: 'https', hostname: 'upload.wikimedia.org' }, // Wikipedia/Commons
      { protocol: 'https', hostname: 'images.unsplash.com' }, // Wikipedia/Commons
      { protocol: 'https', hostname: 'media.istockphoto.com' }, // Wikipedia/Commons
    ],
  },
  // Your Next.js config here
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
