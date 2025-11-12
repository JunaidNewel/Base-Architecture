"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { ToastProvider } from "@workspace/ui/components/toast"
// import { SessionProvider } from "next-auth/react"
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // <SessionProvider>
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      enableColorScheme
    >
      <ToastProvider position="top-right" maxToasts={5}>
        {children}
      </ToastProvider>
    </NextThemesProvider>
    // </SessionProvider>
  )
}
