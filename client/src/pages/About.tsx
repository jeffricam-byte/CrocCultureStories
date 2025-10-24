import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-20">
        <div className="relative h-[40vh] bg-muted flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4" data-testid="text-about-title">
              About Us
            </h1>
            <div className="w-24 h-1 bg-primary mx-auto" />
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-6 py-16">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-muted-foreground leading-relaxed mb-8" data-testid="text-about-intro">
              The Croc Culture is your sophisticated destination for curated lifestyle, travel, beauty, and entertainment content.
            </p>

            <h2 className="font-serif text-3xl font-semibold mt-12 mb-6">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We believe in elevating culture through thoughtfully curated stories that inspire, inform, and delight. Our mission is to provide a refined platform where sophistication meets accessibility, where timeless elegance intersects with contemporary trends.
            </p>

            <h2 className="font-serif text-3xl font-semibold mt-12 mb-6">Our Values</h2>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                <span><strong className="text-foreground">Excellence:</strong> We curate only the finest content that meets our high standards of quality and relevance.</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                <span><strong className="text-foreground">Authenticity:</strong> Every story we share is genuine, meaningful, and crafted with care.</span>
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                <span><strong className="text-foreground">Elegance:</strong> We present content in a visually stunning, easy-to-navigate format that enhances your reading experience.</span>
              </li>
            </ul>

            <h2 className="font-serif text-3xl font-semibold mt-12 mb-6">What We Cover</h2>
            <div className="grid md:grid-cols-2 gap-8 mt-6">
              <div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-primary">Lifestyle</h3>
                <p className="text-muted-foreground text-sm">Insights into modern living, wellness, and personal development.</p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-primary">Travel</h3>
                <p className="text-muted-foreground text-sm">Discover extraordinary destinations and cultural experiences.</p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-primary">Beauty</h3>
                <p className="text-muted-foreground text-sm">Expert guidance on skincare, makeup, and timeless beauty.</p>
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-primary">Entertainment</h3>
                <p className="text-muted-foreground text-sm">The latest in arts, culture, and sophisticated entertainment.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
