import { PageHeader } from "@/components/layout/PageHeader";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api, type ContactInput } from "@shared/routes";
import { useSubmitContactMessage } from "@/hooks/use-contact";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const { mutate: submitMessage, isPending } = useSubmitContactMessage();

  const form = useForm<ContactInput>({
    resolver: zodResolver(api.contact.create.input),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    }
  });

  const onSubmit = (data: ContactInput) => {
    submitMessage(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="Contact Us"
        subtitle="We're here to answer any questions you may have about our school."
        imageUrl="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&h=800&fit=crop"
      />

      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-24">
          
          <div className="space-y-16">
            <div>
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm mb-6 block">Get in Touch</span>
              <h2 className="text-5xl md:text-7xl font-bold text-primary mb-8 tracking-tighter leading-[0.9]">Let's <br/><span className="text-gradient">Connect.</span></h2>
              <p className="text-muted-foreground text-xl mb-12 leading-relaxed font-medium">
                Whether you're a prospective parent, a community member, or seeking employment opportunities, we look forward to hearing from you.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-12">
                {[
                  { title: "Visit Us", desc: "123 Education Boulevard\nTech City, Global Hub, 10001", icon: MapPin },
                  { title: "Call Us", desc: "+1 (555) 123-4567\n+1 (555) 987-6543", icon: Phone },
                  { title: "Email Us", desc: "info@vignanworldone.edu\nadmissions@vignanworldone.edu", icon: Mail },
                  { title: "Office Hours", desc: "Mon-Fri: 8:00 AM - 4:30 PM\nSat: 9:00 AM - 1:00 PM", icon: Clock }
                ].map((info, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6 items-start group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-secondary/5 border border-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-all duration-500">
                      <info.icon className="w-6 h-6 text-secondary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-xl mb-2 tracking-tight">{info.title}</h4>
                      <p className="text-muted-foreground font-medium leading-relaxed whitespace-pre-line">{info.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-2xl border border-border relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[100px] -mr-32 -mt-32 rounded-full" />
              <h3 className="text-4xl font-bold text-primary mb-4 tracking-tight relative z-10">Send a Message</h3>
              <p className="text-muted-foreground text-lg mb-12 font-medium relative z-10">Use the form below to drop us a line.</p>
              
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 relative z-10">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-primary uppercase tracking-widest">Full Name</label>
                  <input 
                    {...form.register("name")}
                    className="w-full px-6 py-4 rounded-2xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-4 focus:ring-secondary/10 transition-all font-medium"
                    placeholder="John Doe"
                  />
                  {form.formState.errors.name && (
                    <p className="text-red-500 text-xs font-bold">{form.formState.errors.name.message}</p>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-primary uppercase tracking-widest">Email Address</label>
                    <input 
                      type="email"
                      {...form.register("email")}
                      className="w-full px-6 py-4 rounded-2xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-4 focus:ring-secondary/10 transition-all font-medium"
                      placeholder="john@example.com"
                    />
                    {form.formState.errors.email && (
                      <p className="text-red-500 text-xs font-bold">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-primary uppercase tracking-widest">Phone Number</label>
                    <input 
                      {...form.register("phone")}
                      className="w-full px-6 py-4 rounded-2xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-4 focus:ring-secondary/10 transition-all font-medium"
                      placeholder="+1 (555) 000-0000"
                    />
                    {form.formState.errors.phone && (
                      <p className="text-red-500 text-xs font-bold">{form.formState.errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-primary uppercase tracking-widest">Your Message</label>
                  <textarea 
                    {...form.register("message")}
                    rows={4}
                    className="w-full px-6 py-4 rounded-2xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-4 focus:ring-secondary/10 transition-all resize-none font-medium"
                    placeholder="How can we help you?"
                  />
                  {form.formState.errors.message && (
                    <p className="text-red-500 text-xs font-bold">{form.formState.errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full px-10 py-6 rounded-2xl font-black text-xl bg-primary text-white shadow-2xl hover:shadow-primary/20 hover:scale-[1.02] active:scale-100 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-3 group"
                >
                  {isPending ? "Sending..." : (
                    <>
                      Send Message
                      <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
