import { Badge } from "@/components/ui/badge";
import { Calendar, Clock } from "lucide-react";

interface ArticleCardProps {
  category: string;
  title: string;
  author?: string;
  date?: string;
  readTime?: string;
  imageUrl?: string;
  featured?: boolean;
}

export default function ArticleCard({
  category,
  title,
  author,
  date,
  readTime,
  imageUrl,
  featured = false
}: ArticleCardProps) {
  const handleClick = () => {
    console.log(`Article clicked: ${title}`);
  };

  if (featured) {
    return (
      <div 
        className="group relative aspect-[16/9] overflow-hidden rounded-md cursor-pointer hover-elevate active-elevate-2"
        onClick={handleClick}
        data-testid={`card-article-featured`}
      >
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-muted" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <Badge className="mb-3 bg-primary text-primary-foreground border-0 uppercase text-xs tracking-wider" data-testid="badge-category">
            {category}
          </Badge>
          <h3 className="font-serif text-3xl md:text-4xl font-semibold text-white mb-3 line-clamp-2 group-hover:text-primary transition-colors" data-testid="text-article-title">
            {title}
          </h3>
          {(author || date || readTime) && (
            <div className="flex items-center gap-4 text-sm text-white/80">
              {author && <span data-testid="text-author">{author}</span>}
              {date && (
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span data-testid="text-date">{date}</span>
                </div>
              )}
              {readTime && (
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span data-testid="text-read-time">{readTime}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div 
      className="group cursor-pointer hover-elevate active-elevate-2 rounded-md overflow-hidden"
      onClick={handleClick}
      data-testid={`card-article-standard`}
    >
      <div className="aspect-[3/4] bg-muted mb-4 overflow-hidden rounded-md relative">
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-muted" />
        )}
      </div>
      
      <div className="space-y-3">
        <Badge className="bg-primary text-primary-foreground border-0 uppercase text-xs tracking-wider" data-testid="badge-category">
          {category}
        </Badge>
        
        <h3 className="font-serif text-xl md:text-2xl font-semibold line-clamp-2 group-hover:text-primary transition-colors" data-testid="text-article-title">
          {title}
        </h3>
        
        {(author || date || readTime) && (
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            {author && <span data-testid="text-author">{author}</span>}
            {date && (
              <div className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                <span data-testid="text-date">{date}</span>
              </div>
            )}
            {readTime && (
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span data-testid="text-read-time">{readTime}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
