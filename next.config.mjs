// 2026-12-05 から playplus.jp は営業サイト（web-sales）が受け持つ。この旧公式HPは非公開にし、
// 営業サイト・ひと名刺の問い合わせ受付（/api/contact）と管理画面だけを playplus-lp.vercel.app で動かす。
const PUBLIC_SITE_URL = 'https://playplus.jp/'
const CLOSED_SITE_REDIRECTS = [
  { source: '/', destination: PUBLIC_SITE_URL },
  { source: '/:path((?!api/|admin|_next/|favicon).*)', destination: PUBLIC_SITE_URL },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [],
  },
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] }]
  },
  async redirects() {
    return CLOSED_SITE_REDIRECTS.map((redirect) => ({ ...redirect, permanent: false }))
  },
}

export default nextConfig
