"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { getSharedRecipe } from "@/lib/api"
import { Clock, Users, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface RecipeIngredient {
  id: number
  ingredient_name: string
  quantity: number
  unit: string
  note: string
}

interface DietaryRestriction {
  id: number
  name: string
}

interface Recipe {
  id: number
  title: string
  description: string
  instructions: string
  servings: number
  cook_time_minutes: number
  tags: Array<{ id: number; name: string }>
  dietary_restrictions: DietaryRestriction[]
  recipe_ingredients: RecipeIngredient[]
  shared_by: string
}

export default function SharedRecipePage() {
  const params = useParams()
  const { toast } = useToast()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadRecipe()
  }, [params])

  async function loadRecipe() {
    try {
      const data = await getSharedRecipe(params.shareToken as string)
      setRecipe(data)
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Could not load shared recipe. It may have expired or been deleted.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-muted-foreground">Loading recipe...</div>
        </main>
      </>
    )
  }

  if (!recipe) {
    return (
      <>
        <Navbar />
        <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-muted-foreground">Recipe not found or sharing link has expired</div>
        </main>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>

        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">{recipe.title}</h1>
            <p className="text-muted-foreground mt-2">{recipe.description}</p>
            {recipe.shared_by && <p className="text-sm text-muted-foreground mt-2">Shared by {recipe.shared_by}</p>}
          </div>

          {/* Meta Info */}
          <div className="flex gap-4">
            <Card className="flex-1">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Cook Time</p>
                    <p className="font-medium">{recipe.cook_time_minutes} minutes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="flex-1">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Servings</p>
                    <p className="font-medium">{recipe.servings}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Dietary Info */}
          {recipe.dietary_restrictions && recipe.dietary_restrictions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Dietary Info</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {recipe.dietary_restrictions.map((restriction) => (
                    <span
                      key={restriction.id}
                      className="px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium"
                    >
                      {restriction.name}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tags */}
          {recipe.tags.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {recipe.tags.map((tag) => (
                    <span key={tag.id} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                      {tag.name}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Ingredients */}
          <Card>
            <CardHeader>
              <CardTitle>Ingredients</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recipe.recipe_ingredients.map((ingredient) => (
                  <div key={ingredient.id} className="flex justify-between">
                    <span>{ingredient.ingredient_name}</span>
                    <span className="text-muted-foreground">
                      {ingredient.quantity} {ingredient.unit}
                      {ingredient.note && ` (${ingredient.note})`}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose dark:prose-invert max-w-none">
                <p className="whitespace-pre-wrap">{recipe.instructions}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
