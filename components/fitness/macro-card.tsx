interface MacroCardProps {
  label: string
  current: number
  goal: number
  color: string
  unit?: string
}

export function MacroCard({ label, current, goal, color, unit = "g" }: MacroCardProps) {
  const percentage = Math.min((current / goal) * 100, 100)

  return (
    <div className="flex-1 rounded-2xl bg-card p-4 shadow-sm">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
      <p className="text-lg font-bold text-foreground mt-1">
        {current}<span className="text-muted-foreground font-normal text-sm">/{goal}{unit}</span>
      </p>
      <div className="mt-2 h-2 rounded-full bg-secondary overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}
