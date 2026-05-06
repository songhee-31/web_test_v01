import Image from "next/image"
import { ChevronRight } from "lucide-react"

interface MealCardProps {
  mealType: string
  title: string
  calories: number
  imageSrc: string
  time: string
}

export function MealCard({ mealType, title, calories, imageSrc, time }: MealCardProps) {
  return (
    <button className="w-full flex items-center gap-4 rounded-2xl bg-card p-4 shadow-sm hover:shadow-md transition-shadow active:scale-[0.98] text-left">
      <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-secondary">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-primary uppercase tracking-wide">{mealType}</p>
        <h3 className="text-base font-semibold text-foreground truncate mt-0.5">{title}</h3>
        <p className="text-sm text-muted-foreground">{time}</p>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <span className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold">
          {calories} kcal
        </span>
        <ChevronRight className="w-5 h-5 text-muted-foreground" />
      </div>
    </button>
  )
}
