/**
 * Client Success Stories & Case Studies
 * Detailed testimonials with transformation data
 * 
 * Add new case studies by adding objects to the CASE_STUDIES array.
 */

export interface CaseStudy {
  id: string;
  name: string;
  age: number;
  goal: string;
  category: "Fitness" | "Pickleball" | "Nutrition" | "Overall";
  duration: string;
  results: string[];
  testimonial: string;
  avatar: string;
  rating: number;
  image?: string;
  beforeAfter?: {
    metric1: { label: string; before: string; after: string };
    metric2: { label: string; before: string; after: string };
    metric3: { label: string; before: string; after: string };
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    age: 34,
    goal: "Build strength and confidence",
    category: "Fitness",
    duration: "6 months",
    results: [
      "Lost 15 lbs of body fat",
      "Increased bench press by 40 lbs",
      "Built lean muscle mass",
      "Improved energy levels",
      "Gained confidence in the gym",
    ],
    testimonial:
      "Coach Mimi completely transformed my relationship with fitness. I went from being intimidated by the gym to actually loving my workouts. Her personalized approach and constant encouragement made all the difference. I'm stronger than I've ever been, and more importantly, I feel amazing!",
    avatar: "S",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/client-success-1-UkokqjaRNLEsYVstAnevb9.webp",
    rating: 5,
    beforeAfter: {
      metric1: { label: "Body Fat", before: "32%", after: "24%" },
      metric2: { label: "Bench Press", before: "95 lbs", after: "135 lbs" },
      metric3: { label: "Energy Level", before: "Low", after: "High" },
    },
  },
  {
    id: "2",
    name: "James Rodriguez",
    age: 52,
    goal: "Learn pickleball and improve game",
    category: "Pickleball",
    duration: "4 months",
    results: [
      "Progressed from beginner to intermediate",
      "Won local tournament",
      "Improved serve accuracy by 60%",
      "Developed competitive strategy",
      "Built confidence on the court",
    ],
    testimonial:
      "I started pickleball just for fun, but Coach Mimi's coaching took my game to a completely different level. She breaks down techniques so clearly and provides real-time feedback. I went from struggling to keep rallies going to actually winning tournaments. It's been an incredible journey!",
    avatar: "J",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/client-success-2-9V2TupXKRyJ485Mo2bCqcw.webp",
    rating: 5,
    beforeAfter: {
      metric1: { label: "Skill Level", before: "Beginner", after: "Intermediate" },
      metric2: { label: "Serve Accuracy", before: "40%", after: "100%" },
      metric3: { label: "Tournament Wins", before: "0", after: "2" },
    },
  },
  {
    id: "3",
    name: "Lisa Chen",
    age: 28,
    goal: "Weight loss and overall wellness",
    category: "Overall",
    duration: "5 months",
    results: [
      "Lost 22 lbs",
      "Reduced body fat from 35% to 26%",
      "Increased strength significantly",
      "Improved nutrition habits",
      "Gained sustainable healthy lifestyle",
    ],
    testimonial:
      "The combination of fitness training and nutrition guidance from Coach Mimi was exactly what I needed. She didn't just tell me what to do—she educated me on why it matters. Now I have the knowledge and habits to maintain my results long-term. This has been life-changing!",
    avatar: "L",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/client-success-3-mKaWHZaDwHMeKqP6KkjSuz.webp",
    rating: 5,
    beforeAfter: {
      metric1: { label: "Weight", before: "165 lbs", after: "143 lbs" },
      metric2: { label: "Body Fat", before: "35%", after: "26%" },
      metric3: { label: "Strength", before: "Low", after: "High" },
    },
  },
  {
    id: "4",
    name: "Marcus Thompson",
    age: 45,
    goal: "Regain fitness after injury",
    category: "Fitness",
    duration: "3 months",
    results: [
      "Safely returned to training",
      "Rebuilt strength gradually",
      "Prevented re-injury",
      "Exceeded pre-injury fitness levels",
      "Learned proper form and technique",
    ],
    testimonial:
      "After a shoulder injury, I was nervous about getting back into fitness. Coach Mimi was incredibly patient and knowledgeable about working around my limitations. She designed a program that safely rebuilt my strength while protecting my shoulder. I'm now stronger than before my injury!",
    avatar: "M",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/client-success-4-bPrvHguyzMv6yjqCsVaq87.webp",
    rating: 5,
    beforeAfter: {
      metric1: { label: "Shoulder Strength", before: "Limited", after: "Full" },
      metric2: { label: "Workout Capacity", before: "30 min", after: "60 min" },
      metric3: { label: "Pain Level", before: "High", after: "None" },
    },
  },
  {
    id: "5",
    name: "Elena Vasquez",
    age: 31,
    goal: "Improve athletic performance",
    category: "Fitness",
    duration: "4 months",
    results: [
      "Increased vertical jump by 6 inches",
      "Improved speed and agility",
      "Enhanced overall athletic performance",
      "Built explosive power",
      "Achieved personal fitness records",
    ],
    testimonial:
      "As an athlete, I needed coaching that understood performance metrics. Coach Mimi's training programs are scientifically designed and results-driven. My vertical jump increased significantly, my speed improved, and I'm performing better in my sport than ever before. Highly recommend!",
    avatar: "E",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/client-success-5-DVnBj5kTngJa25MATJYKgE.webp",
    rating: 5,
    beforeAfter: {
      metric1: { label: "Vertical Jump", before: "18 inches", after: "24 inches" },
      metric2: { label: "40-Yard Dash", before: "5.2s", after: "4.8s" },
      metric3: { label: "Strength Gains", before: "Baseline", after: "+30%" },
    },
  },
  {
    id: "6",
    name: "David Park",
    age: 55,
    goal: "Competitive pickleball player",
    category: "Pickleball",
    duration: "6 months",
    results: [
      "Reached advanced skill level",
      "Won multiple tournaments",
      "Developed championship mindset",
      "Mastered advanced techniques",
      "Built strong community connections",
    ],
    testimonial:
      "Coach Mimi's pickleball coaching is exceptional. She combines technical expertise with strategic thinking and mental coaching. I've gone from a casual player to a competitive tournament winner. Her passion for the sport is contagious, and her teaching methods are top-notch!",
    avatar: "D",
    rating: 5,
    beforeAfter: {
      metric1: { label: "Skill Level", before: "Intermediate", after: "Advanced" },
      metric2: { label: "Tournament Wins", before: "0", after: "4" },
      metric3: { label: "Rating", before: "3.5", after: "4.5+" },
    },
  },
];

export const TESTIMONIAL_STATS = {
  totalClients: "500+",
  averageRating: "4.9",
  successRate: "95%",
  yearsExperience: "10+",
};
