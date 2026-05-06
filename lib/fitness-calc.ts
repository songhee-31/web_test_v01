import { UserProfile, UserStats } from "./types";

export function calculateFitnessStats(profile: UserProfile): UserStats {
  const { gender, age, weight, height, activityLevel, goal } = profile;

  // 1. BMR (Mifflin-St Jeor Equation)
  let bmr = 10 * weight + 6.25 * height - 5 * age;
  if (gender === "male") {
    bmr += 5;
  } else {
    bmr -= 161;
  }

  // 2. TDEE
  const activityMultipliers: Record<string, number> = {
    sedentary: 1.2,
    lightly_active: 1.375,
    moderately_active: 1.55,
    very_active: 1.725,
  };
  const tdee = bmr * (activityMultipliers[activityLevel] || 1.2);

  // 3. Target Calories based on Goal
  let targetCalories = tdee;
  if (goal === "lose_weight") {
    targetCalories -= 500; // 500 kcal deficit
  } else if (goal === "build_muscle") {
    targetCalories += 300; // 300 kcal surplus
  }

  // 4. Macros Distribution
  let proteinRatio = 0;
  let carbsRatio = 0;
  let fatRatio = 0;

  switch (goal) {
    case "lose_weight":
      proteinRatio = 0.4;
      carbsRatio = 0.3;
      fatRatio = 0.3;
      break;
    case "maintain":
      proteinRatio = 0.3;
      carbsRatio = 0.4;
      fatRatio = 0.3;
      break;
    case "build_muscle":
      proteinRatio = 0.35;
      carbsRatio = 0.45;
      fatRatio = 0.2;
      break;
  }

  // 1g protein = 4 kcal, 1g carbs = 4 kcal, 1g fat = 9 kcal
  const macros = {
    protein: Math.round((targetCalories * proteinRatio) / 4),
    carbs: Math.round((targetCalories * carbsRatio) / 4),
    fat: Math.round((targetCalories * fatRatio) / 9),
  };

  return {
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    targetCalories: Math.round(targetCalories),
    macros,
  };
}
