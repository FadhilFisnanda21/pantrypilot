"use client"

import { motion } from "framer-motion"
import { GlassCard } from "@/components/ui/GlassCard"
import { AnimatedButton } from "@/components/ui/AnimatedButton"
import { ChefHat, Camera, Zap, Bookmark, Info, MoveRight } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

import { RecipeScanner } from "@/components/RecipeScanner"

import { AuthButton } from "@/components/AuthButton"

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-primary/10 via-background to-background">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
              <ChefHat size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">PantryPilot</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/docs" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
              <Info size={16} /> Documentation
            </Link>
            <AuthButton />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center px-6 pt-32 pb-20 text-center lg:pt-48">
        <div className="absolute top-0 -z-10 h-full w-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary mb-6 border border-primary/20">
            Powered by Gemini 2.5 Flash
          </span>
        </motion.div>

        <h1 className="max-w-4xl text-5xl font-extrabold tracking-tight text-foreground lg:text-7xl">
          From <span className="text-primary italic underline decoration-accent decoration-4 underline-offset-8">Fridge</span> to <span className="text-secondary underline decoration-accent decoration-4 underline-offset-8">Feast</span> in Seconds
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-muted-foreground lg:text-xl mb-12">
          Stop staring at your ingredients. Snap a photo of your fridge and let our AI curate perfect, healthy recipes tailored to what you already have.
        </p>

        <RecipeScanner />
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { icon: <Camera size={24} />, title: "Vision Recognition", desc: "Our multimodal AI identifies every ingredient in your photo with precision.", color: "primary" },
            { icon: <Zap size={24} />, title: "Instant Recipes", desc: "Generate structured, actionable recipe cards in a blink of an eye.", color: "accent" },
            { icon: <Bookmark size={24} />, title: "Smart Pantry", desc: "Track what you have and what's missing. Never waste food again.", color: "secondary" }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="group relative overflow-hidden h-full">
                <div className={cn("mb-4 flex h-12 w-12 items-center justify-center rounded-lg", 
                  feature.color === "primary" ? "bg-primary/10 text-primary" : 
                  feature.color === "accent" ? "bg-accent/10 text-accent" : 
                  "bg-secondary/10 text-secondary"
                )}>
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-xl font-bold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech Preview Section */}
      <section className="bg-secondary px-6 py-24 text-secondary-foreground">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-12 lg:flex-row">
            <div className="flex-1">
              <h2 className="text-4xl font-bold">Built for Performance</h2>
              <p className="mt-6 text-lg text-secondary-foreground/80">
                PantryPilot uses a modern serverless architecture to ensure your recipes are generated instantly.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "Next.js 15 App Router",
                  "Gemini 1.5 Multimodal AI",
                  "Supabase Realtime Database"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-accent" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/docs" className="mt-10 inline-flex items-center gap-2 text-accent hover:underline font-semibold group">
                Explore Technical Docs <MoveRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
            </div>
            <div className="flex-1">
              <GlassCard className="bg-white/5 border-white/10 text-white">
                <pre className="overflow-x-auto text-sm">
                  <code>{`// AI Response Schema
{
  "title": "Roasted Veggie Medley",
  "ingredients": [
    { "name": "Bell Pepper", "amount": "2" },
    { "name": "Zucchini", "amount": "1" }
  ],
  "steps": [
    "Preheat oven to 400°F...",
    "Chop vegetables into cubes..."
  ]
}`}</code>
                </pre>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-12 text-center text-muted-foreground">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 grayscale opacity-50">
            <ChefHat size={20} />
            <span className="font-bold">PantryPilot</span>
          </div>
          <p className="text-sm">&copy; 2026 PantryPilot. All rights reserved.</p>
          <div className="flex gap-6 mt-2">
            <Link href="/docs" className="hover:text-primary transition-colors text-sm">Frontend Docs</Link>
            <a href="#" className="hover:text-primary transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors text-sm">Terms of Service</a>
          </div>
        </div>
      </footer>

    </main>
  )
}
