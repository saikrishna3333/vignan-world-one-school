import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Sparkles, Globe, Target, Award, Users, ShieldCheck, Zap, BookOpen, GraduationCap, Microscope, Trophy } from "lucide-react";
import { useRef } from "react";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2], [0, 100]);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-background">
      {/* Signature Scroll Progress */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-secondary z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Hero Section - Apple Style */}
      <section className="relative h-[110vh] flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ scale, y }}
          className="absolute inset-0 z-0"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(https://images.unsplash.com/photo-1523050853063-bd8012fbb20a?q=80&w=2070&auto=format&fit=crop)` }}
          />
          <div className="absolute inset-0 bg-primary/40 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/20 to-background" />
        </motion.div>
        
        <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-full glass border border-white/20 text-accent text-sm font-bold uppercase tracking-[0.2em] mb-12"
            >
              <Sparkles className="w-4 h-4 animate-pulse" />
              Admissions Open 2025-26
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-8 tracking-tighter leading-[0.9]">
              VIGNAN <br/>
              <span className="text-white/40">WORLD ONE</span>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-xl md:text-3xl text-white/80 mb-12 max-w-3xl mx-auto font-medium tracking-tight"
            >
              Excellence in education, shaping the global leaders of tomorrow.
            </motion.p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                href="/admissions"
                className="w-full sm:w-auto px-10 py-5 rounded-full bg-accent text-primary font-bold text-lg hover:scale-105 hover:shadow-[0_0_40px_rgba(255,209,102,0.4)] transition-all duration-500 flex items-center justify-center gap-2 group overflow-hidden relative"
              >
                <span className="relative z-10">Apply for Admissions</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Link>
              <Link
                href="/about"
                className="w-full sm:w-auto px-10 py-5 rounded-full glass border border-white/30 text-white font-bold text-lg hover:bg-white/20 hover:scale-105 transition-all duration-500"
              >
                Explore Campus
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Floating Scroll Indicator */}
        <motion.div 
          style={{ opacity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section with Reveal */}
      <section className="relative z-30 py-24 px-4 bg-background">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "100%", label: "Placement", icon: Award, color: "text-accent" },
            { value: "50+", label: "Nations", icon: Globe, color: "text-secondary" },
            { value: "1:8", label: "Ratio", icon: Users, color: "text-green-400" },
            { value: "40+", label: "Clubs", icon: Target, color: "text-red-400" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="p-8 rounded-3xl glass-dark hover:scale-105 transition-transform duration-500 border-white/5"
            >
              <stat.icon className={`w-8 h-8 ${stat.color} mb-4`} />
              <div className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tighter">{stat.value}</div>
              <div className="text-xs text-white/50 font-bold uppercase tracking-[0.2em]">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Banner */}
      <section className="py-12 border-y border-border/50 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
          <ShieldCheck className="w-12 h-12" />
          <Zap className="w-12 h-12" />
          <Award className="w-12 h-12" />
          <Globe className="w-12 h-12" />
          <Target className="w-12 h-12" />
        </div>
      </section>

      {/* Apple-style Why Choose Section */}
      <section className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-secondary font-bold tracking-[0.3em] uppercase text-sm mb-6 block"
            >
              Why Vignan
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-bold text-primary tracking-tighter leading-[0.9]">
              Built for the <br/>
              <span className="text-gradient">next generation.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Global Curriculum",
                desc: "An international standard curriculum that prepares students for global challenges.",
                icon: Globe,
                gradient: "from-blue-500/10 to-transparent"
              },
              {
                title: "Modern Learning",
                desc: "AI-integrated smart classrooms and state-of-the-art STEM laboratories.",
                icon: Zap,
                gradient: "from-yellow-500/10 to-transparent"
              },
              {
                title: "Holistic Growth",
                desc: "Focusing on character building, emotional intelligence, and leadership skills.",
                icon: Target,
                gradient: "from-red-500/10 to-transparent"
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className={`p-12 rounded-[2.5rem] bg-white border border-border/50 shadow-sm relative overflow-hidden group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                <feature.icon className="w-12 h-12 text-primary mb-8 relative z-10" />
                <h3 className="text-3xl font-bold text-primary mb-4 tracking-tight relative z-10">{feature.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed relative z-10">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Reveal on Scroll */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary blur-[150px] rounded-full" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent blur-[150px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <span className="text-accent font-bold tracking-[0.3em] uppercase text-sm mb-6 block">Academics</span>
              <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter leading-[0.9]">
                Designed for <br/>
                <span className="text-white/40">excellence.</span>
              </h2>
            </div>
            <Link href="/academics" className="px-8 py-4 rounded-full border border-white/20 text-white font-bold hover:bg-white hover:text-primary transition-all duration-500">
              View All Programs
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Primary", icon: BookOpen, desc: "Ages 6-11", img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop" },
              { title: "Middle", icon: Microscope, desc: "Ages 12-14", img: "https://images.unsplash.com/photo-1544391682-178c6a583bbd?q=80&w=2024&auto=format&fit=crop" },
              { title: "Senior", icon: GraduationCap, desc: "Ages 15-18", img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop" }
            ].map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group relative h-[600px] rounded-[2.5rem] overflow-hidden cursor-pointer"
              >
                <img src={p.img} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-12">
                  <p className="text-accent font-bold text-sm uppercase tracking-widest mb-2">{p.desc}</p>
                  <h3 className="text-4xl font-bold text-white mb-4 tracking-tighter">{p.title}</h3>
                  <div className="h-1 w-0 group-hover:w-full bg-accent transition-all duration-700" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-primary rounded-[3rem] p-16 md:p-32 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent opacity-50" />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-12 leading-[0.9]">
                Ready to join the <br/>
                <span className="text-accent">future?</span>
              </h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link href="/admissions" className="w-full sm:w-auto px-12 py-6 rounded-full bg-white text-primary font-extrabold text-xl hover:scale-105 transition-transform duration-500 shadow-2xl">
                  Start Your Journey
                </Link>
                <Link href="/contact" className="w-full sm:w-auto px-12 py-6 rounded-full border border-white/20 text-white font-bold text-xl hover:bg-white/10 transition-all">
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
