"use server"

import { createClient } from "@/utils/supabase/server"
import { revalidatePath } from "next/cache"

export async function deleteRecipe(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error("Unauthorized")
  }

  const { error } = await supabase
    .from("recipes")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/my-recipes")
}

export async function saveRecipeAction(recipe: any) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    throw new Error("Unauthorized")
  }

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

  revalidatePath("/my-recipes")
  return recipeData
}
