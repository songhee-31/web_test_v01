import Image from "next/image"
import { Clock, Play } from "lucide-react"

interface WorkoutCardProps {
  title: string
  duration: string
  imageSrc: string
  level?: string
}

export function WorkoutCard({ title, duration, imageSrc, level = "Intermediate" }: WorkoutCardProps) {
  return (
    <div className="relative w-full h-48 rounded-2xl overflow-hidden shadow-lg">
      <Image
        src={imageSrc}
        alt={title}
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="absolute inset-0 p-5 flex flex-col justify-between">
        <div className="flex justify-end">
          <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
            {level}
          </span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <div className="flex items-center gap-1.5 mt-1 text-white/80">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{duration}</span>
            </div>
          </div>
          <button className="flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-semibold shadow-lg hover:bg-primary/90 active:scale-95 transition-all">
            <Play className="w-4 h-4 fill-current" />
            시작
          </button>
        </div>
      </div>
    </div>
  )
}
