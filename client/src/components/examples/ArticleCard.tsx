import ArticleCard from '../ArticleCard';

export default function ArticleCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-background">
      <ArticleCard
        category="Lifestyle"
        title="The Art of Minimalist Living in Modern Times"
        author="Jane Smith"
        date="Oct 20, 2025"
        readTime="5 min"
      />
      <ArticleCard
        category="Travel"
        title="Discovering Hidden Gems in the Mediterranean Coast"
        featured={true}
      />
    </div>
  );
}
