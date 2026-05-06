"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MealCard } from "@/components/fitness/meal-card";
import { BottomNav } from "@/components/fitness/bottom-nav";
import { UserProfile, UserStats } from "@/lib/types";
import { calculateFitnessStats } from "@/lib/fitness-calc";

export default function DietPage() {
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

  // Calculate meal distribution (rough estimate)
  const breakfastCals = Math.round(stats.targetCalories * 0.25);
  const lunchCals = Math.round(stats.targetCalories * 0.35);
  const dinnerCals = Math.round(stats.targetCalories * 0.3);
  const snackCals = stats.targetCalories - breakfastCals - lunchCals - dinnerCals;

  const meals = [
    {
      mealType: "아침",
      title: profile.dietPreference === "vegan" ? "과일 & 두유 스무디 볼" : "오트밀 & 베리 볼",
      calories: breakfastCals,
      imageSrc: "/images/breakfast.png", // The one we generated
      time: "오전 8:00",
      description: "에너지를 채우는 가벼운 시작",
    },
    {
      mealType: "점심",
      title: profile.dietPreference === "vegan" ? "구운 두부 & 퀴노아 샐러드" : "그릴드 치킨 샐러드",
      calories: lunchCals,
      imageSrc: "/images/lunch.jpg", // TBD
      time: "오후 12:30",
      description: "단백질이 풍부한 든든한 한 끼",
    },
    {
      mealType: "저녁",
      title: profile.dietPreference === "vegan" ? "버섯 구이 & 렌틸콩 수프" : "연어 & 야채 오븐 구이",
      calories: dinnerCals,
      imageSrc: "/images/dinner.jpg", // TBD
      time: "오후 7:00",
      description: "하루를 마무리하는 담백한 식사",
    },
    {
      mealType: "간식",
      title: profile.dietPreference === "vegan" ? "아몬드 한 줌" : "그릭 요거트",
      calories: snackCals,
      imageSrc: "/images/snack.jpg", // TBD
      time: "오후 3:30",
      description: "포만감을 유지하는 영양 간식",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[480px] min-h-screen bg-background pb-24">
        {/* Header */}
        <header className="px-5 pt-8 pb-6">
          <h1 className="text-2xl font-bold text-foreground">오늘의 맞춤 식단</h1>
          <p className="text-sm text-muted-foreground mt-2">
            목표 칼로리 {stats.targetCalories}kcal에 맞춘 추천 식단입니다.
            {profile.dietPreference !== 'none' && ` (${profile.dietPreference} 옵션 적용됨)`}
          </p>
        </header>

        {/* Diet List */}
        <section className="px-5 py-4 space-y-4">
          {meals.map((meal) => (
            <div key={meal.mealType} className="relative group">
              <MealCard {...meal} />
              <div className="mt-2 pl-2 text-sm text-muted-foreground">
                {meal.description}
              </div>
            </div>
          ))}
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
