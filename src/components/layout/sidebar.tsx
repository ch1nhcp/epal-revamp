"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { HomeIcon } from "../icons/HomeIcon"
import { MessageCircleIcon } from "../icons/MessageCircleIcon"
import { BookTextIcon } from "../icons/BookTextIcon"
import { SettingsGearIcon } from "../icons/SettingsGearIcon"
import { UserIcon } from "../icons/UserIcon"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Fragment } from "react"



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
  }
]

const settingsMenuItems = [
  {
    label: "Settings",
  },
  {
    label: "Report a problem",
  },
  {
    label: "Sign out",
  }
]

interface SidebarProps {
  isMobile?: boolean
  onClose?: () => void
}

export function Sidebar({ isMobile, onClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className={cn(
      "flex h-full flex-col items-center",
      isMobile ? "w-full px-4 py-6 rounded-xl border gap-4" : "fixed left-0 w-[76px] px-3 py-4"
    )}>
      <div className="text-lg font-bold items-center justify-center sm:flex hidden cursor-pointer">
        Epal
      </div>
      <div className={cn(
        "flex h-full w-full flex-col",
        isMobile ? "gap-1" : "items-center justify-center gap-2"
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
                "flex items-center rounded-xl transition-colors",
                isMobile ?
                  "p-4 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50" :
                  "justify-center p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
                isActive && "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50"
              )}
            >
              {isMobile ? (
                <div className="flex items-center gap-1">
                  <span className="text-base font-medium">{link.label}</span>
                </div>
              ) : (
                <Icon />
              )}
            </Link>
          )
        })}
      </div>
      <Popover>
        <PopoverTrigger asChild>
          <div className="justify-center p-2 rounded-xl text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 cursor-pointer">
            <SettingsGearIcon />
          </div>
        </PopoverTrigger>
        <PopoverContent
          side="left"
          className="mb-20 p-0 border-none rounded-xl">
          <ul className="h-auto px-4 py-6 rounded-xl border">
            {settingsMenuItems.map((item) => (
              <Fragment key={item.label}>
                {item.label === "Sign out" && (
                  <hr className="my-2 border-zinc-200 dark:border-zinc-700" />
                )}
                <li
                  key={item.label}
                  className="flex items-center rounded-xl p-4 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 cursor-pointer"
                >
                  <div className="flex items-center gap-1">
                    <span className="text-base font-medium">{item.label}</span>
                  </div>
                </li>
              </Fragment>
            ))}
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  )
}