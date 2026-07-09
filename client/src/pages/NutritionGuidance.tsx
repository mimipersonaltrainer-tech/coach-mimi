import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, CheckCircle, Zap, Target, TrendingUp, Users } from "lucide-react";
import { useLocation } from "wouter";


/**
 * Nutrition Guidance Service Page
 * Design: Modern Athletic Minimalism
 * - Comprehensive overview of nutrition coaching programs
 * - Meal planning, macros, and wellness guidance
 */

export default function NutritionGuidance() {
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
                <p className="text-sm font-bold tracking-widest text-muted">NUTRITION GUIDANCE</p>
              </div>
              <h1 className="text-white leading-tight">
                Fuel Your Body <span className="text-accent">The Right Way</span>
              </h1>
              <p className="text-lg text-muted-foreground italic">
                Customized nutrition plans for your goals
              </p>
              <p className="text-base text-foreground/80 leading-relaxed">
                Nutrition is the foundation of fitness success. I create personalized meal plans and provide ongoing guidance to help you achieve optimal health and performance.
              </p>
              <div className="flex gap-4 pt-4">
                <Button className="btn-premium">Book a Consultation</Button>
                <Button className="btn-outline-premium">Learn More →</Button>
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/nutrition-wellness-9JUXymBkY3fWPanfxLGaqb.webp"
                alt="Healthy nutrition and meal prep"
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
            <h2 className="text-white">Why Nutrition Coaching Matters</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <Card className="bg-background border-border p-8">
              <Zap className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Personalized Plans</h3>
              <p className="text-foreground/70 leading-relaxed">
                Customized meal plans based on your goals, preferences, and lifestyle.
              </p>
            </Card>

            {/* Benefit 2 */}
            <Card className="bg-background border-border p-8">
              <Target className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Goal Achievement</h3>
              <p className="text-foreground/70 leading-relaxed">
                Whether losing fat or building muscle, nutrition is key to reaching your goals.
              </p>
            </Card>

            {/* Benefit 3 */}
            <Card className="bg-background border-border p-8">
              <TrendingUp className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Sustainable Habits</h3>
              <p className="text-foreground/70 leading-relaxed">
                Build long-term healthy eating habits that last beyond your coaching.
              </p>
            </Card>

            {/* Benefit 4 */}
            <Card className="bg-background border-border p-8">
              <Users className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Education</h3>
              <p className="text-foreground/70 leading-relaxed">
                Learn about macros, micros, and nutrition science to make informed choices.
              </p>
            </Card>

            {/* Benefit 5 */}
            <Card className="bg-background border-border p-8">
              <CheckCircle className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Accountability</h3>
              <p className="text-foreground/70 leading-relaxed">
                Regular check-ins and adjustments to keep you on track and motivated.
              </p>
            </Card>

            {/* Benefit 6 */}
            <Card className="bg-background border-border p-8">
              <Zap className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Better Performance</h3>
              <p className="text-foreground/70 leading-relaxed">
                Proper nutrition fuels better workouts and faster recovery.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Nutrition Programs Section */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="accent-bar"></div>
            <h2 className="text-white">Nutrition Coaching Programs</h2>
            <p className="text-muted-foreground text-lg">
              Choose the program that fits your needs
            </p>
          </div>

          <div className="max-w-2xl">
            {/* Nutrition Assessment - Single Option */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-all">
              <h3 className="text-3xl font-bold text-white mb-4">Nutrition Assessment</h3>
              <p className="text-foreground/70 mb-8 leading-relaxed text-lg">
                Get a comprehensive nutrition evaluation and personalized recommendations tailored to your fitness goals and lifestyle.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="text-foreground/80 text-base">Initial consultation and assessment</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="text-foreground/80 text-base">Comprehensive dietary analysis</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="text-foreground/80 text-base">Personalized nutrition recommendations</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="text-foreground/80 text-base">Nutrition education and guidance</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="text-foreground/80 text-base">Action plan for sustainable results</span>
                </li>
              </ul>
              <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium w-full inline-block text-center">Book Your Assessment</a>
            </Card>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-20 bg-card/50 border-t border-border">
        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="accent-bar"></div>
            <h2 className="text-white">What's Included in Nutrition Coaching?</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-6">Assessment & Planning</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Comprehensive dietary assessment</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Goal-specific meal planning</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Macro calculation</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Food preference accommodation</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-6">Ongoing Support</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Regular progress check-ins</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Plan adjustments as needed</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Nutrition education resources</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Motivation and accountability</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container text-center space-y-8">
          <h2 className="text-white">Ready to Transform Your Nutrition?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Let's work together to create sustainable nutrition habits that support your fitness goals and overall health.
          </p>
          <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium text-lg inline-block">Book Your First Session</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border py-16">
        <div className="container text-center text-muted-foreground text-sm">
          <p>Made with Manus</p>
        </div>
      </footer>


    </div>
  );
}
