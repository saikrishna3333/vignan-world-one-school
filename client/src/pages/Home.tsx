import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Sparkles, Globe, Target, Award, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* landing page hero modern school campus architecture */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&h=1080&fit=crop)` }}
        />
        <div className="absolute inset-0 z-10 bg-primary/60 mix-blend-multiply" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
        
        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-accent text-sm font-bold uppercase tracking-widest mb-8">
              <Sparkles className="w-4 h-4" />
              Admissions Open 2025-26
            </span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
              Empowering Minds, <br/>
              <span className="text-accent italic font-light">Shaping The Future</span>
            </h1>
            <p className="text-lg md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto font-light drop-shadow-md">
              A premium international curriculum fostering innovation, character, and global leadership in a world-class environment.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Link
                href="/admissions"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-accent text-primary font-bold text-lg hover:bg-yellow-400 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group"
              >
                Apply for Admissions
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/30 text-white font-bold text-lg hover:bg-white/20 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center"
              >
                Discover Our Campus
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats/Highlights Bar */}
      <section className="relative z-30 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-dark rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "100%", label: "College Placement", icon: Award },
            { value: "50+", label: "Nationalities", icon: Globe },
            { value: "1:8", label: "Teacher to Student", icon: Users },
            { value: "40+", label: "Extracurriculars", icon: Target }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <stat.icon className="w-6 h-6 text-accent" />
              </div>
              <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white/70 font-semibold uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-secondary font-bold tracking-widest uppercase text-sm mb-4 block">Our Philosophy</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6 leading-tight">
              Education Beyond <br/>Boundaries
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              At Vignan World One, we believe in nurturing the whole child. Our pedagogical approach blends rigorous academics with emotional intelligence, creativity, and critical thinking. We don't just prepare students for exams; we prepare them for life.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Inquiry-based learning approach",
                "State-of-the-art technological integration",
                "Focus on emotional & social well-being",
                "Global perspective and cultural exchange"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-primary font-medium">
                  <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/about" className="inline-flex items-center gap-2 text-secondary font-bold hover:text-primary transition-colors group">
              Read Our Full Story
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
          <div className="relative">
            {/* happy diverse students studying together */}
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=1000&fit=crop" 
              alt="Students" 
              className="rounded-3xl shadow-2xl z-10 relative"
            />
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-accent rounded-full blur-3xl opacity-30 -z-10" />
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-secondary rounded-full blur-3xl opacity-30 -z-10" />
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/5 skew-x-12 origin-top transform translate-x-32" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">Academics</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Learning Pathways</h2>
            <p className="text-white/70 text-lg">
              Comprehensive educational journeys designed to support growth at every developmental stage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Early Years",
                age: "Ages 3-5",
                desc: "Play-based learning fostering curiosity, motor skills, and foundational social interactions.",
                img: "https://images.unsplash.com/photo-1587691592099-24045742c181?w=600&h=400&fit=crop"
              },
              {
                title: "Primary School",
                age: "Ages 6-11",
                desc: "Building strong academic fundamentals while encouraging creative expression and teamwork.",
                img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop"
              },
              {
                title: "Secondary School",
                age: "Ages 12-18",
                desc: "Rigorous international curriculum preparing students for top global universities and future leadership.",
                img: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop"
              }
            ].map((prog, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden group cursor-pointer"
              >
                <div className="h-48 overflow-hidden">
                  <img src={prog.img} alt={prog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <div className="text-accent text-sm font-bold mb-2">{prog.age}</div>
                  <h3 className="text-2xl font-display font-bold mb-3">{prog.title}</h3>
                  <p className="text-white/70 mb-6 line-clamp-3">{prog.desc}</p>
                  <Link href="/academics" className="text-secondary font-semibold flex items-center gap-2 group-hover:text-white transition-colors">
                    Explore Program <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
