import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dumbbell, Target, Apple, Star, Instagram, Mail, Phone, Quote, X } from "lucide-react";
import { REVIEWS } from "@/data/reviews";
import { GALLERY_IMAGES, GALLERY_CATEGORIES } from "@/data/gallery";
import { TransformationCarousel } from "@/components/TransformationCarousel";
import { CountUpStat } from "@/components/CountUpStat";
import { useState } from "react";


/**
 * Coach Mimi Landing Page
 * Design: Modern Athletic Minimalism
 * - Deep charcoal background (#1a1a1a) with electric lime accents (#d4ff00)
 * - Asymmetric layouts with generous whitespace
 * - Bold Poppins typography for headlines, Playfair Display for quotes
 * - Diagonal dividers and geometric accent bars
 */

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStory, setSelectedStory] = useState<any>(null);
  const calendlyUrl = "https://calendly.com/mimi-personaltrainer/30min";

  const filteredImages =
    selectedCategory === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === selectedCategory);

  // Client success stories data
  const successStories = [
    {
      id: 1,
      name: "Sarah M.",
      role: "Fitness Client",
      rating: 5,
      shortStory: "Coach Mimi transformed my fitness journey. I've never felt stronger!",
      fullStory: "Training with Mimi changed my life so much by increasing my self esteem, improving overall health, and loosing a total of 65 pounds! Mimi helped change both my mindset and lifestyle by showing me which exercises to do and how to eat healthy so that I have been able to keep the weight off for over 2 years now! I struggled a lot when I started training in November of 2018, but Mimi motivated me and encouraged me to not give up and to keep going! Her patience and dedication helped me to reach my goal!!!",
      transformation: "Lost 65 lbs (215 lbs → 155 lbs)",
      timeline: "Started November 2018",
      beforeImage: "https://via.placeholder.com/300x400?text=Before",
      afterImage: "https://via.placeholder.com/300x400?text=After",
      avatar: "https://via.placeholder.com/100x100?text=Sarah",
      carouselImages: [
        "https://via.placeholder.com/600x400?text=Before",
        "https://via.placeholder.com/600x400?text=Progress+Month+3",
        "https://via.placeholder.com/600x400?text=Progress+Month+6",
        "https://via.placeholder.com/600x400?text=Final+Result"
      ]
    },
    {
      id: 2,
      name: "James T.",
      role: "Pickleball Player",
      rating: 5,
      shortStory: "Her pickleball coaching took my game to the next level. Highly recommend!",
      fullStory: "James went from beginner to competitive player in just 6 months. Mimi's technical expertise and patience made all the difference. She genuinely cares about her students' progress and takes time to perfect every aspect of the game.",
      transformation: "Beginner to Competitive Player",
      timeline: "6 months progression",
      beforeImage: "https://via.placeholder.com/300x400?text=Before",
      afterImage: "https://via.placeholder.com/300x400?text=After",
      avatar: "https://via.placeholder.com/100x100?text=James",
      carouselImages: [
        "https://via.placeholder.com/600x400?text=Beginner+Lessons",
        "https://via.placeholder.com/600x400?text=Month+2+Progress",
        "https://via.placeholder.com/600x400?text=Month+4+Improvement",
        "https://via.placeholder.com/600x400?text=Competitive+Ready"
      ]
    },
    {
      id: 3,
      name: "Lisa K.",
      role: "Long-term Client",
      rating: 5,
      shortStory: "Professional, dedicated, and results-driven. Best investment ever.",
      fullStory: "Lisa has been training with Mimi for over 3 years and continues to see amazing results. Her commitment to fitness combined with Mimi's expert guidance has created a sustainable lifestyle change that keeps delivering results.",
      transformation: "Sustained 40 lbs weight loss",
      timeline: "3+ years of consistent training",
      beforeImage: "https://via.placeholder.com/300x400?text=Before",
      afterImage: "https://via.placeholder.com/300x400?text=After",
      avatar: "https://via.placeholder.com/100x100?text=Lisa",
      carouselImages: [
        "https://via.placeholder.com/600x400?text=Year+1+Start",
        "https://via.placeholder.com/600x400?text=Year+1+Results",
        "https://via.placeholder.com/600x400?text=Year+2+Progress",
        "https://via.placeholder.com/600x400?text=Year+3+Maintained"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 border-b border-border">
        <div className="container flex items-center justify-between py-4">
            <a href="/" className="text-2xl font-bold text-accent">MOVEWITHMIMI</a>
          <div className="hidden md:flex gap-8 items-center">
            <a href="/about-me" className="text-sm font-medium hover:text-accent transition-colors">ABOUT ME</a>
            <a href="#services" className="text-sm font-medium hover:text-accent transition-colors">SERVICES</a>
            <a href="#gallery" className="text-sm font-medium hover:text-accent transition-colors">GALLERY</a>
            <a href="/testimonials" className="text-sm font-medium hover:text-accent transition-colors">TESTIMONIALS</a>
            <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium inline-block">GET STARTED</a>
          </div>
          <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="md:hidden btn-premium text-xs inline-block">GET STARTED</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-black overflow-hidden min-h-[600px] flex items-center">
        {/* Full-width background with images */}
        <div className="absolute inset-0 flex items-center">
          {/* Left Image */}
          <div className="absolute left-0 top-0 bottom-0 w-1/3 overflow-hidden">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/C8589.00_09_41_24.Still026_VSCO_08053902.webp"
              alt="Professional fitness coach demonstrating strength training"
              className="w-full h-full object-cover animate-pan-left"
            />
            {/* Fade overlay on right side of left image */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-background"></div>
          </div>

          {/* Right Image */}
          <div className="absolute right-0 top-0 bottom-0 w-1/3 overflow-hidden">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/IMG_7094_VSCO_7295f649.JPG"
              alt="Coach Mimi playing pickleball"
              className="w-full h-full object-cover animate-pan-right"
            />
            {/* Fade overlay on left side of right image */}
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-background"></div>
          </div>
        </div>

        {/* Centered Content */}
        <div className="container relative z-10 flex justify-center">
          <div className="space-y-8 text-center max-w-2xl">
            <div className="space-y-4 flex flex-col items-center">
              <div className="accent-bar mx-auto"></div>
              <p className="text-sm font-bold tracking-widest text-muted">COACH MIMI NGUYEN</p>
            </div>
            <h1 className="text-white leading-tight">
              Transform Your<br />
              <span className="text-accent">Fitness Journey</span>
            </h1>
            <p className="text-lg text-muted-foreground italic">
              Expert fitness coaching & pickleball training
            </p>
            <p className="text-base text-foreground/80 leading-relaxed">
              Achieve your goals with <strong>personalized training programs</strong> designed for lasting results.
            </p>
            <div className="flex gap-4 pt-4 justify-center">
              <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium inline-block">Book a Session</a>
              <a href="#about" className="btn-outline-premium inline-block">Learn More →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card/30 border-y border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <CountUpStat end={300} label="Clients Trained" suffix="+" />
            <CountUpStat end={10} label="Years Experience" suffix="+" />
            <div>
              <p className="text-3xl font-bold text-accent mb-2">95%</p>
              <p className="text-sm text-muted-foreground">Success Rate of Lifestyle Shifting</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-accent mb-2">4.9★</p>
              <p className="text-sm text-muted-foreground">Client Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Coach Section */}
      <section id="about" className="py-20 bg-black border-t border-border">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/coach-mimi-about-TxCsrgPjeTea2QeEQNgTLf.webp"
                alt="Coach Mimi"
                className="rounded-lg w-full"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-white text-4xl font-bold">Your Dedicated Coach</h2>
              <p className="text-foreground/80">
                With over 10 years of experience in fitness training and competitive pickleball, I'm passionate about helping clients achieve their goals through personalized coaching and proven methodologies.
              </p>
              <p className="text-foreground/80">
                My approach combines strength training, nutrition guidance, and sport-specific coaching to deliver comprehensive results.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-accent">✓</span>
                  <span>Certified Personal Trainer</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-accent">✓</span>
                  <span>Professional Pickleball Player</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-accent">✓</span>
                  <span>Nutrition Specialist</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-[#1a1a1a] border-t border-border">
        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="accent-bar"></div>
            <h2 className="text-white">Services</h2>
            <p className="text-muted-foreground text-lg">
              Comprehensive coaching programs designed to help you reach your peak performance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1: Fitness Training */}
            <a href="/fitness-training">
              <div className="flex flex-col rounded-lg overflow-hidden group cursor-pointer animate-fade-in" style={{animationDelay: '0s'}}>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/fitness-training_59ddd25e.webp"
                    alt="Fitness Training"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="bg-black p-6 text-white flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Fitness Training</h3>
                    <p className="text-sm text-gray-300 mb-3">Personalized workout plans tailored to your goals and fitness level.</p>
                  </div>
                  <p className="text-accent text-xs font-bold uppercase tracking-wider">STRENGTH</p>
                </div>
              </div>
            </a>

            {/* Service 2: Pickleball Coaching */}
            <a href="/pickleball-coaching">
              <div className="flex flex-col rounded-lg overflow-hidden group cursor-pointer animate-fade-in" style={{animationDelay: '0.1s'}}>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/hero-pickleball-TxCsrgPjeTea2QeEQNgTLf.webp"
                    alt="Pickleball Coaching"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="bg-black p-6 text-white flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Pickleball Coaching</h3>
                    <p className="text-sm text-gray-300 mb-3">Master the fundamentals and advanced techniques of modern pickleball.</p>
                  </div>
                  <p className="text-accent text-xs font-bold uppercase tracking-wider">SPORT</p>
                </div>
              </div>
            </a>

            {/* Service 3: Nutrition Guidance */}
            <a href="/nutrition-guidance">
              <div className="flex flex-col rounded-lg overflow-hidden group cursor-pointer animate-fade-in" style={{animationDelay: '0.2s'}}>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src="https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/nutrition-guidance-hFHLQKjJVKJLQKJLQKJLQK.webp"
                    alt="Nutrition Guidance"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="bg-black p-6 text-white flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Nutrition Guidance</h3>
                    <p className="text-sm text-gray-300 mb-3">Customized nutrition plans to complement your training regimen.</p>
                  </div>
                  <p className="text-accent text-xs font-bold uppercase tracking-wider">WELLNESS</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>



      {/* Client Success Stories Section */}
      <section id="testimonials" className="py-20 bg-black border-t border-border">
        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="accent-bar"></div>
            <h2 className="text-white">Client Success Stories</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((story) => (
              <Card key={story.id} className="bg-background border-border p-8 hover:border-accent transition-all duration-300">
                <div className="flex gap-1 mb-4">
                  {[...Array(story.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <blockquote className="text-foreground/80 mb-6">
                  "{story.shortStory}"
                </blockquote>
                <div className="flex items-center gap-3 pt-4 border-t border-border mb-6">
                  <img
                    src={story.avatar}
                    alt={story.name}
                    className="w-10 h-10 rounded-full object-cover bg-accent"
                  />
                  <div>
                    <p className="font-bold text-foreground">{story.name}</p>
                    <p className="text-xs text-muted-foreground">{story.role}</p>
                  </div>
                </div>
                <Button 
                  onClick={() => setSelectedStory(story)}
                  className="w-full btn-secondary text-sm"
                >
                  See More
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section - Fun in Vision */}
      <section id="gallery" className="py-20 bg-[#1a1a1a] border-t border-border">
        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="accent-bar"></div>
            <h2 className="text-white">Fun in Vision</h2>
            <p className="text-muted-foreground text-lg">Moments from our coaching journey</p>
          </div>

          {/* Featured Gallery - 4 Photos in Card Layout */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {filteredImages.slice(0, 4).map((image) => (
              <div key={image.id} className="group cursor-pointer rounded-lg overflow-hidden border border-border hover:border-accent transition-all duration-300 shadow-lg hover:shadow-xl">
                <div className="relative h-64 overflow-hidden bg-background">
                  <img
                    src={image.image}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="bg-background p-6 text-center border-t border-border">
                  <p className="text-sm font-semibold text-foreground">{image.title}</p>
                </div>
              </div>
            ))}
          </div>

          {/* See More Button */}
          <div className="flex justify-center">
            <a href="/gallery" className="btn-premium inline-block">
              See More Photos
            </a>
          </div>
        </div>
      </section>
      {/* Stats Section */}
      <section className="py-20 bg-[#1a1a1a] border-t border-border">        <div className="container">
          <div className="space-y-4 mb-16">
            <div className="accent-bar"></div>
            <h2 className="text-white">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-lg">Find answers to common questions about my coaching services</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            <details className="group border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-foreground">
                What is included in a coaching session?
                <span className="transition group-open:rotate-180">+</span>
              </summary>
              <p className="mt-4 text-foreground/80">
                Each session includes personalized training tailored to your goals, form correction, nutrition guidance, and progress tracking. Whether it's fitness training or pickleball coaching, I focus on delivering comprehensive results.
              </p>
            </details>

            <details className="group border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-foreground">
                How long are the coaching sessions?
                <span className="transition group-open:rotate-180">+</span>
              </summary>
              <p className="mt-4 text-foreground/80">
                Standard sessions are 60 minutes, but I offer flexible options including 30-minute quick sessions and 90-minute intensive training programs. We can customize the duration based on your needs and schedule.
              </p>
            </details>

            <details className="group border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-foreground">
                What is your cancellation policy?
                <span className="transition group-open:rotate-180">+</span>
              </summary>
              <p className="mt-4 text-foreground/80">
                I require 24 hours notice for cancellations. If you need to reschedule, just let me know and we'll find a time that works for you. Life happens, and I'm flexible with scheduling.
              </p>
            </details>

            <details className="group border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-foreground">
                Do you offer group coaching or only one-on-one?
                <span className="transition group-open:rotate-180">+</span>
              </summary>
              <p className="mt-4 text-foreground/80">
                I primarily offer personalized one-on-one coaching to ensure maximum attention to your technique and goals. However, I'm open to discussing group pickleball clinics for interested clients.
              </p>
            </details>

            <details className="group border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-foreground">
                What's your experience with beginners?
                <span className="transition group-open:rotate-180">+</span>
              </summary>
              <p className="mt-4 text-foreground/80">
                Absolutely! I work with clients at all levels, from complete beginners to advanced athletes. My approach is patient, encouraging, and focused on building proper fundamentals from day one.
              </p>
            </details>

            <details className="group border border-border rounded-lg p-6 hover:border-accent transition-colors">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-foreground">
                Can you help with nutrition planning?
                <span className="transition group-open:rotate-180">+</span>
              </summary>
              <p className="mt-4 text-foreground/80">
                Yes! As a Nutrition Specialist, I provide customized nutrition guidance to complement your training. I can help with meal planning, hydration strategies, and performance nutrition.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black border-t border-border">
        <div className="container text-center space-y-8">
          <h2 className="text-white text-4xl font-bold">Ready to Transform Your Fitness?</h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Start your personalized coaching journey today and achieve the results you deserve.
          </p>
          <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium inline-block">
            BOOK A SESSION NOW
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-[#1a1a1a] border-t border-border">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-bold text-foreground mb-4">About Me</h3>
              <p className="text-sm text-foreground/60">Certified personal trainer and professional pickleball player dedicated to transforming lives.</p>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="/fitness-training" className="hover:text-accent">Fitness Training</a></li>
                <li><a href="/pickleball-coaching" className="hover:text-accent">Pickleball Coaching</a></li>
                <li><a href="/nutrition-guidance" className="hover:text-accent">Nutrition Guidance</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-4">Links</h3>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#about" className="hover:text-accent">About</a></li>
                <li><a href="#services" className="hover:text-accent">Services</a></li>
                <li><a href="/testimonials" className="hover:text-accent">Testimonials</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-foreground mb-4">Connect</h3>
              <div className="flex gap-4">
                <a href="mailto:mimi.personaltrainer@gmail.com" className="text-foreground/60 hover:text-accent transition-colors" title="Email">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="https://instagram.com/coachmimi.n" target="_blank" rel="noopener noreferrer" className="text-foreground/60 hover:text-accent transition-colors" title="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-foreground/60">
            <p>&copy; 2026 Coach Mimi. All rights reserved. | <a href="https://instagram.com/coachmimi.n" className="hover:text-accent">@coachmimi.n</a></p>
          </div>
        </div>
      </footer>

      {/* Success Story Modal */}
      {selectedStory && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <Card className="bg-background border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <button
                onClick={() => setSelectedStory(null)}
                className="absolute top-4 right-4 z-10 bg-background/80 hover:bg-background p-2 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid md:grid-cols-2 gap-6 p-8">
                {/* Transformation Carousel */}
                <div className="space-y-4">
                  {selectedStory.carouselImages && selectedStory.carouselImages.length > 0 ? (
                    <TransformationCarousel
                      images={selectedStory.carouselImages}
                      clientName={selectedStory.name}
                    />
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs text-accent font-bold mb-2">BEFORE</p>
                        <img
                          src={selectedStory.beforeImage}
                          alt="Before"
                          className="w-full rounded-lg"
                        />
                      </div>
                      <div>
                        <p className="text-xs text-accent font-bold mb-2">AFTER</p>
                        <img
                          src={selectedStory.afterImage}
                          alt="After"
                          className="w-full rounded-lg"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Story Details */}
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={selectedStory.avatar}
                        alt={selectedStory.name}
                        className="w-16 h-16 rounded-full object-cover bg-accent"
                      />
                      <div>
                        <h3 className="text-xl font-bold text-foreground">{selectedStory.name}</h3>
                        <p className="text-sm text-muted-foreground">{selectedStory.role}</p>
                        <div className="flex gap-1 mt-2">
                          {[...Array(selectedStory.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-foreground mb-2">CLIENT STORY</h4>
                    <p className="text-foreground/80 text-sm leading-relaxed">
                      {selectedStory.fullStory}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-card/50 p-4 rounded-lg border border-border">
                      <p className="text-xs text-accent font-bold mb-1">TRANSFORMATION</p>
                      <p className="text-sm font-bold text-foreground">{selectedStory.transformation}</p>
                    </div>
                    <div className="bg-card/50 p-4 rounded-lg border border-border">
                      <p className="text-xs text-accent font-bold mb-1">TIMELINE</p>
                      <p className="text-sm font-bold text-foreground">{selectedStory.timeline}</p>
                    </div>
                  </div>

                  <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium block text-center">
                    START YOUR TRANSFORMATION
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
