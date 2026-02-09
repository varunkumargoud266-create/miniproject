def calculate_bmi(weight, height):
    height_m = height / 100
    return round(weight / (height_m ** 2), 2)

def calculate_bmr(weight, height, age, gender):
    if gender.lower() == 'male':
        return round(10 * weight + 6.25 * height - 5 * age + 5, 2)
    else:
        return round(10 * weight + 6.25 * height - 5 * age - 161, 2)

def calculate_tdee(bmr, activity_level):
    factors = {
        'sedentary': 1.2,
        'light': 1.375,
        'moderate': 1.55,
        'active': 1.725,
        'very active': 1.9
    }
    return round(bmr * factors[activity_level], 2)

def calculate_fitness_plan(weight, height, age, gender, activity_level):
    bmi = calculate_bmi(weight, height)
    bmr = calculate_bmr(weight, height, age, gender)
    tdee = calculate_tdee(bmr, activity_level)
    target_cal = tdee - 500
    protein = round(weight * 1.8, 2)
    fat_loss = round((500 * 75) / 7700, 2)
    return {
        "BMI": bmi,
        "BMR": bmr,
        "TDEE": tdee,
        "TargetCalories": target_cal,
        "Protein_g": protein,
        "Projected_Fat_Loss_kg": fat_loss
    }