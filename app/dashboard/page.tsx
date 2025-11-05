"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { getRecipes, getMealPlans } from "@/lib/api"
import { isAuthenticated } from "@/lib/auth"
import Link from "next/link"
import { Plus, BookOpen, Calendar, ShoppingCart } from "lucide-react"

interface Recipe {
  id: number
  title: string
  cook_time_minutes: number
  ingredient_count: number
}

interface MealPlan {
  id: number
  name: string
  start_date: string
  end_date: string
  total_meals: number
}

export default function DashboardPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [mealPlans, setMealPlans] = useState<MealPlan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
      return
    }

    loadData()
  }, [])

  async function loadData() {
    try {
      const [recipesData, mealsData] = await Promise.all([
        getRecipes({ page_size: 5 }),
        getMealPlans({ ordering: "-start_date", page_size: 5 }),
      ])

      setRecipes(recipesData.results || [])
      setMealPlans(mealsData.results || [])
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load data",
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
            <h1 className="text-3xl font-bold">Welcome to MealPlanner</h1>
            <p className="text-muted-foreground mt-2">Organize your recipes and plan your meals efficiently</p>
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="hover:border-primary/50 transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BookOpen className="h-5 w-5 text-primary" />
                  Recipes
                </CardTitle>
                <CardDescription>Manage your collection</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/recipes/new">
                  <Button className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Recipe
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:border-primary/50 transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calendar className="h-5 w-5 text-primary" />
                  Meal Plans
                </CardTitle>
                <CardDescription>Plan your meals</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/meals/new">
                  <Button className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Plan
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:border-primary/50 transition">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <ShoppingCart className="h-5 w-5 text-primary" />
                  Shopping Lists
                </CardTitle>
                <CardDescription>From meal plans</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/meals">
                  <Button variant="outline" className="w-full bg-transparent">
                    View Plans
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Recent Recipes */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Recent Recipes</CardTitle>
                  <CardDescription>Your latest recipe additions</CardDescription>
                </div>
                <Link href="/recipes">
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center text-muted-foreground py-8">Loading...</div>
              ) : recipes.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  <p>No recipes yet.</p>
                  <Link href="/recipes/new">
                    <Button variant="link" className="mt-2">
                      Create your first recipe
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  {recipes.map((recipe) => (
                    <Link
                      key={recipe.id}
                      href={`/recipes/${recipe.id}`}
                      className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition"
                    >
                      <div>
                        <p className="font-medium">{recipe.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {recipe.cook_time_minutes} min • {recipe.ingredient_count} ingredients
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Meal Plans */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Recent Meal Plans</CardTitle>
                  <CardDescription>Your upcoming meal planning schedules</CardDescription>
                </div>
                <Link href="/meals">
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center text-muted-foreground py-8">Loading...</div>
              ) : mealPlans.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  <p>No meal plans yet.</p>
                  <Link href="/meals/new">
                    <Button variant="link" className="mt-2">
                      Create your first meal plan
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  {mealPlans.map((plan) => (
                    <Link
                      key={plan.id}
                      href={`/meals/${plan.id}`}
                      className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition"
                    >
                      <div>
                        <p className="font-medium">{plan.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {plan.start_date} to {plan.end_date} • {plan.total_meals} meals
                        </p>
                      </div>
                      <div className="text-sm font-medium text-primary">{plan.total_meals}</div>
                    </Link>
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
