/**
 * Blog Articles Data
 * Coach Mimi - Fitness & Nutrition Blog
 * 
 * Add new articles by adding objects to the ARTICLES array.
 * Each article should have: id, title, category, date, excerpt, content, author, readTime
 */

export interface BlogArticle {
  id: string;
  title: string;
  category: "Fitness" | "Nutrition" | "Wellness";
  date: string;
  excerpt: string;
  content: string;
  author: string;
  readTime: number;
  image?: string;
}

export const ARTICLES: BlogArticle[] = [
  {
    id: "1",
    title: "5 Essential Strength Training Principles for Beginners",
    category: "Fitness",
    date: "2026-03-28",
    excerpt: "Learn the foundational principles that will transform your fitness journey and help you build sustainable strength.",
    content: `Starting a strength training program can be overwhelming, but understanding these five essential principles will set you up for success.

## 1. Progressive Overload
The most important principle in strength training is progressive overload. This means gradually increasing the demands on your muscles over time. Whether it's adding more weight, increasing reps, or reducing rest periods, your muscles need to be challenged progressively to grow and adapt.

## 2. Proper Form Over Heavy Weight
Many beginners make the mistake of lifting too heavy too soon. Proper form is crucial for preventing injuries and ensuring you're working the right muscles. Start with lighter weights and focus on controlled movements. You can always increase the weight once your form is perfect.

## 3. Consistency is Key
You won't see results from sporadic workouts. Aim for at least 3-4 strength training sessions per week. Consistency builds habits and allows your body to adapt and progress steadily.

## 4. Recovery Matters
Muscles don't grow during the workout—they grow during recovery. Make sure you're getting 7-9 hours of sleep per night and allowing at least one rest day between training the same muscle groups.

## 5. Nutrition Supports Your Training
You can't out-train a bad diet. Ensure you're eating enough protein (0.8-1g per pound of body weight), staying hydrated, and fueling your workouts with proper nutrition.

Remember, fitness is a journey, not a destination. Focus on these principles and you'll build a strong foundation for long-term success.`,
    author: "Coach Mimi",
    readTime: 5,
  },
  {
    id: "2",
    title: "The Complete Guide to Macronutrients: Protein, Carbs, and Fats",
    category: "Nutrition",
    date: "2026-03-25",
    excerpt: "Understanding macronutrients is essential for achieving your fitness goals. Here's everything you need to know.",
    content: `Macronutrients are the foundation of good nutrition. Let's break down protein, carbohydrates, and fats to help you make informed dietary choices.

## Protein: The Building Block
Protein is essential for muscle repair and growth. It's made up of amino acids that your body uses to build and maintain muscle tissue. Aim for 0.8-1g of protein per pound of body weight daily, especially if you're training regularly.

Good protein sources include:
- Chicken and turkey
- Fish and seafood
- Eggs
- Greek yogurt
- Legumes and beans
- Protein powder

## Carbohydrates: Your Energy Source
Carbs often get a bad reputation, but they're crucial for energy and athletic performance. They fuel your workouts and help with recovery. Focus on complex carbs like oats, brown rice, sweet potatoes, and whole grains.

## Fats: Don't Fear Them
Healthy fats are vital for hormone production, brain function, and nutrient absorption. Include sources like:
- Avocados
- Nuts and seeds
- Olive oil
- Fatty fish (salmon, mackerel)
- Coconut oil

## Finding Your Balance
The ideal macro ratio depends on your goals. For muscle building, aim for 30-35% protein, 40-50% carbs, and 20-30% fats. Adjust based on how you feel and your progress.

Remember, consistency with good nutrition habits will yield better results than perfection.`,
    author: "Coach Mimi",
    readTime: 6,
  },
  {
    id: "3",
    title: "Pickleball Fitness: Building Agility and Court Awareness",
    category: "Fitness",
    date: "2026-03-20",
    excerpt: "Discover how pickleball training can improve your overall fitness while having fun on the court.",
    content: `Pickleball is more than just a fun sport—it's an excellent full-body workout that builds agility, coordination, and cardiovascular fitness.

## Why Pickleball is Great Exercise
Pickleball combines cardio and strength training in an engaging way. The constant movement, quick direction changes, and explosive movements build:
- Cardiovascular endurance
- Lower body strength and stability
- Core stability
- Hand-eye coordination
- Mental agility

## Key Fitness Benefits
Playing pickleball regularly can help you burn 200-350 calories per hour, depending on intensity. It's also low-impact compared to tennis, making it accessible for people of various fitness levels.

## Training for Pickleball Performance
To excel at pickleball, focus on:
- Lateral movement drills for court coverage
- Explosive leg training for quick starts and stops
- Core work for stability and power generation
- Shoulder and rotator cuff strength for injury prevention

## Getting Started
If you're new to pickleball, start with beginner lessons to learn proper technique. As you progress, you'll naturally build fitness while improving your game.

The beauty of pickleball is that you're having so much fun competing that you don't realize how hard you're working!`,
    author: "Coach Mimi",
    readTime: 4,
  },
  {
    id: "4",
    title: "Pre-Workout Nutrition: Fueling Your Training Sessions",
    category: "Nutrition",
    date: "2026-03-15",
    excerpt: "Learn what to eat before your workouts to maximize performance and recovery.",
    content: `What you eat before your workout directly impacts your performance. Here's how to fuel properly.

## Timing Matters
Eat your pre-workout meal 2-3 hours before training, or a lighter snack 30-60 minutes before. This gives your body time to digest while providing energy for your session.

## The Ideal Pre-Workout Meal
Your pre-workout nutrition should include:
- **Carbohydrates**: Provide quick energy (oats, banana, rice)
- **Protein**: Supports muscle preservation (chicken, eggs, Greek yogurt)
- **Moderate fat and fiber**: To avoid digestive issues

## Pre-Workout Snack Ideas
For 30-60 minutes before training:
- Banana with almond butter
- Rice cakes with honey
- Greek yogurt with granola
- Apple with peanut butter
- Energy bar

## Hydration
Don't forget to hydrate! Drink 16-20 oz of water 2-3 hours before your workout, and another 8-10 oz about 15 minutes before.

## What to Avoid
- Heavy, greasy foods
- Excessive fiber
- Too much caffeine
- Unfamiliar foods (test during training, not competition)

## Post-Workout Recovery
Within 30-60 minutes after training, eat a meal with protein and carbs to support recovery. This is when your muscles are primed to absorb nutrients.

Proper pre-workout nutrition is a game-changer for your performance and results.`,
    author: "Coach Mimi",
    readTime: 5,
  },
  {
    id: "5",
    title: "Recovery Strategies: Rest Days Are Training Days Too",
    category: "Wellness",
    date: "2026-03-10",
    excerpt: "Discover why recovery is just as important as your workouts for achieving your fitness goals.",
    content: `Many people focus solely on their workouts and neglect recovery. This is a mistake. Recovery is when the magic happens.

## Why Recovery Matters
During recovery, your body:
- Repairs muscle tissue damaged during training
- Replenishes energy stores
- Reduces inflammation
- Adapts to training stress
- Prevents overtraining and burnout

## Sleep: Your Secret Weapon
Quality sleep is the most important recovery tool. Aim for 7-9 hours per night. During sleep, your body releases growth hormone and repairs muscle tissue. Poor sleep can sabotage all your hard work.

## Active Recovery
Rest days don't mean sitting on the couch. Active recovery includes:
- Light walking or yoga
- Swimming
- Foam rolling
- Stretching
- Mobility work

## Nutrition for Recovery
Eat enough protein and carbs after workouts. A good post-workout meal should include:
- 20-40g protein
- 40-80g carbohydrates
- Plenty of water

## Stress Management
Chronic stress elevates cortisol, which can hinder recovery. Practice:
- Meditation
- Deep breathing
- Time in nature
- Social connection
- Hobbies you enjoy

## Listen to Your Body
If you're constantly fatigued, irritable, or seeing decreased performance, you might need more recovery. It's not lazy—it's smart training.

Remember: You don't get stronger in the gym. You get stronger during recovery.`,
    author: "Coach Mimi",
    readTime: 5,
  },
];

export const CATEGORIES = ["All", "Fitness", "Nutrition", "Wellness"] as const;
