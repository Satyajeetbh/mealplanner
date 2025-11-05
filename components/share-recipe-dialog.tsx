"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { shareRecipe } from "@/lib/api"
import { Share2, Copy, Check } from "lucide-react"

interface ShareRecipeDialogProps {
  recipeId: number
  recipeName: string
  shareLink?: string
}

export function ShareRecipeDialog({ recipeId, recipeName, shareLink }: ShareRecipeDialogProps) {
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const fullShareLink = shareLink ? `${window.location.origin}/shared-recipes/${shareLink}` : ""

  async function handleShare() {
    if (!email) {
      toast({
        title: "Error",
        description: "Please enter an email address",
        variant: "destructive",
      })
      return
    }

    try {
      setLoading(true)
      await shareRecipe(recipeId, { email, message })
      toast({
        title: "Success",
        description: `Recipe shared with ${email}!`,
      })
      setEmail("")
      setMessage("")
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to share recipe",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  function copyToClipboard() {
    if (fullShareLink) {
      navigator.clipboard.writeText(fullShareLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      toast({
        title: "Success",
        description: "Share link copied to clipboard!",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Share2 className="h-4 w-4 mr-2" />
        Share
      </Button>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share Recipe</DialogTitle>
          <DialogDescription>Share "{recipeName}" with others</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Share Link Section */}
          {fullShareLink && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Share Link</label>
              <div className="flex gap-2">
                <Input value={fullShareLink} readOnly className="flex-1 text-xs" />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={copyToClipboard}
                  className="px-3 bg-transparent"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">Anyone with this link can view the recipe</p>
            </div>
          )}

          <div className="border-t pt-4 space-y-2">
            <label className="text-sm font-medium">Send via Email</label>
            <div className="space-y-2">
              <Input
                placeholder="recipient@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
              />
              <Textarea
                placeholder="Add a personal message (optional)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
              />
            </div>
            <Button onClick={handleShare} disabled={loading} className="w-full">
              {loading ? "Sending..." : "Send Recipe"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
