"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { getMealPlans } from "@/lib/api"
import { isAuthenticated } from "@/lib/auth"
import Link from "next/link"
import { Plus, Calendar } from "lucide-react"

interface MealPlan {
  id: number
  name: string
  start_date: string
  end_date: string
  total_meals: number
  duration_days: number
}

export default function MealPlansPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [mealPlans, setMealPlans] = useState<MealPlan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
      return
    }

    loadMealPlans()
  }, [])

  async function loadMealPlans() {
    try {
      setLoading(true)
      const data = await getMealPlans()
      setMealPlans(data.results || [])
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load meal plans",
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
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Meal Plans</h1>
              <p className="text-muted-foreground mt-2">Plan your weekly meals</p>
            </div>
            <Link href="/meals/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Plan
              </Button>
            </Link>
          </div>

          {/* Meal Plans Grid */}
          {loading ? (
            <div className="text-center text-muted-foreground py-12">Loading meal plans...</div>
          ) : mealPlans.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-50" />
                <p className="text-muted-foreground">No meal plans yet. Create your first plan!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mealPlans.map((plan) => (
                <Link key={plan.id} href={`/meals/${plan.id}`}>
                  <Card className="h-full hover:border-primary/50 transition cursor-pointer">
                    <CardHeader>
                      <CardTitle>{plan.name}</CardTitle>
                      <CardDescription>
                        {plan.start_date} to {plan.end_date}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Duration:</span>
                          <span className="font-medium">{plan.duration_days} days</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Meals:</span>
                          <span className="font-medium">{plan.total_meals}</span>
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
