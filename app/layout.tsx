import React from "react"
import type { Metadata } from 'next'
import { Crimson_Pro, JetBrains_Mono, Work_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-serif"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-mono"
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: 'Akilah Littlejohn - Frontend Engineer & AI Builder',
  description: 'Software Engineer specializing in AI Integration & Application Systems. Building scalable, accessible systems at the intersection of application development, UI design systems, and AI integration.',
  generator: 'v0.app',

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${workSans.variable} ${crimsonPro.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
