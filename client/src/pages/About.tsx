import { PageHeader } from "@/components/layout/PageHeader";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* library or historic school building */}
      <PageHeader 
        title="About Us"
        subtitle="Discover our history, our vision, and the core values that drive excellence at Vignan World One."
        imageUrl="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=800&fit=crop"
      />

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-6">A Legacy of Excellence</h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Founded with a visionary approach to modern education, Vignan World One has grown from a humble initiative into a premier educational institution recognized globally.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our campus spans 50 acres of beautifully landscaped grounds, providing a serene and stimulating environment for learning. We pride ourselves on creating a diverse, inclusive community where every student is valued and encouraged to discover their unique potential.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {/* beautiful school architecture */}
            <img src="https://images.unsplash.com/photo-1562774053-701939374585?w=500&h=600&fit=crop" alt="Campus" className="rounded-2xl shadow-lg mt-8" />
            <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500&h=600&fit=crop" alt="Students" className="rounded-2xl shadow-lg" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <div className="bg-primary text-white p-10 rounded-3xl shadow-xl">
            <h3 className="text-2xl font-display font-bold mb-4 text-accent">Our Vision</h3>
            <p className="text-white/80 leading-relaxed text-lg">
              To be a global center of learning that fosters intellectual curiosity, emotional intelligence, and ethical leadership, empowering students to shape a sustainable and progressive world.
            </p>
          </div>
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-border">
            <h3 className="text-2xl font-display font-bold mb-4 text-secondary">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed text-lg">
              To provide a holistic, inquiry-based education that bridges cultural divides, embraces technological advancement, and instills a lifelong passion for learning and community service.
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-primary mb-12">Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Integrity", desc: "Upholding honesty and strong moral principles in all actions." },
              { title: "Excellence", desc: "Striving for the highest quality in academic and personal pursuits." },
              { title: "Respect", desc: "Valuing diversity and treating everyone with dignity." },
              { title: "Innovation", desc: "Encouraging creative thinking and new approaches to problem-solving." }
            ].map((value, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow">
                <CheckCircle2 className="w-8 h-8 text-secondary mb-4" />
                <h4 className="font-bold text-xl text-primary mb-2">{value.title}</h4>
                <p className="text-muted-foreground text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
