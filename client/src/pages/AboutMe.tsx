import { ArrowLeft } from "lucide-react";

export default function AboutMe() {
  const calendlyUrl = "https://calendly.com/mimi-personaltrainer/30min";

  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      {/* Back Button */}
      <div className="container py-8">
        <a href="/" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </a>
      </div>

      {/* About Me Section */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image with Fade Effect */}
            <div className="relative rounded-lg overflow-hidden">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663482837991/o7iYLpkyLHuaZxZbYxHgU5/FullSizeRender_VSCO_6a4c9118.webp"
                alt="Coach Mimi"
                className="w-full h-full object-cover rounded-lg"
              />
              {/* Fade overlay - fades from image to transparent at bottom */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none"></div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="accent-bar"></div>
                <h1 className="text-white text-4xl font-bold">About Me</h1>
              </div>

              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p className="text-lg">
                  My passion lies in helping people transform their lives through fitness and wellness. I believe that everyone deserves to feel strong, confident, and healthy. Whether you're just starting your fitness journey or looking to reach new heights, I'm here to guide you every step of the way. My mission is to create a supportive environment where you can achieve your goals and discover your true potential.
                </p>

                <p className="text-lg">
                  I'm passionate about connecting sports with fitness in a way that makes training fun and engaging. For me, fitness isn't just about repetitive exercises—it's about building skills, mastering techniques, and enjoying the process. If you're interested in pickleball, I bring my competitive experience and technical expertise to help you improve your game while building strength and endurance. I love seeing clients discover a new passion through sports.
                </p>

                <p className="text-lg">
                  Ultimately, my goal is to help you achieve a better life—one with improved quality, purpose, and meaning. I believe that fitness is just the foundation; true transformation happens when you develop better habits, gain confidence, and find joy in movement. Let's work together to create a lifestyle that aligns with your values and brings you closer to the person you want to become.
                </p>
              </div>

              <div className="pt-8">
                <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium inline-block">
                  START YOUR JOURNEY
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-20 bg-card/50 border-t border-border">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-white text-3xl font-bold mb-12 text-center">My Expertise</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-background p-8 rounded-lg border border-border">
                <div className="text-accent text-3xl font-bold mb-4">10+</div>
                <h3 className="font-bold text-foreground mb-2">Years Experience</h3>
                <p className="text-sm text-foreground/60">
                  Over a decade of professional coaching experience in fitness training and competitive pickleball.
                </p>
              </div>

              <div className="bg-background p-8 rounded-lg border border-border">
                <div className="text-accent text-3xl font-bold mb-4">500+</div>
                <h3 className="font-bold text-foreground mb-2">Clients Trained</h3>
                <p className="text-sm text-foreground/60">
                  Successfully guided hundreds of clients to achieve their fitness and athletic goals.
                </p>
              </div>

              <div className="bg-background p-8 rounded-lg border border-border">
                <div className="text-accent text-3xl font-bold mb-4">95%</div>
                <h3 className="font-bold text-foreground mb-2">Success Rate</h3>
                <p className="text-sm text-foreground/60">
                  Dedicated to delivering results and helping clients maintain their achievements long-term.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-background border-t border-border">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-white text-3xl font-bold mb-12 text-center">Certifications & Qualifications</h2>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-6 bg-card/50 rounded-lg border border-border">
                <div className="text-accent text-2xl flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Certified Personal Trainer</h3>
                  <p className="text-sm text-foreground/60">Professional certification in personal training with expertise in strength, conditioning, and functional fitness.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-card/50 rounded-lg border border-border">
                <div className="text-accent text-2xl flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Professional Pickleball Player</h3>
                  <p className="text-sm text-foreground/60">Competitive experience and technical mastery in pickleball with proven tournament success.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-card/50 rounded-lg border border-border">
                <div className="text-accent text-2xl flex-shrink-0">✓</div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Nutrition Specialist</h3>
                  <p className="text-sm text-foreground/60">Specialized knowledge in nutrition planning and dietary guidance to complement fitness training.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card/50 border-t border-border">
        <div className="container text-center space-y-8">
          <h2 className="text-white text-4xl font-bold">Ready to Transform?</h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Let's work together to achieve your fitness goals and create a lifestyle that brings you joy and purpose.
          </p>
          <a href={calendlyUrl} target="_blank" rel="noopener noreferrer" className="btn-premium inline-block">
            BOOK A SESSION NOW
          </a>
        </div>
      </section>
    </div>
  );
}
