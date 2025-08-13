import React from 'react'
import { Provider } from '@/components/ui/provider'
import './styles.css'
import { AuthProvider } from '@/lib/Auth'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages } from 'next-intl/server'
import { Toaster } from '@/components/ui/toaster'

export const metadata = {
  description: 'A blank template using Payload in a Next.js app.',
  title: 'Payload Blank Template',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  const messages = await getMessages()

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <NextIntlClientProvider messages={messages}>
          <AuthProvider>
            <Provider>
              <Toaster />
              <main>{children}</main>
            </Provider>
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
