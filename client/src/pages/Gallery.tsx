import { PageHeader } from "@/components/layout/PageHeader";

export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=800&fit=crop",
    "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&h=1000&fit=crop",
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=800&fit=crop",
    "https://images.unsplash.com/photo-1511629091441-ee46146481b6?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600&h=600&fit=crop"
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="Campus Gallery"
        subtitle="A visual journey through the vibrant life at Vignan World One."
        imageUrl="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&h=800&fit=crop"
      />

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((src, i) => (
            <div key={i} className="break-inside-avoid overflow-hidden rounded-2xl group relative cursor-pointer shadow-md">
              <img 
                src={src} 
                alt={`Gallery image ${i + 1}`} 
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold tracking-widest uppercase text-sm border border-white px-4 py-2 rounded-full">View</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
