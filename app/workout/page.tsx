"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BottomNav } from "@/components/fitness/bottom-nav";
import { UserProfile } from "@/lib/types";
import { PlayCircle, Clock, Flame, CheckCircle2 } from "lucide-react";

export default function WorkoutPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const data = localStorage.getItem("fitness_user_profile");
    if (!data) {
      router.replace("/onboarding");
      return;
    }
    setProfile(JSON.parse(data));
  }, [router]);

  if (!profile) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  // Curation logic based on preferences
  let workoutTitle = "";
  let exercises = [];

  if (profile.exercisePreference === "yoga") {
    workoutTitle = "전신 릴렉스 요가";
    exercises = [
      { name: "다운독 자세", sets: "3세트", reps: "30초 유지", rest: "15초 휴식" },
      { name: "코브라 자세", sets: "3세트", reps: "20초 유지", rest: "15초 휴식" },
      { name: "전사 자세", sets: "3세트", reps: "좌우 30초 유지", rest: "30초 휴식" },
    ];
  } else if (profile.exercisePreference === "home_workout") {
    workoutTitle = "전신 맨몸 서킷 트레이닝";
    exercises = [
      { name: "점핑 잭 (워밍업)", sets: "3세트", reps: "30회", rest: "30초 휴식" },
      { name: "맨몸 스쿼트", sets: "4세트", reps: "15회", rest: "45초 휴식" },
      { name: "푸시업 (무릎 대고 가능)", sets: "3세트", reps: "10-12회", rest: "60초 휴식" },
      { name: "플랭크", sets: "3세트", reps: "40초 유지", rest: "30초 휴식" },
    ];
  } else {
    workoutTitle = "상체 근력 머신 루틴";
    exercises = [
      { name: "랫 풀다운", sets: "4세트", reps: "10-12회", rest: "60초 휴식" },
      { name: "체스트 프레스", sets: "4세트", reps: "10-12회", rest: "60초 휴식" },
      { name: "시티드 로우", sets: "3세트", reps: "12회", rest: "60초 휴식" },
      { name: "덤벨 숄더 프레스", sets: "3세트", reps: "12회", rest: "60초 휴식" },
    ];
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[480px] min-h-screen bg-background pb-24">
        {/* Header Image Area */}
        <div className="relative h-[240px] w-full overflow-hidden">
          <img 
            src="/images/workout.png" 
            alt="Workout Cover" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
          
          <div className="absolute bottom-4 left-5 right-5">
            <div className="flex gap-2 mb-2">
              <span className="px-2 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-md">오늘의 루틴</span>
              <span className="px-2 py-1 text-xs font-semibold bg-secondary text-secondary-foreground rounded-md">중급자용</span>
            </div>
            <h1 className="text-2xl font-bold text-foreground">{workoutTitle}</h1>
            
            <div className="flex items-center gap-4 mt-3 text-sm font-medium text-foreground">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-primary" />
                <span>45분</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-primary" />
                <span>약 320kcal 소모</span>
              </div>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <div className="px-5 mt-6">
          <button className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all active:scale-[0.98]">
            <PlayCircle className="w-6 h-6" />
            운동 시작하기
          </button>
        </div>

        {/* Exercise List */}
        <section className="px-5 mt-8">
          <h2 className="text-lg font-bold text-foreground mb-4">운동 가이드</h2>
          <div className="space-y-4">
            {exercises.map((ex, idx) => (
              <div key={idx} className="flex bg-card border border-border p-4 rounded-xl gap-4 items-center">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center font-bold">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-base">{ex.name}</h3>
                  <div className="flex gap-3 text-xs text-muted-foreground mt-1 font-medium">
                    <span>{ex.sets}</span>
                    <span className="w-1 h-1 rounded-full bg-border my-auto"></span>
                    <span>{ex.reps}</span>
                    <span className="w-1 h-1 rounded-full bg-border my-auto"></span>
                    <span className="text-primary/80">{ex.rest}</span>
                  </div>
                </div>
                <button className="flex-shrink-0 text-muted-foreground hover:text-primary transition-colors">
                  <CheckCircle2 className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
