import { PageHeader } from "@/components/layout/PageHeader";

export default function StudentLife() {
  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="Student Life"
        subtitle="A vibrant, engaging, and supportive community where students thrive outside the classroom."
        imageUrl="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1920&h=800&fit=crop"
      />

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">Clubs & Organizations</h2>
            <p className="text-muted-foreground text-lg">
              With over 40 active student-run clubs, there's a community for every passion. From Model United Nations and debate team to robotics and environmental conservation, students are encouraged to lead and participate.
            </p>
            <ul className="grid grid-cols-2 gap-y-4 text-primary font-medium">
              <li>• Debate Society</li>
              <li>• Robotics Club</li>
              <li>• Eco Warriors</li>
              <li>• Literary Magazine</li>
              <li>• Coding Club</li>
              <li>• Photography Club</li>
            </ul>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&h=600&fit=crop" alt="Students in club" className="rounded-3xl shadow-xl" />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="order-2 lg:order-1">
            <img src="https://images.unsplash.com/photo-1511629091441-ee46146481b6?w=800&h=600&fit=crop" alt="Arts and culture" className="rounded-3xl shadow-xl" />
          </div>
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary">Arts & Culture</h2>
            <p className="text-muted-foreground text-lg">
              Creative expression is a cornerstone of the Vignan experience. Our robust visual and performing arts programs allow students to explore music, theater, painting, and digital media in dedicated studio spaces.
            </p>
          </div>
        </div>

        <div className="bg-primary text-white rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary rounded-full blur-3xl opacity-20 -z-10" />
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Athletics & Wellness</h2>
          <p className="text-white/80 text-lg max-w-3xl mx-auto mb-10">
            Physical health is intimately connected to academic success. Our comprehensive athletics program promotes teamwork, resilience, and healthy competition across multiple disciplines.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {['Basketball', 'Swimming', 'Football', 'Tennis'].map((sport) => (
              <div key={sport} className="bg-white/10 backdrop-blur border border-white/20 rounded-xl py-4 font-bold">
                {sport}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
