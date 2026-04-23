import type { Metadata } from 'next'
import { GeistMono } from 'geist/font/mono'
import { Playfair_Display, Be_Vietnam_Pro } from 'next/font/google'
import './globals.css'

// Serif cho câu hỏi lịch sử (văn bản hồ sơ)
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

// Sans-serif tiếng Việt sắc nét cho UI
const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-be-vietnam',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '1986: Đường Đua Đổi Mới — Game Lịch Sử',
  description: 'Web game tương tác ôn tập lịch sử Đại hội Đảng lần thứ VI, 1986 — Công cuộc Đổi Mới',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${playfair.variable} ${beVietnam.variable} ${GeistMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
