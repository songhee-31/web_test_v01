"use client"

import { Home, UtensilsCrossed, Dumbbell, User } from "lucide-react"
import { usePathname, useRouter } from "next/navigation"

const navItems = [
  { icon: Home, label: "홈", path: "/" },
  { icon: UtensilsCrossed, label: "식단", path: "/diet" },
  { icon: Dumbbell, label: "운동", path: "/workout" },
  { icon: User, label: "프로필", path: "/onboarding" },
]

export function BottomNav() {
  const router = useRouter()
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-md border-t border-border shadow-lg z-50">
      <div className="max-w-[480px] mx-auto flex items-center justify-around py-2 px-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.path
          return (
            <button
              key={item.label}
              onClick={() => router.push(item.path)}
              className={`flex flex-col items-center justify-center py-2 px-4 rounded-xl transition-all min-w-[64px] min-h-[56px] ${
                isActive
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label={item.label}
            >
              <Icon className={`w-6 h-6 ${isActive ? "stroke-[2.5]" : "stroke-[1.5]"}`} />
              <span className={`text-xs mt-1 ${isActive ? "font-semibold" : "font-medium"}`}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
