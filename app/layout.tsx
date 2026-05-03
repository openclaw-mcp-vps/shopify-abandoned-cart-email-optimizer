import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'CartRevive – A/B Test Abandoned Cart Emails Automatically',
  description: 'Automatically create and test abandoned cart email variations, track conversion rates, and optimize subject lines for maximum recovery. Built for Shopify stores doing $10k+ monthly revenue.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9116489b-49fb-4974-b0bf-834d49361b8d"></script>
      </head>
      <body style={{ backgroundColor: '#0d1117', color: '#c9d1d9', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
