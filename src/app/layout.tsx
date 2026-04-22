import type { Metadata } from 'next'
import { Public_Sans, Inter, Newsreader } from 'next/font/google'
import './globals.css'

const publicSans = Public_Sans({
  subsets: ['latin'],
  variable: '--font-public-sans',
  weight: ['400', '700', '900'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '700'],
})

const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  weight: ['400', '600'],
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: '1986: The Great Reform',
  description: 'Classroom game show — Đại hội Đảng lần thứ VI',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className={`${publicSans.variable} ${inter.variable} ${newsreader.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
