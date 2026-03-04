import { PageHeader } from "@/components/layout/PageHeader";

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

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((fac, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-border group">
              <div className="h-56 overflow-hidden">
                <img 
                  src={fac.img} 
                  alt={fac.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-display font-bold text-primary mb-2">{fac.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{fac.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
