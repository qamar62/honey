import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'HiveDirect - Pure Nature\'s Gold | Premium Raw Honey',
  description: 'Discover the raw, unfiltered goodness from our hives to your home. Premium quality honey sourced sustainably.',
  keywords: 'honey, raw honey, natural honey, organic honey, premium honey'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}