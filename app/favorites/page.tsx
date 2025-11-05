"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { getFavoriteRecipes } from "@/lib/api"
import { isAuthenticated } from "@/lib/auth"
import Link from "next/link"
import { Heart, Clock, Utensils } from "lucide-react"

interface Recipe {
  id: number
  title: string
  description: string
  cook_time_minutes: number
  ingredient_count: number
  created_at: string
}

export default function FavoritesPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
      return
    }

    loadFavorites()
  }, [])

  async function loadFavorites() {
    try {
      setLoading(true)
      const data = await getFavoriteRecipes()
      setRecipes(data.results || [])
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load favorites",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Favorite Recipes</h1>
            <p className="text-muted-foreground mt-2">Your collection of favorite recipes</p>
          </div>

          {/* Recipes Grid */}
          {loading ? (
            <div className="text-center text-muted-foreground py-12">Loading favorites...</div>
          ) : recipes.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-50" />
                <p className="text-muted-foreground">No favorite recipes yet.</p>
                <Link href="/recipes">
                  <Button variant="link" className="mt-2">
                    Browse recipes
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recipes.map((recipe) => (
                <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
                  <Card className="h-full hover:border-primary/50 transition cursor-pointer">
                    <CardHeader>
                      <CardTitle className="line-clamp-2">{recipe.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{recipe.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {recipe.cook_time_minutes} min
                        </div>
                        <div className="flex items-center gap-1">
                          <Utensils className="h-4 w-4" />
                          {recipe.ingredient_count} items
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  )
}
