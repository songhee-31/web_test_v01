export type Gender = "male" | "female";
export type ActivityLevel = "sedentary" | "lightly_active" | "moderately_active" | "very_active";
export type Goal = "lose_weight" | "maintain" | "build_muscle";
export type DietPreference = "none" | "vegan" | "vegetarian" | "pescatarian" | "keto";
export type ExercisePreference = "home_workout" | "gym" | "yoga";

export interface UserProfile {
  name: string;
  gender: Gender;
  age: number;
  weight: number; // kg
  height: number; // cm
  activityLevel: ActivityLevel;
  goal: Goal;
  dietPreference: DietPreference;
  exercisePreference: ExercisePreference;
}

export interface UserStats {
  bmr: number;
  tdee: number;
  targetCalories: number;
  macros: {
    protein: number; // grams
    carbs: number; // grams
    fat: number; // grams
  };
}
