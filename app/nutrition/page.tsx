"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { NutritionChart } from "@/components/nutrition-chart"
import { useToast } from "@/hooks/use-toast"
import { getNutritionStats, getWeeklyNutritionAnalytics } from "@/lib/api"
import { isAuthenticated } from "@/lib/auth"
import { Flame, Droplet, Zap, TrendingUp } from "lucide-react"

interface NutritionStat {
  label: string
  value: string
  unit: string
  icon: React.ReactNode
}

export default function NutritionDashboard() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<NutritionStat[]>([])
  const [weeklyData, setWeeklyData] = useState<any[]>([])
  const [macroData, setMacroData] = useState<any[]>([])

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
      return
    }

    loadNutritionData()
  }, [])

  async function loadNutritionData() {
    try {
      setLoading(true)

      // Get current nutrition stats
      const statsData = await getNutritionStats().catch(() => ({}))

      // Get weekly nutrition data
      const today = new Date()
      const sevenDaysAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
      const weeklyData = await getWeeklyNutritionAnalytics(
        sevenDaysAgo.toISOString().split("T")[0],
        today.toISOString().split("T")[0],
      ).catch(() => ({ daily: [] }))

      // Process stats
      const processedStats: NutritionStat[] = [
        {
          label: "Total Calories",
          value: statsData.total_calories || "0",
          unit: "kcal",
          icon: <Flame className="h-5 w-5 text-orange-500" />,
        },
        {
          label: "Protein",
          value: statsData.total_protein || "0",
          unit: "g",
          icon: <Zap className="h-5 w-5 text-blue-500" />,
        },
        {
          label: "Carbs",
          value: statsData.total_carbs || "0",
          unit: "g",
          icon: <TrendingUp className="h-5 w-5 text-green-500" />,
        },
        {
          label: "Fat",
          value: statsData.total_fat || "0",
          unit: "g",
          icon: <Droplet className="h-5 w-5 text-yellow-500" />,
        },
      ]

      setStats(processedStats)

      // Process weekly data for chart
      if (weeklyData.daily && Array.isArray(weeklyData.daily)) {
        setWeeklyData(
          weeklyData.daily.map((day: any) => ({
            name: new Date(day.date).toLocaleDateString("en-US", { weekday: "short" }),
            calories: Math.round(day.calories || 0),
          })),
        )
      }

      // Process macro data for pie chart
      const totalMacros = {
        protein: statsData.total_protein || 0,
        carbs: statsData.total_carbs || 0,
        fat: statsData.total_fat || 0,
      }

      setMacroData([
        { name: "Protein", value: Math.round(totalMacros.protein) },
        { name: "Carbs", value: Math.round(totalMacros.carbs) },
        { name: "Fat", value: Math.round(totalMacros.fat) },
      ])
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load nutrition data",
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
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-muted-foreground">Loading nutrition dashboard...</div>
        </main>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold">Nutrition Dashboard</h1>
            <p className="text-muted-foreground mt-2">Track your nutritional intake and analytics</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold mt-1">
                        {stat.value}
                        <span className="text-sm text-muted-foreground ml-1">{stat.unit}</span>
                      </p>
                    </div>
                    {stat.icon}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {weeklyData.length > 0 && (
              <NutritionChart
                data={weeklyData}
                type="line"
                title="Weekly Calorie Intake"
                description="Your daily calorie consumption over the last 7 days"
                dataKey="calories"
              />
            )}

            {macroData.length > 0 && (
              <NutritionChart
                data={macroData}
                type="pie"
                title="Macronutrient Breakdown"
                description="Protein, Carbs, and Fat distribution"
                dataKey="value"
              />
            )}
          </div>

          {/* Nutrition Tips */}
          <Card>
            <CardHeader>
              <CardTitle>Nutrition Tips</CardTitle>
              <CardDescription>Recommendations for balanced nutrition</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                    1
                  </div>
                  <p className="text-sm">Aim for a balanced mix of macronutrients: 40% carbs, 30% protein, 30% fat</p>
                </li>
                <li className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                    2
                  </div>
                  <p className="text-sm">Stay hydrated by drinking at least 8 glasses of water daily</p>
                </li>
                <li className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                    3
                  </div>
                  <p className="text-sm">Include a variety of fruits and vegetables in your meal plans</p>
                </li>
                <li className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                    4
                  </div>
                  <p className="text-sm">Monitor portion sizes to maintain a healthy calorie intake</p>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
