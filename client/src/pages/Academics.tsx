import { PageHeader } from "@/components/layout/PageHeader";
import { BookOpen, Code, Microscope, Palette, Globe2, Calculator } from "lucide-react";

export default function Academics() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="Academics"
        subtitle="Rigorous, inquiry-based learning that prepares students for global success."
        imageUrl="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1920&h=800&fit=crop"
      />

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">Our Curriculum Structure</h2>
          <p className="text-muted-foreground text-lg">
            We follow an internationally recognized curriculum that integrates the best educational practices globally. Our approach is dynamic, student-centered, and designed to foster critical thinking.
          </p>
        </div>

        <div className="space-y-24">
          {/* Early Years */}
          <div id="early-years" className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img src="https://images.unsplash.com/photo-1587691592099-24045742c181?w=800&h=600&fit=crop" alt="Early Years" className="rounded-2xl shadow-lg" />
            </div>
            <div className="order-1 md:order-2">
              <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-2 block">Ages 3-5</span>
              <h3 className="text-3xl font-display font-bold text-primary mb-4">Early Years Program</h3>
              <p className="text-muted-foreground mb-6">
                Our Early Years program is built on the philosophy of learning through play. We provide a nurturing environment where children can explore, experiment, and develop foundational cognitive and social skills.
              </p>
              <ul className="grid grid-cols-2 gap-3">
                {['Sensory Development', 'Basic Numeracy', 'Language Skills', 'Creative Arts'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm font-medium text-primary">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Primary */}
          <div id="primary" className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-2 block">Ages 6-11</span>
              <h3 className="text-3xl font-display font-bold text-primary mb-4">Primary School</h3>
              <p className="text-muted-foreground mb-6">
                The Primary curriculum focuses on building robust foundational knowledge in core subjects while encouraging inquiry. Students learn to connect concepts across disciplines.
              </p>
              <ul className="grid grid-cols-2 gap-3">
                {['Mathematics', 'Sciences', 'Languages', 'Social Studies', 'Digital Literacy', 'Physical Education'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm font-medium text-primary">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop" alt="Primary School" className="rounded-2xl shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">Subject Departments</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: "Sciences", icon: Microscope },
              { name: "Mathematics", icon: Calculator },
              { name: "Humanities", icon: Globe2 },
              { name: "Languages", icon: BookOpen },
              { name: "Arts", icon: Palette },
              { name: "Technology", icon: Code }
            ].map((dept, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-colors cursor-pointer">
                <dept.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                <h4 className="font-semibold">{dept.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
