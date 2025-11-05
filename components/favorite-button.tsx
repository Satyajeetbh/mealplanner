"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { favoriteRecipe, unfavoriteRecipe, checkIfFavorited } from "@/lib/api"
import { Heart } from "lucide-react"

interface FavoriteButtonProps {
  recipeId: number
  onFavoriteChange?: (isFavorited: boolean) => void
}

export function FavoriteButton({ recipeId, onFavoriteChange }: FavoriteButtonProps) {
  const { toast } = useToast()
  const [isFavorited, setIsFavorited] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkFavoriteStatus()
  }, [recipeId])

  async function checkFavoriteStatus() {
    try {
      const data = await checkIfFavorited(recipeId)
      setIsFavorited(data.is_favorite || false)
    } catch (error) {
      // If error, assume not favorited
      setIsFavorited(false)
    } finally {
      setLoading(false)
    }
  }

  async function handleToggleFavorite() {
    try {
      setLoading(true)
      if (isFavorited) {
        await unfavoriteRecipe(recipeId)
        setIsFavorited(false)
        toast({
          title: "Success",
          description: "Removed from favorites",
        })
      } else {
        await favoriteRecipe(recipeId)
        setIsFavorited(true)
        toast({
          title: "Success",
          description: "Added to favorites",
        })
      }
      onFavoriteChange?.(isFavorited)
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update favorite",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleToggleFavorite}
      disabled={loading}
      className={isFavorited ? "border-red-500 text-red-500 hover:bg-red-50" : ""}
    >
      <Heart className={`h-4 w-4 mr-2 ${isFavorited ? "fill-current" : ""}`} />
      {isFavorited ? "Favorited" : "Favorite"}
    </Button>
  )
}
