import { PageHeader } from "@/components/layout/PageHeader";
import { motion } from "framer-motion";

export default function StudentLife() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="Student Life"
        subtitle="A vibrant, engaging, and supportive community where students thrive outside the classroom."
        imageUrl="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1920&h=800&fit=crop"
      />

      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-48">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-secondary font-bold tracking-[0.3em] uppercase text-sm block">Vibrant Community</span>
            <h2 className="text-5xl md:text-7xl font-bold text-primary tracking-tighter leading-[0.9]">Clubs & <br/><span className="text-gradient">Organizations.</span></h2>
            <p className="text-muted-foreground text-xl leading-relaxed font-medium">
              With over 40 active student-run clubs, there's a community for every passion. We encourage students to lead, innovate, and participate in diverse extracurricular activities.
            </p>
            <div className="grid grid-cols-2 gap-6 text-primary font-black text-lg tracking-tight">
              {['Debate Society', 'Robotics Club', 'Eco Warriors', 'Literary Mag', 'Coding Club', 'Photography'].map((club) => (
                <div key={club} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  {club}
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&h=600&fit=crop" alt="Students in club" className="rounded-[3rem] shadow-2xl relative z-10" />
            <div className="absolute -z-10 -bottom-12 -right-12 w-64 h-64 bg-secondary blur-[100px] opacity-20 rounded-full" />
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-24 items-center mb-48">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative"
          >
            <img src="https://images.unsplash.com/photo-1511629091441-ee46146481b6?w=800&h=600&fit=crop" alt="Arts and culture" className="rounded-[3rem] shadow-2xl relative z-10" />
            <div className="absolute -z-10 -top-12 -left-12 w-64 h-64 bg-accent blur-[100px] opacity-20 rounded-full" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8 order-1 lg:order-2"
          >
            <span className="text-secondary font-bold tracking-[0.3em] uppercase text-sm block">Expression</span>
            <h2 className="text-5xl md:text-7xl font-bold text-primary tracking-tighter leading-[0.9]">Arts & <br/><span className="text-gradient">Culture.</span></h2>
            <p className="text-muted-foreground text-xl leading-relaxed font-medium">
              Creative expression is a cornerstone of the Vignan experience. Our robust programs allow students to explore music, theater, painting, and digital media in professional studio spaces.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary text-white rounded-[4rem] p-16 md:p-32 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary blur-[150px] opacity-20 -z-10" />
          <h2 className="text-5xl md:text-8xl font-bold mb-12 tracking-tighter leading-[0.9]">Athletics & <br/><span className="text-accent">Wellness.</span></h2>
          <p className="text-white/70 text-2xl max-w-3xl mx-auto mb-16 font-medium">
            Physical health is intimately connected to academic success. Our athletics program promotes teamwork, resilience, and healthy competition.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {['Basketball', 'Swimming', 'Football', 'Tennis'].map((sport) => (
              <motion.div 
                key={sport} 
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl py-8 text-xl font-black uppercase tracking-widest"
              >
                {sport}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
