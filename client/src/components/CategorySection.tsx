import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface CategorySectionProps {
  title: string;
  onViewAll?: () => void;
  children: React.ReactNode;
}

export default function CategorySection({ title, onViewAll, children }: CategorySectionProps) {
  const handleViewAll = () => {
    console.log(`View all ${title} clicked`);
    onViewAll?.();
  };

  return (
    <section className="mb-20">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-2" data-testid={`text-section-title-${title.toLowerCase()}`}>
            {title}
          </h2>
          <div className="w-24 h-1 bg-primary" />
        </div>
        
        <Button 
          variant="ghost" 
          className="group"
          onClick={handleViewAll}
          data-testid={`button-view-all-${title.toLowerCase()}`}
        >
          <span className="text-sm tracking-wider uppercase">View All</span>
          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {children}
      </div>
    </section>
  );
}
