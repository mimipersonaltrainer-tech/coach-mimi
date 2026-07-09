/**
 * Customer Reviews & Feedback
 * "Why Move With Mimi is Different?" Section
 * 
 * Add new reviews by adding objects to the REVIEWS array.
 * Each review should have: id, name, role, feedback, highlight
 */

export interface CustomerReview {
  id: string;
  name: string;
  role: string;
  feedback: string;
  highlight: string;
  avatar: string;
  rating: number;
}

export const REVIEWS: CustomerReview[] = [
  {
    id: "1",
    name: "Marcus Johnson",
    role: "Fitness Client",
    feedback: "Mimi doesn't just tell you what to do—she explains the 'why' behind every exercise. Her personalized approach transformed not just my body, but my entire relationship with fitness.",
    highlight: "Personalized & Educational",
    avatar: "M",
    rating: 5,
  },
  {
    id: "2",
    name: "Elena Rodriguez",
    role: "Pickleball Player",
    feedback: "I went from beginner to competitive player in just 6 months. Mimi's technical expertise and patience made all the difference. She genuinely cares about her students' progress.",
    highlight: "Expert Coaching",
    avatar: "E",
    rating: 5,
  },
  {
    id: "3",
    name: "David Chen",
    role: "Fitness & Nutrition Client",
    feedback: "What sets Mimi apart is her holistic approach. She doesn't just focus on workouts—she integrates nutrition, recovery, and mental health. Real results come from this comprehensive strategy.",
    highlight: "Holistic Approach",
    avatar: "D",
    rating: 5,
  },
  {
    id: "4",
    name: "Amanda Thompson",
    role: "Long-term Client",
    feedback: "After 2 years with Mimi, I've achieved goals I thought was impossible. But more importantly, I've learned sustainable habits that will last a lifetime. That's the real difference.",
    highlight: "Sustainable Results",
    avatar: "A",
    rating: 5,
  },
  {
    id: "5",
    name: "Robert Williams",
    role: "Fitness Client",
    feedback: "Mimi adapts to your schedule and needs. She's flexible, responsive, and always pushing you to be better without being overwhelming. That balance is rare.",
    highlight: "Flexible & Responsive",
    avatar: "R",
    rating: 5,
  },
  {
    id: "6",
    name: "Jessica Lee",
    role: "Pickleball & Fitness Client",
    feedback: "The community aspect is incredible. Mimi creates an environment where everyone feels supported and motivated. It's not just coaching—it's a lifestyle change.",
    highlight: "Community & Support",
    avatar: "J",
    rating: 5,
  },
];
