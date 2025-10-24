import heroImage from '@assets/generated_images/Elegant_fashion_gallery_hero_5cf58c39.png';

export default function Hero() {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
      
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-white mb-6" data-testid="text-hero-title">
          Elevating Culture, Style & Stories
        </h2>
        <div className="w-16 h-0.5 bg-primary mx-auto mb-6" />
        <p className="text-white/90 text-lg md:text-xl font-light max-w-2xl mx-auto" data-testid="text-hero-subtitle">
          Your curated destination for lifestyle, travel, beauty, and entertainment
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
