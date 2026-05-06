"use client"

interface CaloriesRingProps {
  consumed: number
  goal: number
}

export function CaloriesRing({ consumed, goal }: CaloriesRingProps) {
  const remaining = Math.max(0, goal - consumed)
  const percentage = Math.min((consumed / goal) * 100, 100)
  const circumference = 2 * Math.PI * 70
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center">
        <svg className="w-44 h-44 -rotate-90" viewBox="0 0 160 160">
          {/* Background circle */}
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            className="text-secondary"
          />
          {/* Progress circle */}
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="text-primary transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-foreground">{remaining}</span>
          <span className="text-sm text-muted-foreground">kcal 남음</span>
        </div>
      </div>
    </div>
  )
}
