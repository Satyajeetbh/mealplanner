"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { createRecipe, getTags, getDietaryRestrictions } from "@/lib/api"
import { isAuthenticated } from "@/lib/auth"
import Link from "next/link"
import { ArrowLeft, Plus, X } from "lucide-react"

interface Tag {
  id: number
  name: string
}

interface DietaryRestriction {
  id: number
  name: string
}

interface Ingredient {
  ingredient_name: string
  quantity: number
  unit: string
  note: string
}

export default function NewRecipePage() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [tags, setTags] = useState<Tag[]>([])
  const [dietaryRestrictions, setDietaryRestrictions] = useState<DietaryRestriction[]>([])
  const [selectedTags, setSelectedTags] = useState<number[]>([])
  const [selectedDietary, setSelectedDietary] = useState<number[]>([])
  const [ingredients, setIngredients] = useState<Ingredient[]>([])
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    instructions: "",
    servings: 1,
    cook_time_minutes: 30,
  })

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
      return
    }

    loadData()
  }, [])

  async function loadData() {
    try {
      const [tagsData, dietaryData] = await Promise.all([getTags(), getDietaryRestrictions()])
      setTags(tagsData.results || [])
      setDietaryRestrictions(dietaryData.results || dietaryData)
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load data",
        variant: "destructive",
      })
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    try {
      await createRecipe({
        ...formData,
        tag_ids: selectedTags,
        dietary_restriction_ids: selectedDietary,
        ingredients_data: ingredients,
      })

      toast({
        title: "Success",
        description: "Recipe created successfully!",
      })

      router.push("/recipes")
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create recipe",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  function addIngredient() {
    setIngredients([...ingredients, { ingredient_name: "", quantity: 1, unit: "", note: "" }])
  }

  function removeIngredient(index: number) {
    setIngredients(ingredients.filter((_, i) => i !== index))
  }

  return (
    <>
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/recipes" className="inline-flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Recipes
        </Link>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create New Recipe</CardTitle>
              <CardDescription>Add a new recipe to your collection</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Title</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  placeholder="Spaghetti Carbonara"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="A brief description of your recipe..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Instructions</label>
                <Textarea
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                  required
                  placeholder="Step-by-step cooking instructions..."
                  rows={5}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Servings</label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.servings}
                    onChange={(e) => setFormData({ ...formData, servings: Number.parseInt(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Cook Time (minutes)</label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.cook_time_minutes}
                    onChange={(e) => setFormData({ ...formData, cook_time_minutes: Number.parseInt(e.target.value) })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Dietary Info */}
          <Card>
            <CardHeader>
              <CardTitle>Dietary Info</CardTitle>
              <CardDescription>Mark dietary restrictions this recipe accommodates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {dietaryRestrictions.map((restriction) => (
                  <button
                    key={restriction.id}
                    type="button"
                    onClick={() =>
                      setSelectedDietary((prev) =>
                        prev.includes(restriction.id)
                          ? prev.filter((id) => id !== restriction.id)
                          : [...prev, restriction.id],
                      )
                    }
                    className={`px-3 py-1 rounded-full text-sm transition ${
                      selectedDietary.includes(restriction.id)
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-accent"
                    }`}
                  >
                    {restriction.name}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card>
            <CardHeader>
              <CardTitle>Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() =>
                      setSelectedTags((prev) =>
                        prev.includes(tag.id) ? prev.filter((id) => id !== tag.id) : [...prev, tag.id],
                      )
                    }
                    className={`px-3 py-1 rounded-full text-sm transition ${
                      selectedTags.includes(tag.id)
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-accent"
                    }`}
                  >
                    {tag.name}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Ingredients */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Ingredients</CardTitle>
                <Button type="button" variant="outline" size="sm" onClick={addIngredient}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {ingredients.map((ingredient, index) => (
                  <div key={index} className="flex gap-2 items-end">
                    <Input
                      placeholder="Ingredient name"
                      value={ingredient.ingredient_name}
                      onChange={(e) => {
                        const newIngredients = [...ingredients]
                        newIngredients[index].ingredient_name = e.target.value
                        setIngredients(newIngredients)
                      }}
                      className="flex-1"
                    />
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="Qty"
                      value={ingredient.quantity}
                      onChange={(e) => {
                        const newIngredients = [...ingredients]
                        newIngredients[index].quantity = Number.parseFloat(e.target.value) || 0
                        setIngredients(newIngredients)
                      }}
                      className="w-20"
                    />
                    <Input
                      placeholder="Unit"
                      value={ingredient.unit}
                      onChange={(e) => {
                        const newIngredients = [...ingredients]
                        newIngredients[index].unit = e.target.value
                        setIngredients(newIngredients)
                      }}
                      className="w-20"
                    />
                    <Button type="button" variant="ghost" size="sm" onClick={() => removeIngredient(index)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-2">
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? "Creating..." : "Create Recipe"}
            </Button>
            <Link href="/recipes" className="flex-1">
              <Button type="button" variant="outline" className="w-full bg-transparent">
                Cancel
              </Button>
            </Link>
          </div>
        </form>
      </main>
    </>
  )
}
