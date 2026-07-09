import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, CheckCircle, Zap, Target, TrendingUp, Users } from "lucide-react";
import { useLocation } from "wouter";


/**
 * Fitness Training Service Page
 * Design: Modern Athletic Minimalism
 * - Comprehensive overview of fitness training programs
 * - Program types, benefits, and client success stories
 */

export default function FitnessTraining() {
  const [, setLocation] = useLocation();
  const calendlyUrl = "https://calendly.com/mimi-personaltrainer/30min";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <a href="/" className="text-2xl font-bold text-accent">MOVEWITHMIMI</a>
          <div className="hidden md:flex gap-8 items-center">
            <a href="/" className="text-sm font-medium hover:text-accent transition-colors">HOME</a>
            <a href="/blog" className="text-sm font-medium hover:text-accent transition-colors">BLOG</a>
            <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium inline-block">GET STARTED</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-0 bg-background">
        <div className="container">
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-8 font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="accent-bar"></div>
                <p className="text-sm font-bold tracking-widest text-muted">FITNESS TRAINING</p>
              </div>
              <h1 className="text-white leading-tight">
                Transform Your <span className="text-accent">Strength & Performance</span>
              </h1>
              <p className="text-lg text-muted-foreground italic">
                Personalized workout programs designed for your goals
              </p>
              <p className="text-base text-foreground/80 leading-relaxed">
                Whether you're looking to build muscle, increase endurance, or improve overall fitness, I create customized training programs that adapt to your fitness level, schedule, and goals.
              </p>
              <div className="flex gap-4 pt-4">
                <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium inline-block">Book a Session</a>
                <Button className="btn-outline-premium">Learn More →</Button>
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/fitness-training-7bzsWhFsZyyRmBNLzMkwww.webp"
                alt="Fitness training demonstration"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 rounded-lg border-2 border-accent/30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-20 bg-card/50 border-t border-border">
        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="accent-bar"></div>
            <h2 className="text-white">Why Choose Fitness Training With Me?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <Card className="bg-background border-border p-8">
              <Zap className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Personalized Programs</h3>
              <p className="text-foreground/70 leading-relaxed">
                Every program is tailored to your specific goals, fitness level, and schedule. No cookie-cutter workouts.
              </p>
            </Card>

            {/* Benefit 2 */}
            <Card className="bg-background border-border p-8">
              <Target className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Goal-Oriented Approach</h3>
              <p className="text-foreground/70 leading-relaxed">
                Clear objectives, measurable progress, and regular adjustments to keep you on track toward your goals.
              </p>
            </Card>

            {/* Benefit 3 */}
            <Card className="bg-background border-border p-8">
              <TrendingUp className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Progressive Overload</h3>
              <p className="text-foreground/70 leading-relaxed">
                Continuously challenge your body with progressive training to ensure consistent growth and improvement.
              </p>
            </Card>

            {/* Benefit 4 */}
            <Card className="bg-background border-border p-8">
              <Users className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Expert Guidance</h3>
              <p className="text-foreground/70 leading-relaxed">
                With 10+ years of experience, I provide expert form correction and technique optimization for safety.
              </p>
            </Card>

            {/* Benefit 5 */}
            <Card className="bg-background border-border p-8">
              <CheckCircle className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Accountability & Support</h3>
              <p className="text-foreground/70 leading-relaxed">
                Regular check-ins, progress tracking, and motivational support to keep you committed to your journey.
              </p>
            </Card>

            {/* Benefit 6 */}
            <Card className="bg-background border-border p-8">
              <Zap className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Flexible Scheduling</h3>
              <p className="text-foreground/70 leading-relaxed">
                In-person or virtual sessions available. Train at times that work best for your schedule.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Training Programs Section */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="accent-bar"></div>
            <h2 className="text-white">Training Program Options</h2>
            <p className="text-muted-foreground text-lg">
              Choose the program that best fits your goals and lifestyle
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Program 1 */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-all">
              <div className="mb-4">
                <span className="text-xs font-bold text-accent uppercase tracking-wider">STRENGTH BUILDING</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Muscle Building Program</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Focus on progressive strength training with compound movements and hypertrophy techniques to build lean muscle mass.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">4-5 sessions per week</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Customized nutrition guidance</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Monthly progress assessments</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Recovery & mobility work</span>
                </li>
              </ul>
              <Button className="btn-premium w-full">Get Started</Button>
            </Card>

            {/* Program 2 */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-all">
              <div className="mb-4">
                <span className="text-xs font-bold text-accent uppercase tracking-wider">WEIGHT LOSS</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Fat Loss & Conditioning</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                High-intensity workouts combined with metabolic conditioning to maximize calorie burn and improve body composition.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">3-4 sessions per week</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">HIIT & cardio training</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Nutrition & meal planning</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Weekly check-ins</span>
                </li>
              </ul>
              <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium w-full inline-block text-center">Get Started</a>
            </Card>

            {/* Program 3 */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-all">
              <div className="mb-4">
                <span className="text-xs font-bold text-accent uppercase tracking-wider">GENERAL FITNESS</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Overall Wellness Program</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Balanced training combining strength, cardio, and flexibility for overall health and fitness improvement.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">2-3 sessions per week</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Balanced workout structure</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Flexibility & mobility focus</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Lifestyle coaching</span>
                </li>
              </ul>
              <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium w-full inline-block text-center">Get Started</a>
            </Card>

            {/* Program 4 */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-all">
              <div className="mb-4">
                <span className="text-xs font-bold text-accent uppercase tracking-wider">CUSTOM</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Custom Training Plan</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Completely personalized program designed specifically for your unique goals, limitations, and preferences.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Flexible frequency</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Tailored to your needs</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">One-on-one consultation</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Ongoing adjustments</span>
                </li>
              </ul>
              <Button className="btn-premium w-full">Book Consultation</Button>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card/50 border-t border-border">
        <div className="container text-center space-y-8">
          <h2 className="text-white">Ready to Start Your Fitness Journey?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Let's create a personalized training program that fits your goals and lifestyle. Book a consultation today.
          </p>
           <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium text-lg inline-block">Book Your First Session</a>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-background border-t border-border py-16">
        <div className="container text-center text-muted-foreground text-sm">
          <p>Made with Manus</p>
        </div>
      </footer>


    </div>
  );
}
