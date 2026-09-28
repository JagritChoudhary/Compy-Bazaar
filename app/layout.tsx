import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'

import './globals.css'
import { ThemeProvider } from '@/Components/ThemeProvider'


export const metadata: Metadata = {
  title: 'Compy-Bazaar',
  description: 'Component marketplace for developers',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
        attribute="class"
        defaultTheme='system'
        enableSystem
        disableTransitionOnChange>
        <ClerkProvider>
          
          {children}
        </ClerkProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}