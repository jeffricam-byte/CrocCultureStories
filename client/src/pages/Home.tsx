import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import ArticleCard from "@/components/ArticleCard";
import Footer from "@/components/Footer";

import lifestyleImg from '@assets/generated_images/Luxury_lifestyle_interior_c8ab0a72.png';
import travelImg from '@assets/generated_images/Luxury_travel_destination_6e2dbcd3.png';
import beautyImg from '@assets/generated_images/Luxury_beauty_products_eb62e267.png';
import entertainmentImg from '@assets/generated_images/Luxury_entertainment_event_eba25d6e.png';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-20">
        <Hero />
        
        <div className="max-w-7xl mx-auto px-6 py-20">
          <CategorySection title="Lifestyle">
            <ArticleCard
              category="Lifestyle"
              title="The Art of Minimalist Living"
              imageUrl={lifestyleImg}
            />
            <ArticleCard
              category="Lifestyle"
              title="Modern Interior Design Trends"
              imageUrl={lifestyleImg}
            />
            <ArticleCard
              category="Lifestyle"
              title="Cultivating Elegant Spaces"
              imageUrl={lifestyleImg}
            />
          </CategorySection>

          <CategorySection title="Travel">
            <ArticleCard
              category="Travel"
              title="Mediterranean Luxury Escapes"
              imageUrl={travelImg}
            />
            <ArticleCard
              category="Travel"
              title="Hidden Coastal Destinations"
              imageUrl={travelImg}
            />
            <ArticleCard
              category="Travel"
              title="Exclusive Resort Experiences"
              imageUrl={travelImg}
            />
          </CategorySection>

          <CategorySection title="Beauty">
            <ArticleCard
              category="Beauty"
              title="Premium Skincare Essentials"
              imageUrl={beautyImg}
            />
            <ArticleCard
              category="Beauty"
              title="Timeless Beauty Rituals"
              imageUrl={beautyImg}
            />
            <ArticleCard
              category="Beauty"
              title="Luxury Beauty Brands Guide"
              imageUrl={beautyImg}
            />
          </CategorySection>

          <CategorySection title="Entertainment">
            <ArticleCard
              category="Entertainment"
              title="Red Carpet Elegance"
              imageUrl={entertainmentImg}
            />
            <ArticleCard
              category="Entertainment"
              title="Fashion Week Highlights"
              imageUrl={entertainmentImg}
            />
            <ArticleCard
              category="Entertainment"
              title="Glamorous Evening Events"
              imageUrl={entertainmentImg}
            />
          </CategorySection>
        </div>
      </main>

      <Footer />
    </div>
  );
}
