"use client"

import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Sidebar } from "./layout/sidebar"
import { useState } from "react"
import { MenuIcon } from "./icons/MenuIcon"

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
        >
          <MenuIcon />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side="right"
        align="end"
        className="mt-[56px] w-[300px] p-0 border-none rounded-l-2xl"
        sideOffset={0}
      >
        <div className="h-auto">
          <Sidebar isMobile onClose={() => setIsOpen(false)} />
        </div>
      </PopoverContent>
    </Popover>
  )
} 