import { useState } from "react";
import { ARTICLES, CATEGORIES, type BlogArticle } from "@/data/blog";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Tag } from "lucide-react";

/**
 * Blog Page
 * Design: Modern Athletic Minimalism
 * - Grid layout of blog articles with filtering by category
 * - Each article card shows title, excerpt, date, read time, and category
 */

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredArticles = selectedCategory === "All"
    ? ARTICLES
    : ARTICLES.filter(article => article.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <a href="/" className="text-2xl font-bold text-accent">MOVEWITHMIMI</a>
          <div className="hidden md:flex gap-8 items-center">
            <a href="/" className="text-sm font-medium hover:text-accent transition-colors">HOME</a>
            <a href="/blog" className="text-sm font-medium text-accent">BLOG</a>
            <Button className="btn-premium">GET STARTED</Button>
          </div>
          <Button className="md:hidden btn-premium text-xs">GET STARTED</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 md:px-0 bg-background border-b border-border">
        <div className="container">
          <div className="space-y-4">
            <div className="accent-bar"></div>
            <h1 className="text-white">Fitness & Nutrition Blog</h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Expert insights on training, nutrition, and wellness to help you achieve your fitness goals.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-card/50 border-b border-border">
        <div className="container">
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`transition-all ${
                  selectedCategory === category
                    ? "btn-premium"
                    : "btn-outline-premium"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
          <p className="text-muted-foreground text-sm mt-4">
            Showing {filteredArticles.length} article{filteredArticles.length !== 1 ? "s" : ""}
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-background">
        <div className="container">
          {filteredArticles.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No articles found in this category.</p>
            </div>
          )}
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

/**
 * Article Card Component
 * Displays article preview with title, excerpt, metadata
 */
function ArticleCard({ article }: { article: BlogArticle }) {
  const formattedDate = new Date(article.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Card className="bg-card border-border hover:border-accent transition-all duration-300 overflow-hidden group cursor-pointer">
      <div className="p-6 space-y-4">
        {/* Category Badge */}
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4 text-accent" />
          <span className="text-xs font-bold text-accent uppercase tracking-wider">
            {article.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">
          {article.title}
        </h3>

        {/* Excerpt */}
        <p className="text-foreground/70 leading-relaxed line-clamp-3">
          {article.excerpt}
        </p>

        {/* Metadata */}
        <div className="flex items-center gap-4 pt-4 border-t border-border text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{article.readTime} min read</span>
          </div>
        </div>

        {/* Read More Link */}
        <a
          href={`/blog/${article.id}`}
          className="inline-block text-accent font-bold text-sm mt-2 hover:translate-x-1 transition-transform"
        >
          Read More →
        </a>
      </div>
    </Card>
  );
}
