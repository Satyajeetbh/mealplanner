"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { getMealPlan, getRecipes, addMealToPlan, removeMealFromPlan, getShoppingList } from "@/lib/api"
import { isAuthenticated } from "@/lib/auth"
import Link from "next/link"
import { ArrowLeft, Plus, Trash2, Download } from "lucide-react"

interface Recipe {
  id: number
  title: string
  cook_time_minutes: number
}

interface Meal {
  id: number
  recipe_title: string
  date: string
  meal_type: string
  servings: number
}

interface MealPlan {
  id: number
  name: string
  start_date: string
  end_date: string
  meals: Meal[]
}

export default function MealPlanDetailPage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null)
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [addingMeal, setAddingMeal] = useState(false)
  const [newMeal, setNewMeal] = useState({
    recipe: "",
    date: "",
    meal_type: "breakfast",
    servings: 1,
  })

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
      return
    }

    loadData()
  }, [params])

  async function loadData() {
    try {
      const [planData, recipesData] = await Promise.all([
        getMealPlan(Number.parseInt(params.id as string)),
        getRecipes(),
      ])

      setMealPlan(planData)
      setRecipes(recipesData.results || [])
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load meal plan",
        variant: "destructive",
      })
      router.push("/meals")
    } finally {
      setLoading(false)
    }
  }

  async function handleAddMeal(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!newMeal.recipe || !newMeal.date) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }

    try {
      setAddingMeal(true)
      await addMealToPlan(Number.parseInt(params.id as string), newMeal)
      toast({
        title: "Success",
        description: "Meal added successfully!",
      })
      setNewMeal({ recipe: "", date: "", meal_type: "breakfast", servings: 1 })
      await loadData()
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add meal",
        variant: "destructive",
      })
    } finally {
      setAddingMeal(false)
    }
  }

  async function handleRemoveMeal(mealId: number) {
    try {
      await removeMealFromPlan(Number.parseInt(params.id as string), mealId)
      toast({
        title: "Success",
        description: "Meal removed successfully!",
      })
      await loadData()
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to remove meal",
        variant: "destructive",
      })
    }
  }

  async function handleDownloadShoppingList() {
    try {
      const data = await getShoppingList(Number.parseInt(params.id as string))
      const csv = [
        ["Ingredient", "Quantity", "Unit", "Notes"],
        ...data.items.map((item: any) => [item.ingredient, item.quantity, item.unit, item.notes]),
      ]
        .map((row) => row.map((cell) => `"${cell}"`).join(","))
        .join("\n")

      const blob = new Blob([csv], { type: "text/csv" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `shopping-list-${mealPlan?.name}.csv`
      a.click()
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to download shopping list",
        variant: "destructive",
      })
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-muted-foreground">Loading meal plan...</div>
        </main>
      </>
    )
  }

  if (!mealPlan) {
    return (
      <>
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-muted-foreground">Meal plan not found</div>
        </main>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/meals" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Meal Plans
        </Link>

        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">{mealPlan.name}</h1>
            <p className="text-muted-foreground mt-2">
              {mealPlan.start_date} to {mealPlan.end_date}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button onClick={handleDownloadShoppingList}>
              <Download className="h-4 w-4 mr-2" />
              Download Shopping List
            </Button>
          </div>

          {/* Add Meal Form */}
          <Card>
            <CardHeader>
              <CardTitle>Add Meal</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddMeal} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Recipe</label>
                    <select
                      value={newMeal.recipe}
                      onChange={(e) => setNewMeal({ ...newMeal, recipe: Number.parseInt(e.target.value) as any })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background"
                      required
                    >
                      <option value="">Select a recipe</option>
                      {recipes.map((recipe) => (
                        <option key={recipe.id} value={recipe.id}>
                          {recipe.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Date</label>
                    <Input
                      type="date"
                      value={newMeal.date}
                      onChange={(e) => setNewMeal({ ...newMeal, date: e.target.value })}
                      min={mealPlan.start_date}
                      max={mealPlan.end_date}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Type</label>
                    <select
                      value={newMeal.meal_type}
                      onChange={(e) => setNewMeal({ ...newMeal, meal_type: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-md bg-background"
                    >
                      <option>breakfast</option>
                      <option>lunch</option>
                      <option>dinner</option>
                      <option>snack</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <Button type="submit" disabled={addingMeal} className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Add
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Meals List */}
          <Card>
            <CardHeader>
              <CardTitle>Meals</CardTitle>
            </CardHeader>
            <CardContent>
              {mealPlan.meals.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No meals added yet</p>
              ) : (
                <div className="space-y-2">
                  {mealPlan.meals.map((meal) => (
                    <div
                      key={meal.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-border"
                    >
                      <div>
                        <p className="font-medium">{meal.recipe_title}</p>
                        <p className="text-sm text-muted-foreground">
                          {meal.date} • {meal.meal_type} • {meal.servings} serving(s)
                        </p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => handleRemoveMeal(meal.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
