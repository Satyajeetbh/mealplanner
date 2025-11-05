"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { getStoredUser, logout as logoutAuth } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { logout } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChefHat, LogOut, User, Menu } from "lucide-react"

export function Navbar() {
  const router = useRouter()
  const { toast } = useToast()
  const user = getStoredUser()
  const [isLoading, setIsLoading] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = async () => {
    try {
      setIsLoading(true)
      await logout()
      logoutAuth()
      toast({
        title: "Success",
        description: "Logged out successfully",
      })
      router.push("/login")
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <nav className="border-b border-border bg-card sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2 font-bold hover:text-primary transition">
            <ChefHat className="h-6 w-6 text-primary" />
            <span className="text-lg hidden sm:inline">MealPlanner</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 flex-1 ml-8">
            <Link href="/dashboard" className="text-sm hover:text-primary transition">
              Dashboard
            </Link>
            <Link href="/recipes" className="text-sm hover:text-primary transition">
              Recipes
            </Link>
            <Link href="/favorites" className="text-sm hover:text-primary transition">
              Favorites
            </Link>
            <Link href="/meals" className="text-sm hover:text-primary transition">
              Meal Plans
            </Link>
            <Link href="/nutrition" className="text-sm hover:text-primary transition">
              Nutrition
            </Link>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">{user?.username}</span>
                  <Menu className="h-4 w-4 md:hidden" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {/* Mobile Navigation Items */}
                <div className="md:hidden space-y-1">
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard">Dashboard</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/recipes">Recipes</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/favorites">Favorites</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/meals">Meal Plans</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/nutrition">Nutrition</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="md:hidden" />
                </div>

                {/* User Info */}
                <div className="px-2 py-1.5 text-sm hidden sm:block">
                  <p className="font-medium">{user?.username}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
                <DropdownMenuSeparator className="hidden sm:block" />

                {/* Logout */}
                <DropdownMenuItem onClick={handleLogout} disabled={isLoading}>
                  <LogOut className="h-4 w-4 mr-2" />
                  {isLoading ? "Logging out..." : "Logout"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  )
}
