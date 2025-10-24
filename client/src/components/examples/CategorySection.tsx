import CategorySection from '../CategorySection';
import ArticleCard from '../ArticleCard';

export default function CategorySectionExample() {
  return (
    <div className="p-8 bg-background">
      <CategorySection title="Lifestyle">
        <ArticleCard
          category="Lifestyle"
          title="The Art of Minimalist Living"
        />
        <ArticleCard
          category="Lifestyle"
          title="Wellness Trends for the Modern Age"
        />
        <ArticleCard
          category="Lifestyle"
          title="Creating Your Perfect Morning Routine"
        />
      </CategorySection>
    </div>
  );
}
