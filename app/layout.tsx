import './globals.css'
import { Inter } from 'next/font/google'

// Настраиваем шрифт Inter
const inter = Inter({
  subsets: ['cyrillic', 'latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata = {
  title: 'Helyot - Logistics Solutions',
  description: 'Logistics solutions for your business',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}