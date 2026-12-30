import type { Metadata } from 'next'
import './globals.css'
import { Providers } from './providers'
import { CSRFProvider } from '@/contexts/CSRFContext'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { routing } from '@/i18n/config'

export const metadata: Metadata = {
  title: 'Interview Admin',
  description: 'Admin dashboard for interview project',
}

export default async function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  // 根布局在 `[locale]` 之外，取不到 locale；静态导出/首屏语言用默认语言，
  // 实际页面语言由 [locale] 段内的 next-intl 上下文决定。
  const locale = routing.defaultLocale
  const messages = await getMessages()

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <CSRFProvider>
              {children}
            </CSRFProvider>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
