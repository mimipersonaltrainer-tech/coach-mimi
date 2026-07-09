import { ArrowLeft } from "lucide-react";
import { GALLERY_IMAGES } from "@/data/gallery";

export default function Gallery() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      {/* Back Button */}
      <div className="container py-8">
        <a href="/" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </a>
      </div>

      {/* Gallery Header */}
      <section className="py-12 bg-background">
        <div className="container">
          <div className="space-y-4 mb-12">
            <div className="accent-bar"></div>
            <h1 className="text-white text-4xl font-bold">Fun in Vision</h1>
            <p className="text-muted-foreground text-lg">Explore all moments from our coaching journey</p>
          </div>
        </div>
      </section>

      {/* Full Gallery Grid */}
      <section className="py-20 bg-[#1a1a1a] border-t border-border">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {GALLERY_IMAGES.map((image) => (
              <div 
                key={image.id} 
                className="group cursor-pointer rounded-lg overflow-hidden border border-border hover:border-accent transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden bg-background">
                  <img
                    src={image.image}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="bg-background p-6 border-t border-border">
                  <p className="text-sm font-semibold text-foreground mb-2">{image.title}</p>
                  <p className="text-xs text-muted-foreground mb-3">{image.category}</p>
                  <p className="text-xs text-foreground/70">{image.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black border-t border-border">
        <div className="container text-center space-y-8">
          <h2 className="text-white text-4xl font-bold">Ready to Create Your Own Moments?</h2>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Join Coach Mimi and start your transformation journey today. Let's capture your success story.
          </p>
          <a 
            href="https://calendly.com/mimi-personaltrainer/30min" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-premium inline-block"
          >
            BOOK A SESSION NOW
          </a>
        </div>
      </section>
    </div>
  );
}
