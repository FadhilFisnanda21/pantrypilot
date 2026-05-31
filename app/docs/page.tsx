import { GlassCard } from "@/components/ui/GlassCard"
import { ChefHat, ArrowLeft, Code2, Layout, Database, Sparkles, MoveRight } from "lucide-react"
import Link from "next/link"

export default function DocsPage() {
  const sections = [
    {
      title: "Design System",
      icon: <Layout className="text-primary" />,
      content: "Built with OKLCH colors for modern gradients, glassmorphism utilities, and a custom 'Clean Kitchen' aesthetic. Using Tailwind CSS 4 for advanced styling.",
      subItems: ["Color Palette: Sage, Warm Wood, Slate", "Typography: Inter / Geist Sans", "Micro-animations: Framer Motion"]
    },
    {
      title: "Component Architecture",
      icon: <Code2 className="text-accent" />,
      content: "Modular, atomic design principles using React Server Components (RSC) by default. Client components are kept at the leaves for performance.",
      subItems: ["AnimatedButton: Framer Motion powered", "GlassCard: Reusable backdrop-blur container", "RecipeCard: Interactive ingredient mapping"]
    },
    {
      title: "AI Integration",
      icon: <Sparkles className="text-primary" />,
      content: "Multimodal Gemini 1.5 Flash integration. Frontend handles image compression and streaming responses for a 'magical' feel.",
      subItems: ["Multimodal Prompting (Vision + Text)", "Structured JSON Output", "Loading Skeletons & Transitions"]
    },
    {
      title: "Data & State",
      icon: <Database className="text-secondary" />,
      content: "Supabase for authentication and persistent storage. Row Level Security (RLS) ensures user data isolation.",
      subItems: ["PostgreSQL Schema", "Supabase Auth Hooks", "Realtime Recipe Updates"]
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground group-hover:scale-110 transition-transform">
              <ChefHat size={20} />
            </div>
            <span className="font-bold text-lg">PantryPilot Docs</span>
          </Link>
          <Link href="/" className="text-sm font-medium hover:text-primary flex items-center gap-1 transition-colors">
            <ArrowLeft size={16} /> Back to App
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16">
        <div className="mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">Frontend Specification</h1>
          <p className="text-xl text-muted-foreground">Technical guidelines and best practices for the PantryPilot frontend architecture.</p>
        </div>

        <div className="space-y-12">
          {sections.map((section, idx) => (
            <section key={idx} className="relative pl-8 border-l-2 border-border">
              <div className="absolute -left-4.25 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-background border-2 border-border shadow-sm">
                {section.icon}
              </div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                {section.title}
              </h2>
              <GlassCard className="bg-muted/30 border-none shadow-none">
                <p className="text-lg leading-relaxed mb-6">{section.content}</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {section.subItems.map((item, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2 text-sm text-muted-foreground bg-background/50 p-3 rounded-lg border border-border/50">
                      <MoveRight size={14} className="mt-1 shrink-0 text-primary/50" />
                      {item}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </section>
          ))}
        </div>

        <div className="mt-20 p-8 rounded-2xl bg-secondary text-secondary-foreground">
          <h3 className="text-2xl font-bold mb-4">Development Ethos</h3>
          <p className="text-lg opacity-80 italic">
            "The transition from an empty input to a beautiful, formatted recipe card should feel magical and instantaneous."
          </p>
          <div className="mt-6 flex gap-4">
            <div className="flex-1 p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">Performance</span>
              <p className="text-sm">90+ Lighthouse score goal across all metrics.</p>
            </div>
            <div className="flex-1 p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">Accessibility</span>
              <p className="text-sm">ARIA compliant and fully keyboard navigable.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border py-12 text-center text-muted-foreground text-sm">
        <p>&copy; 2026 PantryPilot Tech Specs. Version 1.0.0</p>
      </footer>
    </div>
  )
}
