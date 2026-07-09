import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, CheckCircle, Zap, Target, TrendingUp, Users } from "lucide-react";
import { useLocation } from "wouter";


/**
 * Pickleball Coaching Service Page
 * Design: Modern Athletic Minimalism
 * - Comprehensive overview of pickleball coaching programs
 * - Skill levels, techniques, and competitive training
 */

export default function PickleballCoaching() {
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
                <p className="text-sm font-bold tracking-widest text-muted">PICKLEBALL COACHING</p>
              </div>
              <h1 className="text-white leading-tight">
                Master the <span className="text-accent">Game of Pickleball</span>
              </h1>
              <p className="text-lg text-muted-foreground italic">
                From beginner to competitive player
              </p>
              <p className="text-base text-foreground/80 leading-relaxed">
                As a professional pickleball player with years of competitive experience, I teach the fundamentals, advanced techniques, and strategic play to help you excel on the court.
              </p>
              <div className="flex gap-4 pt-4">
                <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium inline-block">Book a Session</a>
                <Button className="btn-outline-premium">Learn More →</Button>
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/hero-pickleball-TxCsrgPjeTea2QeEQNgTLf.webp"
                alt="Pickleball coaching action"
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
            <h2 className="text-white">Why Train With a Professional Coach?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <Card className="bg-background border-border p-8">
              <Zap className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Proper Technique</h3>
              <p className="text-foreground/70 leading-relaxed">
                Learn correct form and footwork from day one to prevent bad habits and injuries.
              </p>
            </Card>

            {/* Benefit 2 */}
            <Card className="bg-background border-border p-8">
              <Target className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Strategic Play</h3>
              <p className="text-foreground/70 leading-relaxed">
                Understand court positioning, shot selection, and game strategy to outplay your opponents.
              </p>
            </Card>

            {/* Benefit 3 */}
            <Card className="bg-background border-border p-8">
              <TrendingUp className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Rapid Improvement</h3>
              <p className="text-foreground/70 leading-relaxed">
                Accelerate your learning curve with personalized feedback and targeted drills.
              </p>
            </Card>

            {/* Benefit 4 */}
            <Card className="bg-background border-border p-8">
              <Users className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Competitive Edge</h3>
              <p className="text-foreground/70 leading-relaxed">
                Develop the skills and confidence needed to compete at higher levels.
              </p>
            </Card>

            {/* Benefit 5 */}
            <Card className="bg-background border-border p-8">
              <CheckCircle className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Injury Prevention</h3>
              <p className="text-foreground/70 leading-relaxed">
                Learn proper conditioning and injury prevention strategies for long-term play.
              </p>
            </Card>

            {/* Benefit 6 */}
            <Card className="bg-background border-border p-8">
              <Zap className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">Community</h3>
              <p className="text-foreground/70 leading-relaxed">
                Join a supportive community of players and participate in group clinics and tournaments.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Coaching Programs Section */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="accent-bar"></div>
            <h2 className="text-white">Pickleball Coaching Programs</h2>
            <p className="text-muted-foreground text-lg">
              Programs designed for all skill levels
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Program 1 */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-all">
              <div className="mb-4">
                <span className="text-xs font-bold text-accent uppercase tracking-wider">BEGINNER</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Fundamentals Program</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Perfect for those new to pickleball. Learn the basics, rules, and foundational techniques.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Grip and stance</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Basic strokes (forehand, backhand, serve)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Court positioning</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Game rules and etiquette</span>
                </li>
              </ul>
              <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium w-full inline-block text-center">Get Started</a>
            </Card>

            {/* Program 2 */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-all">
              <div className="mb-4">
                <span className="text-xs font-bold text-accent uppercase tracking-wider">INTERMEDIATE</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Skill Development</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                For players with basic knowledge. Refine techniques and develop intermediate strategies.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Advanced stroke techniques</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Dinking and net play</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Shot selection strategy</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Footwork and court movement</span>
                </li>
              </ul>
              <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium w-full inline-block text-center">Get Started</a>
            </Card>

            {/* Program 3 */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-all">
              <div className="mb-4">
                <span className="text-xs font-bold text-accent uppercase tracking-wider">ADVANCED</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Competitive Training</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                For serious players. Master advanced techniques and competitive strategies.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Advanced shot techniques</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Tournament preparation</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Opponent analysis</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Mental game coaching</span>
                </li>
              </ul>
              <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium w-full inline-block text-center">Get Started</a>
            </Card>

            {/* Program 4 */}
            <Card className="bg-card border-border p-8 hover:border-accent transition-all">
              <div className="mb-4">
                <span className="text-xs font-bold text-accent uppercase tracking-wider">GROUP</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Group Clinics</h3>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                Learn with others in a fun, supportive environment. Great for building community.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Group skill development</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Friendly competition</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Social networking</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground/80">Lower cost option</span>
                </li>
              </ul>
              <Button className="btn-premium w-full">Join a Clinic</Button>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card/50 border-t border-border">
        <div className="container text-center space-y-8">
          <h2 className="text-white">Ready to Improve Your Game?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Whether you're just starting out or looking to compete at a higher level, I'm here to help you reach your pickleball goals.
          </p>           <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium text-lg inline-block">Book Your First Session</a>        </div>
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
