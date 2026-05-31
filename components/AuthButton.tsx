"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/utils/supabase/client"
import { AnimatedButton } from "./ui/AnimatedButton"
import { User, LogOut } from "lucide-react"

import Link from "next/link"

export function AuthButton() {
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleLogin = async () => {
    // Start OAuth sign-in with Supabase (redirects to provider)
    const { error } = await supabase.auth.signInWithOAuth({ provider: "google" })
    if (error) console.error("Supabase login error:", error)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  if (user) {
    return (
      <div className="flex items-center gap-4">
        <Link href="/my-recipes" className="text-sm font-medium hover:text-primary transition-colors">
          My Recipes
        </Link>
        <div className="flex items-center gap-2 text-sm font-medium">
          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <User size={18} />
          </div>
          <span className="hidden md:inline">{user.email}</span>
        </div>
        <AnimatedButton variant="ghost" size="sm" onClick={handleLogout}>
          <LogOut size={16} />
        </AnimatedButton>
      </div>
    )
  }

  return (
    <AnimatedButton size="sm" onClick={handleLogin}>
      Sign In
    </AnimatedButton>
  )
}
