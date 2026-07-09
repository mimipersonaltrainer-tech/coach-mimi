import { useParams, useLocation } from "wouter";
import { ARTICLES } from "@/data/blog";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Tag, ArrowLeft } from "lucide-react";

/**
 * Blog Article Detail Page
 * Design: Modern Athletic Minimalism
 * - Full article display with formatted content
 * - Back navigation and related articles
 */

export default function BlogArticle() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const articleId = params.id;

  const article = ARTICLES.find(a => a.id === articleId);

  if (!article) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-bold text-white">Article Not Found</h1>
          <p className="text-muted-foreground">The article you're looking for doesn't exist.</p>
          <Button className="btn-premium" onClick={() => setLocation("/blog")}>
            Back to Blog
          </Button>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(article.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Get related articles (same category, different article)
  const relatedArticles = ARTICLES.filter(
    a => a.category === article.category && a.id !== article.id
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <a href="/" className="text-2xl font-bold text-accent">MOVEWITHMIMI</a>
          <div className="hidden md:flex gap-8 items-center">
            <a href="/" className="text-sm font-medium hover:text-accent transition-colors">HOME</a>
            <a href="/blog" className="text-sm font-medium hover:text-accent transition-colors">BLOG</a>
            <Button className="btn-premium">GET STARTED</Button>
          </div>
        </div>
      </nav>

      {/* Article Content */}
      <article className="pt-32 pb-20 px-4 md:px-0">
        <div className="container max-w-3xl">
          {/* Back Button */}
          <button
            onClick={() => setLocation("/blog")}
            className="flex items-center gap-2 text-accent hover:text-accent/80 transition-colors mb-8 font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </button>

          {/* Article Header */}
          <div className="space-y-6 mb-12 pb-12 border-b border-border">
            {/* Category */}
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-accent" />
              <span className="text-xs font-bold text-accent uppercase tracking-wider">
                {article.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-5xl font-bold text-white leading-tight">
              {article.title}
            </h1>

            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{article.readTime} min read</span>
              </div>
              <div>
                <span className="font-bold text-foreground">By {article.author}</span>
              </div>
            </div>
          </div>

          {/* Article Body */}
          <div className="prose prose-invert max-w-none space-y-6 mb-16">
            {article.content.split("\n\n").map((paragraph, index) => {
              // Handle headings
              if (paragraph.startsWith("##")) {
                return (
                  <h2 key={index} className="text-3xl font-bold text-white mt-8 mb-4">
                    {paragraph.replace("## ", "")}
                  </h2>
                );
              }

              // Handle bullet lists
              if (paragraph.startsWith("-")) {
                const items = paragraph.split("\n").filter(line => line.startsWith("-"));
                return (
                  <ul key={index} className="space-y-2 ml-4">
                    {items.map((item, i) => (
                      <li key={i} className="text-foreground/80 leading-relaxed flex gap-3">
                        <span className="text-accent font-bold">•</span>
                        <span>{item.replace("- ", "")}</span>
                      </li>
                    ))}
                  </ul>
                );
              }

              // Regular paragraphs
              return (
                <p key={index} className="text-foreground/80 leading-relaxed text-lg">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Author Info */}
          <div className="bg-card border border-border p-8 rounded-lg mb-16">
            <h3 className="text-xl font-bold text-white mb-2">About the Author</h3>
            <p className="text-foreground/70">
              {article.author} is a certified fitness coach and nutrition specialist with over 10 years of experience helping clients achieve their health and fitness goals.
            </p>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">Related Articles</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {relatedArticles.map(relatedArticle => (
                  <a
                    key={relatedArticle.id}
                    href={`/blog/${relatedArticle.id}`}
                    className="bg-card border border-border p-6 hover:border-accent transition-all duration-300 group"
                  >
                    <h4 className="font-bold text-white group-hover:text-accent transition-colors mb-2 line-clamp-2">
                      {relatedArticle.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      {relatedArticle.excerpt}
                    </p>
                    <span className="text-accent text-sm font-bold">Read More →</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border py-16">
        <div className="container text-center text-muted-foreground text-sm">
          <p>Made with Manus</p>
        </div>
      </footer>
    </div>
  );
}
