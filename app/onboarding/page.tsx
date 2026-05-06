"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { UserProfile } from "@/lib/types";

const formSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요"),
  gender: z.enum(["male", "female"]),
  age: z.number().min(10, "10세 이상이어야 합니다").max(120),
  weight: z.number().min(30).max(300),
  height: z.number().min(100).max(250),
  activityLevel: z.enum(["sedentary", "lightly_active", "moderately_active", "very_active"]),
  goal: z.enum(["lose_weight", "maintain", "build_muscle"]),
  dietPreference: z.enum(["none", "vegan", "vegetarian", "pescatarian", "keto"]),
  exercisePreference: z.enum(["home_workout", "gym", "yoga"]),
});

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const { register, handleSubmit, formState: { errors }, watch } = useForm<UserProfile>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      gender: "male",
      activityLevel: "sedentary",
      goal: "maintain",
      dietPreference: "none",
      exercisePreference: "home_workout",
    },
  });

  const onSubmit = (data: UserProfile) => {
    localStorage.setItem("fitness_user_profile", JSON.stringify(data));
    router.push("/");
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, totalSteps));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className="min-h-screen bg-background flex flex-col mx-auto max-w-[480px]">
      <header className="px-5 py-6">
        <h1 className="text-2xl font-bold">프로필 설정</h1>
        <p className="text-sm text-muted-foreground mt-1">
          정확한 식단과 운동을 위해 정보를 알려주세요. ({step}/{totalSteps})
        </p>
      </header>

      <div className="px-5 flex-1 pb-24">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-lg font-semibold">기본 정보</h2>
              <div>
                <label className="block text-sm font-medium mb-1">이름</label>
                <input
                  {...register("name")}
                  className="w-full p-3 rounded-xl bg-card border border-border focus:ring-2 focus:ring-primary outline-none"
                  placeholder="홍길동"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">성별</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center gap-2 p-3 rounded-xl bg-card border border-border cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <input type="radio" value="male" {...register("gender")} className="accent-primary" />
                    <span>남성</span>
                  </label>
                  <label className="flex items-center gap-2 p-3 rounded-xl bg-card border border-border cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <input type="radio" value="female" {...register("gender")} className="accent-primary" />
                    <span>여성</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">나이</label>
                <input
                  type="number"
                  {...register("age", { valueAsNumber: true })}
                  className="w-full p-3 rounded-xl bg-card border border-border focus:ring-2 focus:ring-primary outline-none"
                  placeholder="25"
                />
                {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age.message}</p>}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-lg font-semibold">신체 정보</h2>
              <div>
                <label className="block text-sm font-medium mb-1">신장 (cm)</label>
                <input
                  type="number"
                  {...register("height", { valueAsNumber: true })}
                  className="w-full p-3 rounded-xl bg-card border border-border focus:ring-2 focus:ring-primary outline-none"
                  placeholder="170"
                />
                {errors.height && <p className="text-red-500 text-xs mt-1">{errors.height.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">현재 체중 (kg)</label>
                <input
                  type="number"
                  {...register("weight", { valueAsNumber: true })}
                  className="w-full p-3 rounded-xl bg-card border border-border focus:ring-2 focus:ring-primary outline-none"
                  placeholder="65"
                />
                {errors.weight && <p className="text-red-500 text-xs mt-1">{errors.weight.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">활동 수준</label>
                <select
                  {...register("activityLevel")}
                  className="w-full p-3 rounded-xl bg-card border border-border focus:ring-2 focus:ring-primary outline-none"
                >
                  <option value="sedentary">비활동적 (운동 안함, 사무직)</option>
                  <option value="lightly_active">가벼운 활동 (주 1~3회 가벼운 운동)</option>
                  <option value="moderately_active">보통 (주 3~5회 적당한 운동)</option>
                  <option value="very_active">매우 활동적 (주 6~7회 강도 높은 운동)</option>
                </select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-lg font-semibold">목표 설정</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input type="radio" value="lose_weight" {...register("goal")} className="accent-primary w-4 h-4" />
                  <div>
                    <p className="font-medium">체중 감량 (다이어트)</p>
                    <p className="text-xs text-muted-foreground mt-0.5">칼로리 부족 상태를 만들어 체지방을 줄입니다.</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input type="radio" value="maintain" {...register("goal")} className="accent-primary w-4 h-4" />
                  <div>
                    <p className="font-medium">체중 유지</p>
                    <p className="text-xs text-muted-foreground mt-0.5">현재 체중을 유지하며 건강을 관리합니다.</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                  <input type="radio" value="build_muscle" {...register("goal")} className="accent-primary w-4 h-4" />
                  <div>
                    <p className="font-medium">근육 증량 (벌크업)</p>
                    <p className="text-xs text-muted-foreground mt-0.5">칼로리 과잉 상태를 만들어 근육량을 늘립니다.</p>
                  </div>
                </label>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-lg font-semibold">선호도 설정</h2>
              
              <div>
                <label className="block text-sm font-medium mb-1">기피 음식 (식이 옵션)</label>
                <select
                  {...register("dietPreference")}
                  className="w-full p-3 rounded-xl bg-card border border-border focus:ring-2 focus:ring-primary outline-none"
                >
                  <option value="none">제한 없음</option>
                  <option value="vegan">비건 (완전 채식)</option>
                  <option value="vegetarian">베지테리언 (유제품/달걀 허용)</option>
                  <option value="pescatarian">페스카테리언 (해산물 허용)</option>
                  <option value="keto">키토제닉 (저탄고지)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">선호 운동</label>
                <div className="grid grid-cols-1 gap-3">
                  <label className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <input type="radio" value="home_workout" {...register("exercisePreference")} className="accent-primary" />
                    <span>홈트레이닝 (맨몸/소도구)</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <input type="radio" value="gym" {...register("exercisePreference")} className="accent-primary" />
                    <span>헬스장 (머신/프리웨이트)</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <input type="radio" value="yoga" {...register("exercisePreference")} className="accent-primary" />
                    <span>요가 / 필라테스</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          <div className="fixed bottom-0 left-0 right-0 p-5 bg-background/80 backdrop-blur-md border-t border-border mx-auto max-w-[480px] flex gap-3">
            {step > 1 && (
              <button
                type="button"
                onClick={prevStep}
                className="flex-1 py-3.5 rounded-xl font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
              >
                이전
              </button>
            )}
            {step < totalSteps ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex-[2] py-3.5 rounded-xl font-medium bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
              >
                다음
              </button>
            ) : (
              <button
                type="submit"
                className="flex-[2] py-3.5 rounded-xl font-medium bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 transition-colors"
              >
                시작하기
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
