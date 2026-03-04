import { PageHeader } from "@/components/layout/PageHeader";
import { CheckCircle2, Target, Eye, Heart, Award, Shield } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="About Us"
        subtitle="Discover our history, our vision, and the core values that drive excellence at Vignan World One."
        imageUrl="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=800&fit=crop"
      />

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-16 items-center mb-32"
        >
          <motion.div variants={itemVariants}>
            <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Our Legacy</span>
            <h2 className="text-4xl md:text-6xl font-bold text-primary mb-8 tracking-tighter leading-[0.9]">
              A Tradition of <br/>
              <span className="text-gradient">Excellence.</span>
            </h2>
            <p className="text-muted-foreground text-xl mb-8 leading-relaxed font-medium">
              Founded with a visionary approach to modern education, Vignan World One has grown from a humble initiative into a premier educational institution recognized globally.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our campus spans 50 acres of beautifully landscaped grounds, providing a serene and stimulating environment for learning. We pride ourselves on creating a diverse, inclusive community where every student is valued and encouraged to discover their unique potential.
            </p>
          </motion.div>
          <motion.div variants={itemVariants} className="relative">
            <div className="grid grid-cols-2 gap-6">
              <img src="https://images.unsplash.com/photo-1562774053-701939374585?w=500&h=600&fit=crop" alt="Campus" className="rounded-[2.5rem] shadow-2xl mt-12 hover:scale-105 transition-transform duration-700" />
              <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500&h=600&fit=crop" alt="Students" className="rounded-[2.5rem] shadow-2xl hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-secondary/10 blur-[100px] rounded-full" />
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-32">
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-primary p-12 rounded-[3rem] shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
            <Eye className="w-12 h-12 text-accent mb-6" />
            <h3 className="text-3xl font-bold mb-6 text-white tracking-tight">Our Vision</h3>
            <p className="text-white/70 leading-relaxed text-xl font-medium">
              To be a global center of learning that fosters intellectual curiosity, emotional intelligence, and ethical leadership, empowering students to shape a sustainable and progressive world.
            </p>
          </motion.div>
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-white p-12 rounded-[3rem] shadow-2xl border border-border relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
            <Target className="w-12 h-12 text-secondary mb-6" />
            <h3 className="text-3xl font-bold mb-6 text-primary tracking-tight">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed text-xl font-medium">
              To provide a holistic, inquiry-based education that bridges cultural divides, embraces technological advancement, and instills a lifelong passion for learning and community service.
            </p>
          </motion.div>
        </div>

        <div className="text-center mb-16">
          <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Our Values</span>
          <h2 className="text-4xl md:text-6xl font-bold text-primary tracking-tighter">Core Values</h2>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Integrity", desc: "Upholding honesty and strong moral principles in all actions.", icon: Shield },
            { title: "Excellence", desc: "Striving for the highest quality in academic and personal pursuits.", icon: Award },
            { title: "Respect", desc: "Valuing diversity and treating everyone with dignity.", icon: Heart },
            { title: "Innovation", desc: "Encouraging creative thinking and new approaches.", icon: CheckCircle2 }
          ].map((value, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-10 rounded-[2rem] shadow-sm border border-border hover:shadow-xl transition-all duration-300"
            >
              <value.icon className="w-10 h-10 text-secondary mb-6" />
              <h4 className="font-bold text-2xl text-primary mb-4 tracking-tight">{value.title}</h4>
              <p className="text-muted-foreground leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
