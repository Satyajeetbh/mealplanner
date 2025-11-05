"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FavoriteButton } from "@/components/favorite-button"
import { RecipeRating } from "@/components/recipe-rating"
import { ShareRecipeDialog } from "@/components/share-recipe-dialog"
import { useToast } from "@/hooks/use-toast"
import { getRecipe, deleteRecipe, getRecipeShareLink } from "@/lib/api"
import { isAuthenticated } from "@/lib/auth"
import Link from "next/link"
import { ArrowLeft, Clock, Users, Trash2 } from "lucide-react"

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
}

export default function RecipeDetailPage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [shareLink, setShareLink] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
      return
    }

    loadRecipe()
  }, [params])

  async function loadRecipe() {
    try {
      const [recipeData, shareLinkData] = await Promise.all([
        getRecipe(Number.parseInt(params.id as string)),
        getRecipeShareLink(Number.parseInt(params.id as string)).catch(() => ({})),
      ])
      setRecipe(recipeData)
      setShareLink(shareLinkData.share_token || "")
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load recipe",
        variant: "destructive",
      })
      router.push("/recipes")
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this recipe?")) return

    try {
      setDeleting(true)
      await deleteRecipe(Number.parseInt(params.id as string))
      toast({
        title: "Success",
        description: "Recipe deleted successfully",
      })
      router.push("/recipes")
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete recipe",
        variant: "destructive",
      })
    } finally {
      setDeleting(false)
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
          <div className="text-center text-muted-foreground">Recipe not found</div>
        </main>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/recipes" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Recipes
        </Link>

        <div className="space-y-6">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold">{recipe.title}</h1>
              <p className="text-muted-foreground mt-2">{recipe.description}</p>
            </div>
            <div className="flex gap-2 flex-col sm:flex-row">
              <FavoriteButton recipeId={recipe.id} />
              <ShareRecipeDialog recipeId={recipe.id} recipeName={recipe.title} shareLink={shareLink} />
              <Button variant="destructive" size="sm" onClick={handleDelete} disabled={deleting}>
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </Button>
            </div>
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

          {/* Rating Section */}
          <RecipeRating recipeId={recipe.id} />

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

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button className="flex-1">Use in Meal Plan</Button>
            <Link href={`/recipes/${recipe.id}/edit`} className="flex-1">
              <Button variant="outline" className="w-full bg-transparent">
                Edit Recipe
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
