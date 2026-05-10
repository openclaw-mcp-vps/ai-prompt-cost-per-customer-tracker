import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Prompt Cost Tracker — Track AI Costs Per Customer',
  description: 'Track AI API costs broken down by customer for SaaS profitability. Real-time analytics for OpenAI, Anthropic, and more.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0ef6c6d8-16b2-4de7-a837-19a573db63a0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
