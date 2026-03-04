import { PageHeader } from "@/components/layout/PageHeader";
import { useEvents } from "@/hooks/use-events";
import { Calendar, MapPin, Loader2 } from "lucide-react";
import { format } from "date-fns";

export default function Events() {
  const { data: events, isLoading, error } = useEvents();

  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="Upcoming Events"
        subtitle="Stay engaged with what's happening around our campus."
        imageUrl="https://images.unsplash.com/photo-1511629091441-ee46146481b6?w=1920&h=800&fit=crop"
      />

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="flex justify-center items-center h-64 text-primary">
            <Loader2 className="w-12 h-12 animate-spin" />
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 text-center">
            Failed to load events. Please try again later.
          </div>
        ) : !events || events.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-border">
            <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-2xl font-display font-bold text-primary mb-2">No Upcoming Events</h3>
            <p className="text-muted-foreground">Check back later for updates on our school calendar.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div key={event.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-border flex flex-col group">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={event.imageUrl || "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop"} 
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-primary font-bold px-3 py-1 rounded-lg text-sm shadow-md">
                    {format(new Date(event.date), 'MMM d, yyyy')}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-display font-bold text-primary mb-3">{event.title}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <MapPin className="w-4 h-4 text-secondary" />
                    {event.location}
                  </div>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                    {event.description}
                  </p>
                  <button className="w-full py-3 bg-primary/5 text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
