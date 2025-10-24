import Header from "@/components/Header";
import Footer from "@/components/Footer";
import EmptyState from "@/components/EmptyState";

interface CategoryPageProps {
  category: string;
}

export default function CategoryPage({ category }: CategoryPageProps) {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-20">
        <div className="relative h-[40vh] bg-muted flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4" data-testid={`text-category-title-${category.toLowerCase()}`}>
              {category}
            </h1>
            <div className="w-24 h-1 bg-primary mx-auto" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-16">
          <EmptyState category={category} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
