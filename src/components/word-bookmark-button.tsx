"use client"

import { Button } from "@/components/ui/button"
import { Bookmark } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

export function WordBookmarkButton() {
  const [isSaved, setIsSaved] = useState(false)

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setIsSaved(!isSaved)}
      className="h-9 w-9"
    >
      <Bookmark
        className={cn(
          "h-5 w-5 transition-colors",
          isSaved ? "fill-current text-primary" : "text-muted-foreground"
        )}
      />
    </Button>
  )
} 