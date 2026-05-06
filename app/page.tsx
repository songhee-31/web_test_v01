"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CaloriesRing } from "@/components/fitness/calories-ring";
import { MacroCard } from "@/components/fitness/macro-card";
import { MealCard } from "@/components/fitness/meal-card";
import { WorkoutCard } from "@/components/fitness/workout-card";
import { BottomNav } from "@/components/fitness/bottom-nav";
import { Bell, Flame } from "lucide-react";
import { UserProfile, UserStats } from "@/lib/types";
import { calculateFitnessStats } from "@/lib/fitness-calc";

export default function FitnessApp() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<UserStats | null>(null);

  useEffect(() => {
    const data = localStorage.getItem("fitness_user_profile");
    if (!data) {
      router.replace("/onboarding");
      return;
    }

    try {
      const parsedData: UserProfile = JSON.parse(data);
      setProfile(parsedData);
      setStats(calculateFitnessStats(parsedData));
    } catch (e) {
      router.replace("/onboarding");
    }
  }, [router]);

  if (!profile || !stats) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  // Today's dummy progress (ex: 60% of goal consumed)
  const caloriesConsumed = Math.round(stats.targetCalories * 0.6);

  const macros = {
    protein: { current: Math.round(stats.macros.protein * 0.5), goal: stats.macros.protein, color: "#3B82F6", label: "단백질" },
    carbs: { current: Math.round(stats.macros.carbs * 0.65), goal: stats.macros.carbs, color: "#F59E0B", label: "탄수화물" },
    fat: { current: Math.round(stats.macros.fat * 0.4), goal: stats.macros.fat, color: "#EC4899", label: "지방" },
  };

  const meals = [
    {
      mealType: "아침",
      title: "오트밀 & 베리 볼",
      calories: 420,
      imageSrc: "/images/breakfast.jpg", // placeholder, will use actual generated image later
      time: "오전 8:00",
    },
    {
      mealType: "점심",
      title: "그릴드 치킨 샐러드",
      calories: 520,
      imageSrc: "/images/lunch.jpg",
      time: "오후 12:30",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[480px] min-h-screen bg-background pb-24">
        {/* Header */}
        <header className="flex items-center justify-between px-5 pt-6 pb-4">
          <div>
            <p className="text-sm text-muted-foreground">좋은 아침이에요,</p>
            <h1 className="text-2xl font-bold text-foreground">{profile.name}님</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10">
              <Flame className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">12</span>
            </div>
            <button 
              className="relative w-10 h-10 rounded-full bg-card shadow-sm flex items-center justify-center hover:bg-secondary transition-colors"
              aria-label="알림"
            >
              <Bell className="w-5 h-5 text-foreground" />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
            </button>
          </div>
        </header>

        {/* Dashboard */}
        <section className="px-5 py-4">
          <div className="rounded-2xl bg-card p-6 shadow-sm border border-border">
            <h2 className="text-lg font-semibold text-foreground mb-4">오늘의 진행 상황</h2>
            <CaloriesRing consumed={caloriesConsumed} goal={stats.targetCalories} />
            
            <div className="flex gap-3 mt-6">
              <MacroCard label={macros.protein.label} {...macros.protein} />
              <MacroCard label={macros.carbs.label} {...macros.carbs} />
              <MacroCard label={macros.fat.label} {...macros.fat} />
            </div>
          </div>
        </section>

        {/* Today's Diet Summary */}
        <section className="px-5 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">오늘의 식단</h2>
            <button onClick={() => router.push('/diet')} className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
              전체 보기
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {meals.map((meal) => (
              <MealCard key={meal.mealType} {...meal} />
            ))}
          </div>
        </section>

        {/* Today's Workout Summary */}
        <section className="px-5 py-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">오늘의 운동</h2>
            <button onClick={() => router.push('/workout')} className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
              둘러보기
            </button>
          </div>
          <div onClick={() => router.push('/workout')} className="cursor-pointer">
            <WorkoutCard
              title={profile.exercisePreference === 'yoga' ? "전신 릴렉스 요가" : profile.exercisePreference === 'home_workout' ? "맨몸 전신 서킷" : "상체 웨이트 트레이닝"}
              duration="45분"
              imageSrc="/images/workout-hiit.jpg"
              level="중급"
            />
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
