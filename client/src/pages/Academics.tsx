import { PageHeader } from "@/components/layout/PageHeader";
import { BookOpen, Code, Microscope, Palette, Globe2, Calculator, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Academics() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="Academics"
        subtitle="Rigorous, inquiry-based learning that prepares students for global success."
        imageUrl="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1920&h=800&fit=crop"
      />

      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-32">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-secondary font-bold tracking-[0.3em] uppercase text-sm mb-6 block"
          >
            Educational Philosophy
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-bold text-primary mb-8 tracking-tighter leading-[0.9]">
            Our Curriculum <br/>
            <span className="text-gradient">Structure.</span>
          </h2>
          <p className="text-muted-foreground text-xl leading-relaxed font-medium">
            We follow an internationally recognized curriculum that integrates the best educational practices globally. Our approach is dynamic, student-centered, and designed to foster critical thinking and innovation.
          </p>
        </div>

        <div className="space-y-48">
          {/* Early Years */}
          <div id="early-years" className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative"
            >
              <img src="https://images.unsplash.com/photo-1587691592099-24045742c181?w=800&h=600&fit=crop" alt="Early Years" className="rounded-[3rem] shadow-2xl relative z-10" />
              <div className="absolute -z-10 -bottom-12 -left-12 w-64 h-64 bg-accent blur-[100px] opacity-20 rounded-full" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Ages 3-5</span>
              <h3 className="text-4xl md:text-5xl font-bold text-primary mb-8 tracking-tight">Early Years Program</h3>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed font-medium">
                Our Early Years program is built on the philosophy of learning through play. We provide a nurturing environment where children can explore, experiment, and develop foundational cognitive and social skills.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {['Sensory Development', 'Basic Numeracy', 'Language Skills', 'Creative Arts'].map((item) => (
                  <div key={item} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-border shadow-sm group hover:shadow-md transition-shadow">
                    <CheckCircle2 className="w-5 h-5 text-accent" />
                    <span className="text-sm font-bold text-primary">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Primary */}
          <div id="primary" className="grid lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Ages 6-11</span>
              <h3 className="text-4xl md:text-5xl font-bold text-primary mb-8 tracking-tight">Primary School</h3>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed font-medium">
                The Primary curriculum focuses on building robust foundational knowledge in core subjects while encouraging inquiry. Students learn to connect concepts across disciplines through project-based learning.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {['Mathematics', 'Sciences', 'Languages', 'Social Studies', 'Digital Literacy', 'Physical Ed'].map((item) => (
                  <div key={item} className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-border shadow-sm group hover:shadow-md transition-shadow">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    <span className="text-sm font-bold text-primary">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop" alt="Primary School" className="rounded-[3rem] shadow-2xl relative z-10" />
              <div className="absolute -z-10 -top-12 -right-12 w-64 h-64 bg-secondary blur-[100px] opacity-20 rounded-full" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-secondary blur-[150px] rounded-full" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <span className="text-accent font-bold tracking-[0.3em] uppercase text-sm mb-6 block">Departments</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">Academic Departments</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { name: "Sciences", icon: Microscope },
              { name: "Mathematics", icon: Calculator },
              { name: "Humanities", icon: Globe2 },
              { name: "Languages", icon: BookOpen },
              { name: "Arts", icon: Palette },
              { name: "Technology", icon: Code }
            ].map((dept, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center transition-all cursor-pointer group"
              >
                <dept.icon className="w-10 h-10 text-accent mx-auto mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="font-bold text-white tracking-tight">{dept.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
