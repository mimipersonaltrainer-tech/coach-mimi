import { useState } from "react";
import { CASE_STUDIES, TESTIMONIAL_STATS } from "@/data/testimonials";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

/**
 * Testimonials & Success Stories Page
 * Design: Modern Athletic Minimalism
 * - Showcase detailed client case studies
 * - Before/after transformations
 */

export default function Testimonials() {
  const [, setLocation] = useLocation();
  const calendlyUrl = "https://calendly.com/mimi-personaltrainer/30min";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <a href="/" className="text-2xl font-bold text-accent">
            MOVEWITHMIMI
          </a>
          <div className="hidden md:flex gap-8 items-center">
            <a
              href="/"
              className="text-sm font-medium hover:text-accent transition-colors"
            >
              HOME
            </a>
            <a
              href="/blog"
              className="text-sm font-medium hover:text-accent transition-colors"
            >
              BLOG
            </a>
            <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium inline-block">GET STARTED</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 md:px-0 bg-background border-b border-border">
        <div className="container">
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-8 font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <div className="space-y-4">
            <div className="accent-bar"></div>
            <h1 className="text-white">Client Success Stories</h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Real transformations from real clients. See how personalized coaching
              has changed lives.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card/50 border-b border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-accent">
                {TESTIMONIAL_STATS.totalClients}
              </p>
              <p className="text-muted-foreground text-sm mt-2">Clients Trained</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-accent">
                {TESTIMONIAL_STATS.averageRating}★
              </p>
              <p className="text-muted-foreground text-sm mt-2">Average Rating</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-accent">
                {TESTIMONIAL_STATS.successRate}
              </p>
              <p className="text-muted-foreground text-sm mt-2">Success Rate</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-accent">
                {TESTIMONIAL_STATS.yearsExperience}
              </p>
              <p className="text-muted-foreground text-sm mt-2">
                Years Experience
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* Case Studies Grid */}
      <section className="py-20 bg-background">
        <div className="container">
          {CASE_STUDIES.length > 0 ? (
            <div className="space-y-12">
              {CASE_STUDIES.map((caseStudy) => (
                <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No success stories found.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card/50 border-t border-border">
        <div className="container text-center space-y-8">
          <h2 className="text-white">Ready to Write Your Success Story?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join hundreds of satisfied clients who have transformed their fitness,
            health, and confidence with personalized coaching.
          </p>
          <Button className="btn-premium text-lg">Start Your Journey Today</Button>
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

/**
 * Case Study Card Component
 * Displays detailed client transformation story
 */
function CaseStudyCard({ caseStudy }: { caseStudy: typeof CASE_STUDIES[0] }) {
  return (
    <Card className="bg-card border-border overflow-hidden hover:border-accent transition-all duration-300">
      <div className="p-8 md:p-12">
        {/* Client Image */}
        {caseStudy.image && (
          <div className="mb-8 rounded-lg overflow-hidden border border-border">
            <img
              src={caseStudy.image}
              alt={caseStudy.name}
              className="w-full h-96 object-cover"
            />
          </div>
        )}
        
        {/* Header */}
        <div className="flex items-start justify-between mb-8 pb-8 border-b border-border">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold text-2xl">
                {caseStudy.avatar}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{caseStudy.name}</h3>
                <p className="text-muted-foreground">
                  {caseStudy.age} years old • {caseStudy.category}
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-1">
            {[...Array(caseStudy.rating)].map((_, i) => (
              <Star
                key={i}
                className="w-5 h-5 fill-accent text-accent"
              />
            ))}
          </div>
        </div>

        {/* Goal & Duration */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <p className="text-xs font-bold text-accent uppercase tracking-wider mb-2">
              Goal
            </p>
            <p className="text-lg text-foreground font-semibold">
              {caseStudy.goal}
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-accent uppercase tracking-wider mb-2">
              Duration
            </p>
            <p className="text-lg text-foreground font-semibold">
              {caseStudy.duration}
            </p>
          </div>
        </div>

        {/* Before/After Metrics */}
        {caseStudy.beforeAfter && (
          <div className="grid md:grid-cols-3 gap-6 mb-8 p-6 bg-background rounded-lg border border-border">
            {Object.values(caseStudy.beforeAfter).map((metric, idx) => (
              <div key={idx} className="text-center">
                <p className="text-xs font-bold text-accent uppercase tracking-wider mb-3">
                  {metric.label}
                </p>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Before</p>
                    <p className="text-lg font-bold text-foreground/70">
                      {metric.before}
                    </p>
                  </div>
                  <div className="text-accent text-2xl">→</div>
                  <div>
                    <p className="text-xs text-muted-foreground">After</p>
                    <p className="text-lg font-bold text-accent">
                      {metric.after}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Results */}
        <div className="mb-8">
          <p className="text-xs font-bold text-accent uppercase tracking-wider mb-4">
            Key Results
          </p>
          <ul className="space-y-3">
            {caseStudy.results.map((result, idx) => (
              <li key={idx} className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0"></span>
                <span className="text-foreground/80">{result}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Testimonial */}
        <div className="p-6 bg-background rounded-lg border border-border">
          <p className="text-foreground/80 leading-relaxed italic">
            "{caseStudy.testimonial}"
          </p>
          <p className="text-accent font-bold mt-4">— {caseStudy.name}</p>
        </div>
      </div>
    </Card>
  );
}
