"use client"

import type { ReactNode } from "react"
import { AuthFooter } from "./AuthFooter"
import { GoogleAuthButton } from "@/core/components/button/GoogleAuthButton"
import { Devider } from "@/features/auth/ui/Devider.ui"
import { AppLogo } from "@/features/auth/ui/Logo"

interface SpotifyAuthLayoutProps {
  children: ReactNode
  title: string
  subtitle?: string
  googleRole?: "user" | "artist"
}

export default function AuthLayout({ children, title, subtitle, googleRole }: SpotifyAuthLayoutProps) {
  return (
    <main className="min-h-screen w-full bg-black flex items-center justify-center px-4">
      
      {/* Form Wrapper - Plain black, no shadow, no background blur */}
      <div className="sc-3b284ce5-0 bWLMep max-w-full py-6 [&_input]:max-w-full [&_input]:min-w-0 [&_h1]:wrap-anywhere max-sm:[&_h1]:text-3xl [&_.relative:has(>div>img)]:overflow-clip">
        <AppLogo/>
        <div className="text-center mb-10">
          <h1 className="text-5xl font-black text-white mb-3 tracking-tight">{title}</h1>
          {subtitle && <p className="text-white/70 text-base font-light leading-relaxed">{subtitle}</p>}
        </div>

        {/* Form Content */}
        <div className="space-y-6">
          {children}
        </div>
        {/* Devider */}
        <Devider/>
        {googleRole && (
          <>
            <div className="px-8 text-center">
              <span className="text-white font-semibold block mb-3">
                Sign up with Google
              </span>
            </div>
            <div className="px-8">
              <GoogleAuthButton role={googleRole} />
            </div>
          </>
        )}
      
        {/* Footer */}
        <div className="mt-10">
          <AuthFooter/>
        </div>
      </div>
    </main>
  )
}
