import { createClient } from "@/utils/supabase/server"
import { GlassCard } from "@/components/ui/GlassCard"
import { ChefHat, Clock, Flame, ArrowLeft, Trash2 } from "lucide-react"
import Link from "next/link"
import { redirect } from "next/navigation"
import { deleteRecipe } from "@/app/actions/recipes"

export default async function MyRecipesPage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    redirect("/")
  }

  const { data: recipes, error } = await supabase
    .from('recipes')
    .select('*, recipe_ingredients(*)')
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ChefHat size={20} />
            </div>
            <span className="font-bold text-lg">My Kitchen</span>
          </Link>
          <Link href="/" className="text-sm font-medium hover:text-primary flex items-center gap-1 transition-colors">
            <ArrowLeft size={16} /> Back to Scanner
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-8">Saved Recipes</h1>

        {!recipes || recipes.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-muted h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground">
              <ChefHat size={40} />
            </div>
            <p className="text-xl text-muted-foreground">You haven't saved any recipes yet.</p>
            <Link href="/" className="text-primary hover:underline mt-4 inline-block font-medium">
              Start scanning now &rarr;
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {recipes.map((recipe) => (
              <GlassCard key={recipe.id} className="group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold">{recipe.title}</h2>
                    <div className="flex gap-4 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock size={14} /> {recipe.cook_time}m</span>
                      <span className="flex items-center gap-1"><Flame size={14} /> {recipe.calories}kcal</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-primary/10 text-primary px-2 py-1 rounded self-start">
                      {recipe.difficulty}
                    </span>
                    <form action={async () => {
                      "use server"
                      await deleteRecipe(recipe.id)
                    }}>
                      <button className="text-muted-foreground hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </form>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Ingredients</h3>
                  <div className="flex flex-wrap gap-2">
                    {recipe.recipe_ingredients.map((ing: any) => (
                      <span key={ing.id} className="text-xs bg-muted px-2 py-1 rounded">
                        {ing.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-border/50">
                  <button className="text-sm font-bold text-primary hover:underline">
                    View Full Instructions &rarr;
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
