"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { getDietaryRestrictions, getUserDietaryPreferences, updateUserDietaryPreferences } from "@/lib/api"
import { Check } from "lucide-react"

interface DietaryRestriction {
  id: number
  name: string
  description?: string
}

export default function DietaryPreferences() {
  const { toast } = useToast()
  const [restrictions, setRestrictions] = useState<DietaryRestriction[]>([])
  const [selectedRestrictions, setSelectedRestrictions] = useState<number[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadDietaryData()
  }, [])

  async function loadDietaryData() {
    try {
      const [restrictionsData, preferencesData] = await Promise.all([
        getDietaryRestrictions(),
        getUserDietaryPreferences(),
      ])

      setRestrictions(restrictionsData.results || restrictionsData)
      setSelectedRestrictions(preferencesData.dietary_restrictions || [])
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Failed to load dietary restrictions",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  async function handleSave() {
    try {
      setSaving(true)
      await updateUserDietaryPreferences({
        dietary_restrictions: selectedRestrictions,
      })

      toast({
        title: "Success",
        description: "Dietary preferences updated!",
      })
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save preferences",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="text-center text-muted-foreground py-8">Loading dietary restrictions...</div>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dietary Preferences</CardTitle>
        <CardDescription>Select your dietary restrictions and preferences</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {restrictions.map((restriction) => (
            <button
              key={restriction.id}
              onClick={() =>
                setSelectedRestrictions((prev) =>
                  prev.includes(restriction.id)
                    ? prev.filter((id) => id !== restriction.id)
                    : [...prev, restriction.id],
                )
              }
              className={`p-4 rounded-lg border-2 transition text-left ${
                selectedRestrictions.includes(restriction.id)
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">{restriction.name}</p>
                  {restriction.description && (
                    <p className="text-sm text-muted-foreground">{restriction.description}</p>
                  )}
                </div>
                {selectedRestrictions.includes(restriction.id) && (
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                )}
              </div>
            </button>
          ))}
        </div>

        <Button onClick={handleSave} disabled={saving} className="w-full">
          {saving ? "Saving..." : "Save Preferences"}
        </Button>
      </CardContent>
    </Card>
  )
}
