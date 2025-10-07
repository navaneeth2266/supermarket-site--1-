"use client"

import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Navbar() {
  return (
    <div className="flex h-16 items-center gap-3 md:gap-6">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-primary">POKAK</span>
        <span className="sr-only">Supermarket</span>
      </div>

      <div className="hidden md:flex items-center text-sm text-muted-foreground">
        <span className="rounded-md bg-secondary px-2 py-1">Location</span>
      </div>

      <div className="flex-1" />

      <div className="w-full max-w-xl">
        <div className="relative">
          <Input className="pl-10" placeholder='Search for "Ice Cream"' aria-label="Search products" />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        </div>
      </div>

      <div className="flex-1" />

      <div className="hidden md:flex items-center gap-2">
        <Button variant="ghost" className="text-sm">
          AI
        </Button>
        <Button variant="ghost" className="text-sm">
          Offers
        </Button>
        <Button variant="ghost" className="text-sm">
          Cart
        </Button>
        <Button variant="ghost" className="text-sm">
          Profile
        </Button>
      </div>
    </div>
  )
}
