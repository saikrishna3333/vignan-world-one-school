import { PageHeader } from "@/components/layout/PageHeader";
import { motion } from "framer-motion";

export default function Facilities() {
  const facilities = [
    {
      title: "Smart Classrooms",
      desc: "Interactive flat panels, ergonomic seating, and optimized lighting to enhance focus and learning.",
      img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=500&fit=crop"
    },
    {
      title: "Advanced Science Labs",
      desc: "University-grade physics, chemistry, and biology laboratories for hands-on experimentation.",
      img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=500&fit=crop"
    },
    {
      title: "Library & Resource Center",
      desc: "A massive collection of physical and digital resources with quiet reading zones and collaborative spaces.",
      img: "https://images.unsplash.com/photo-1568667256549-094345857637?w=800&h=500&fit=crop"
    },
    {
      title: "Sports Complex",
      desc: "Olympic-sized swimming pool, indoor basketball courts, and a full-sized football field.",
      img: "https://images.unsplash.com/photo-1526676037777-05a232554f77?w=800&h=500&fit=crop"
    },
    {
      title: "Performing Arts Center",
      desc: "A 500-seat auditorium with professional acoustic engineering for music, drama, and assemblies.",
      img: "https://images.unsplash.com/photo-1507676184212-d0c30a5146b7?w=800&h=500&fit=crop"
    },
    {
      title: "Innovation Maker Space",
      desc: "Equipped with 3D printers, robotics kits, and coding stations for aspiring young engineers.",
      img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=500&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="Campus Facilities"
        subtitle="Explore our world-class infrastructure designed to inspire and facilitate greatness."
        imageUrl="https://images.unsplash.com/photo-1562774053-701939374585?w=1920&h=800&fit=crop"
      />

      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {facilities.map((fac, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-border group"
            >
              <div className="h-72 overflow-hidden relative">
                <img 
                  src={fac.img} 
                  alt={fac.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-700" />
              </div>
              <div className="p-10">
                <h3 className="text-2xl font-bold text-primary mb-4 tracking-tight group-hover:text-secondary transition-colors">{fac.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed font-medium">{fac.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
