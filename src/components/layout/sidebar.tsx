"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { HomeIcon } from "../icons/HomeIcon"
import { MessageCircleIcon } from "../icons/MessageCircleIcon"
import { BookTextIcon } from "../icons/BookTextIcon"
import { SettingsGearIcon } from "../icons/SettingsGearIcon"
import { UserIcon } from "../icons/UserIcon"

const sidebarLinks = [
  {
    icon: HomeIcon,
    label: "Home",
    href: "/",
  },
  {
    icon: MessageCircleIcon,
    label: "Messages",
    href: "/messages",
  },
  {
    icon: BookTextIcon,
    label: "Vocabulary",
    href: "/vocabulary",
  },
  {
    icon: UserIcon,
    label: "Profile",
    href: "/profile",
  },
  {
    icon: SettingsGearIcon,
    label: "Settings",
    href: "/settings",
  },
]

interface SidebarProps {
  isMobile?: boolean
  onClose?: () => void
}

export function Sidebar({ isMobile, onClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className={cn(
      "flex h-full flex-col items-center bg-zinc-50 dark:bg-zinc-950",
      isMobile ? "w-full px-4 py-6" : "fixed left-0 w-[76px] px-3 py-4"
    )}>
      <div className={cn(
        "flex h-full w-full flex-col",
        isMobile ? "gap-1" : "items-center justify-center gap-8"
      )}>
        {sidebarLinks.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={cn(
                "flex items-center rounded-lg transition-colors",
                isMobile ?
                  "p-4 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50" :
                  "justify-center p-3 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
                isActive && "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50"
              )}
            >
              {isMobile ? (
                <div className="flex items-center gap-3">
                  <span className="text-base font-medium">{link.label}</span>
                </div>
              ) : (
                <Icon />
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
} 