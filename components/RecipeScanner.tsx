"use client"

import { useState } from "react"
import { Camera, Loader2, Sparkles, X } from "lucide-react"
import { AnimatedButton } from "./ui/AnimatedButton"
import { GlassCard } from "./ui/GlassCard"
import { motion, AnimatePresence } from "framer-motion"
import { RecipeDetail } from "./RecipeDetail"

interface Recipe {
  title: string
  cook_time: number
  difficulty: "Easy" | "Medium" | "Hard"
  ingredients: { name: string; amount: string; is_missing: boolean }[]
  instructions: string[]
  nutrition: { calories: number; protein: string }
}

export function RecipeScanner() {
  const [loading, setLoading] = useState(false)
  const [recipes, setRecipes] = useState<Recipe[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setPreview(URL.createObjectURL(file))
    setLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append("image", file)

    try {
      const res = await fetch("/api/generate-recipe", {
        method: "POST",
        body: formData,
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setRecipes(data.recipes)
    } catch (err: any) {
      setError(err.message || "Failed to generate recipes. Check your API key.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {!recipes ? (
        <div className="flex flex-col items-center">
          <label className="relative cursor-pointer group">
            <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
            <GlassCard className="border-dashed border-2 border-primary/30 group-hover:border-primary/60 transition-colors w-full aspect-video flex flex-col items-center justify-center gap-4 min-w-[300px] md:min-w-[600px]">
              {preview ? (
                <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-xl" />
              ) : (
                <>
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Camera size={32} />
                  </div>
                  <div className="text-center">
                    <p className="text-xl font-bold">Snap Your Fridge</p>
                    <p className="text-muted-foreground">Click to upload or take a photo</p>
                  </div>
                </>
              )}
            </GlassCard>
          </label>
          {loading && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="mt-8 flex flex-col items-center gap-2 text-primary"
            >
              <Loader2 className="animate-spin" size={32} />
              <p className="font-medium animate-pulse text-lg">Gemini is curating recipes...</p>
            </motion.div>
          )}
          {error && (
            <p className="mt-4 text-red-500 font-medium bg-red-50 px-4 py-2 rounded-lg border border-red-100">{error}</p>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-bold flex items-center gap-2">
              <Sparkles className="text-accent" /> Curated Recipes
            </h2>
            <AnimatedButton variant="outline" size="sm" onClick={() => setRecipes(null)}>
              <X size={16} className="mr-2" /> Start Over
            </AnimatedButton>
          </div>
          
          <div className="grid gap-6 md:grid-cols-3">
            {recipes.map((recipe, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="h-full flex flex-col">
                  <div className="mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-1 rounded">
                      {recipe.difficulty}
                    </span>
                    <h3 className="text-xl font-bold mt-2">{recipe.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{recipe.cook_time} mins • {recipe.nutrition.calories} kcal</p>
                  </div>
                  
                  <div className="flex-1 space-y-4">
                    <div>
                      <h4 className="text-sm font-bold mb-2">Ingredients</h4>
                      <ul className="text-sm space-y-1">
                        {recipe.ingredients.slice(0, 3).map((ing: any, j: number) => (
                          <li key={j} className="flex justify-between">
                            <span>{ing.name}</span>
                            <span className="text-muted-foreground">{ing.amount}</span>
                          </li>
                        ))}
                        {recipe.ingredients.length > 3 && (
                          <li className="text-xs text-primary font-medium">+{recipe.ingredients.length - 3} more</li>
                        )}
                      </ul>
                    </div>
                  </div>

                  <AnimatedButton 
                    className="w-full mt-6" 
                    size="sm"
                    onClick={() => setSelectedRecipe(recipe)}
                  >
                    View Steps
                  </AnimatedButton>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {selectedRecipe && (
          <RecipeDetail 
            recipe={selectedRecipe} 
            onClose={() => setSelectedRecipe(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  )
}
