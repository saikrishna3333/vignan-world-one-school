import { PageHeader } from "@/components/layout/PageHeader";
import { useEvents } from "@/hooks/use-events";
import { Calendar, MapPin, Loader2, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function Events() {
  const { data: events, isLoading, error } = useEvents();

  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="Upcoming Events"
        subtitle="Stay engaged with what's happening around our campus."
        imageUrl="https://images.unsplash.com/photo-1511629091441-ee46146481b6?w=1920&h=800&fit=crop"
      />

      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="flex justify-center items-center h-96 text-primary">
            <Loader2 className="w-16 h-16 animate-spin text-secondary" />
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-12 rounded-[2rem] border border-red-100 text-center font-bold text-xl">
            Failed to load events. Please try again later.
          </div>
        ) : !events || events.length === 0 ? (
          <div className="text-center py-32 bg-white rounded-[3rem] border border-border shadow-2xl">
            <Calendar className="w-24 h-24 text-muted-foreground mx-auto mb-8 opacity-20" />
            <h3 className="text-4xl font-bold text-primary mb-4 tracking-tight">No Upcoming Events</h3>
            <p className="text-muted-foreground text-xl font-medium">Check back later for updates on our school calendar.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {events.map((event, i) => (
              <motion.div 
                key={event.id} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-border flex flex-col group hover:-translate-y-2 transition-all duration-500"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={event.imageUrl || "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop"} 
                    alt={event.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                  />
                  <div className="absolute top-6 left-6 glass px-6 py-2 rounded-2xl text-primary font-black text-sm tracking-widest uppercase">
                    {format(new Date(event.date), 'MMM d, yyyy')}
                  </div>
                </div>
                <div className="p-10 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-primary mb-4 tracking-tight group-hover:text-secondary transition-colors">{event.title}</h3>
                  <div className="flex items-center gap-2 text-sm font-bold text-muted-foreground mb-6 uppercase tracking-widest">
                    <MapPin className="w-4 h-4 text-secondary" />
                    {event.location}
                  </div>
                  <p className="text-muted-foreground text-lg font-medium leading-relaxed line-clamp-3 mb-8 flex-1">
                    {event.description}
                  </p>
                  <button className="w-full py-5 bg-primary text-white font-black text-lg rounded-2xl hover:bg-secondary transition-all duration-500 flex items-center justify-center gap-2 group/btn">
                    Learn More
                    <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
