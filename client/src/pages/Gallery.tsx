import { PageHeader } from "@/components/layout/PageHeader";
import { motion } from "framer-motion";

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

      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((src, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="break-inside-avoid overflow-hidden rounded-[2rem] group relative cursor-pointer shadow-xl"
            >
              <img 
                src={src} 
                alt={`Gallery image ${i + 1}`} 
                className="w-full h-auto object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center backdrop-blur-sm">
                <span className="text-white font-black tracking-[0.2em] uppercase text-sm border-2 border-white px-8 py-3 rounded-full hover:bg-white hover:text-primary transition-all">View</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
