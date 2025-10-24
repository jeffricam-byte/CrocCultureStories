import { FileText } from "lucide-react";

interface EmptyStateProps {
  category?: string;
}

export default function EmptyState({ category }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-6">
        <FileText className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-3" data-testid="text-empty-title">
        {category ? `${category} Stories Coming Soon` : 'Stories Coming Soon'}
      </h3>
      <p className="text-muted-foreground max-w-md" data-testid="text-empty-description">
        We're curating exceptional content for this section. Check back soon for inspiring stories and insights.
      </p>
    </div>
  );
}
