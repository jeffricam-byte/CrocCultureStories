import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import EmptyState from "@/components/EmptyState";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-20">
        <Hero />
        
        <div className="max-w-7xl mx-auto px-6 py-20">
          <CategorySection title="Lifestyle">
            <EmptyState />
          </CategorySection>

          <CategorySection title="Travel">
            <EmptyState />
          </CategorySection>

          <CategorySection title="Beauty">
            <EmptyState />
          </CategorySection>

          <CategorySection title="Entertainment">
            <EmptyState />
          </CategorySection>
        </div>
      </main>

      <Footer />
    </div>
  );
}
