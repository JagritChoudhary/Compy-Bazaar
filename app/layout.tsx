import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import{ Fira_Sans, Inter } from "next/font/google"
import Navbar from '@/Components/Navbar'

import './globals.css'
import { ThemeProvider } from '@/Components/ThemeProvider'
import { cn } from "@/lib/utils";
import { Toaster } from 'sonner'

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const FiraSans = Fira_Sans({
  variable:"--font-fira-sans",
  weight:["400","500","600","700"],
  subsets:["latin"]
})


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
    <html lang="en" suppressHydrationWarning className={cn("font-sans", inter.variable)}>
      <body className={FiraSans.className}>
        <ThemeProvider
        attribute="class"
        defaultTheme='system'
        enableSystem
        disableTransitionOnChange>
        <ClerkProvider>
            <Navbar></Navbar>
            <Toaster></Toaster>
          {children}
       
        </ClerkProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}