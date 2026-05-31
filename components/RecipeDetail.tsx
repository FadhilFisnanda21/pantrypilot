"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Clock, Flame, ChefHat, Save, CheckCircle2 } from "lucide-react"
import { GlassCard } from "./ui/GlassCard"
import { AnimatedButton } from "./ui/AnimatedButton"
import { createClient } from "@/utils/supabase/client"

interface RecipeDetailProps {
  recipe: any
  onClose: () => void
}

export function RecipeDetail({ recipe, onClose }: RecipeDetailProps) {
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const supabase = createClient()

  const handleSave = async () => {
    setSaving(true)
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      alert("Please sign in to save recipes!")
      setSaving(false)
      return
    }

    try {
      // 1. Insert Recipe
      const { data: recipeData, error: recipeError } = await supabase
        .from('recipes')
        .insert({
          user_id: user.id,
          title: recipe.title,
          cook_time: recipe.cook_time,
          difficulty: recipe.difficulty,
          calories: recipe.nutrition.calories,
          instructions: recipe.instructions
        })
        .select()
        .single()

      if (recipeError) throw recipeError

      // 2. Insert Ingredients
      const ingredientsToInsert = recipe.ingredients.map((ing: any) => ({
        recipe_id: recipeData.id,
        name: ing.name,
        amount: ing.amount,
        is_missing: ing.is_missing
      }))

      const { error: ingError } = await supabase
        .from('recipe_ingredients')
        .insert(ingredientsToInsert)

      if (ingError) throw ingError

      setSaved(true)
    } catch (err: any) {
      console.error("Save Error:", err)
      alert("Failed to save recipe: " + err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="w-full max-w-2xl"
      >
        <GlassCard className="max-h-[90vh] overflow-y-auto p-0 border-none bg-background">
          <div className="relative h-48 bg-primary/20 flex items-center justify-center overflow-hidden">
            <ChefHat size={80} className="text-primary/20" />
            <button 
              onClick={onClose}
              className="absolute right-4 top-4 p-2 rounded-full bg-black/20 text-white hover:bg-black/40 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold">{recipe.title}</h2>
                <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock size={16} /> {recipe.cook_time} mins</span>
                  <span className="flex items-center gap-1"><Flame size={16} /> {recipe.nutrition.calories} kcal</span>
                </div>
              </div>
              <AnimatedButton 
                variant={saved ? "outline" : "primary"}
                onClick={handleSave} 
                disabled={saving || saved}
              >
                {saved ? <CheckCircle2 className="mr-2" /> : <Save className="mr-2" />}
                {saved ? "Saved" : saving ? "Saving..." : "Save Recipe"}
              </AnimatedButton>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold mb-4 border-b pb-2">Ingredients</h3>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ing: any, i: number) => (
                    <li key={i} className="flex justify-between items-center text-sm">
                      <span className={ing.is_missing ? "text-accent font-medium" : ""}>
                        {ing.name} {ing.is_missing && <span className="text-[10px] uppercase ml-1">(Missing)</span>}
                      </span>
                      <span className="text-muted-foreground">{ing.amount}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-4 border-b pb-2">Instructions</h3>
                <ol className="space-y-4">
                  {recipe.instructions.map((step: string, i: number) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  )
}
