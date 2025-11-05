"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { rateRecipe, getRecipeRatings, getUserRecipeRating } from "@/lib/api"
import { Star } from "lucide-react"

interface Rating {
  id: number
  rating: number
  review: string
  reviewer_name: string
  created_at: string
}

interface RecipeRatingProps {
  recipeId: number
}

export function RecipeRating({ recipeId }: RecipeRatingProps) {
  const { toast } = useToast()
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState("")
  const [userRating, setUserRating] = useState<Rating | null>(null)
  const [allRatings, setAllRatings] = useState<Rating[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [hoverRating, setHoverRating] = useState(0)

  useEffect(() => {
    loadRatings()
  }, [recipeId])

  async function loadRatings() {
    try {
      const [ratingsData, userRatingData] = await Promise.all([
        getRecipeRatings(recipeId).catch(() => ({ results: [] })),
        getUserRecipeRating(recipeId).catch(() => ({})),
      ])

      setAllRatings(ratingsData.results || [])
      if (userRatingData && userRatingData.id) {
        setUserRating(userRatingData)
        setRating(userRatingData.rating)
        setReview(userRatingData.review || "")
      }
    } catch (error: any) {
      console.error("Failed to load ratings", error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmitRating() {
    if (rating === 0) {
      toast({
        title: "Error",
        description: "Please select a rating",
        variant: "destructive",
      })
      return
    }

    try {
      setSubmitting(true)
      await rateRecipe(recipeId, { rating, review })
      toast({
        title: "Success",
        description: "Rating submitted!",
      })
      await loadRatings()
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to submit rating",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  const avgRating =
    allRatings.length > 0 ? (allRatings.reduce((sum, r) => sum + r.rating, 0) / allRatings.length).toFixed(1) : 0

  if (loading) {
    return <div className="text-center text-muted-foreground py-4">Loading ratings...</div>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ratings & Reviews</CardTitle>
        <CardDescription>
          {allRatings.length > 0
            ? `${avgRating} out of 5 stars (${allRatings.length} ${allRatings.length === 1 ? "review" : "reviews"})`
            : "No ratings yet"}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Rate Section */}
        <div className="space-y-4 border-b pb-6">
          <div>
            <p className="text-sm font-medium mb-2">Your Rating</p>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="transition"
                >
                  <Star
                    className={`h-6 w-6 ${
                      (hoverRating || rating) >= star ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Add a Review (optional)</label>
            <Textarea
              placeholder="Share your thoughts about this recipe..."
              value={review}
              onChange={(e) => setReview(e.target.value)}
              rows={3}
            />
          </div>

          <Button onClick={handleSubmitRating} disabled={submitting} className="w-full">
            {submitting ? "Submitting..." : "Submit Rating"}
          </Button>
        </div>

        {/* Reviews Section */}
        {allRatings.length > 0 && (
          <div className="space-y-4">
            <p className="text-sm font-medium">All Reviews</p>
            <div className="space-y-3">
              {allRatings.map((r) => (
                <div key={r.id} className="border rounded-lg p-3">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium text-sm">{r.reviewer_name}</p>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-3 w-3 ${
                              star <= r.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</p>
                  </div>
                  {r.review && <p className="text-sm text-muted-foreground">{r.review}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
