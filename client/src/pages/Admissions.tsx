import { PageHeader } from "@/components/layout/PageHeader";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api, type AdmissionsInput } from "@shared/routes";
import { useSubmitAdmissionsInquiry } from "@/hooks/use-admissions";
import { CheckCircle2, FileText, Users, Calendar, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Admissions() {
  const { mutate: submitInquiry, isPending } = useSubmitAdmissionsInquiry();

  const form = useForm<AdmissionsInput>({
    resolver: zodResolver(api.admissions.create.input),
    defaultValues: {
      parentName: "",
      studentName: "",
      gradeApplyingFor: "",
      email: "",
      phone: "",
    }
  });

  const onSubmit = (data: AdmissionsInput) => {
    submitInquiry(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="Admissions"
        subtitle="Join our global community of learners. Begin your journey with Vignan World One today."
        imageUrl="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&h=800&fit=crop"
      />

      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-24">
          
          <div className="lg:col-span-2 space-y-16">
            <div>
              <span className="text-secondary font-bold tracking-[0.2em] uppercase text-sm mb-6 block">Join Us</span>
              <h2 className="text-5xl font-bold text-primary mb-8 tracking-tighter leading-[0.9]">The Application <br/><span className="text-gradient">Process.</span></h2>
              <p className="text-muted-foreground text-xl mb-12 leading-relaxed font-medium">
                We seek students who are curious, motivated, and eager to contribute to our vibrant community. Our process is transparent and designed to support you.
              </p>
              
              <div className="space-y-10">
                {[
                  { title: "1. Inquiry", desc: "Submit the online inquiry form to register your interest.", icon: FileText },
                  { title: "2. Campus Tour", desc: "Visit our campus and interact with our admissions team.", icon: Users },
                  { title: "3. Assessment", desc: "Age-appropriate interaction or academic assessment.", icon: Calendar },
                  { title: "4. Enrollment", desc: "Finalize admission upon receiving the offer letter.", icon: CheckCircle2 }
                ].map((step, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6 group"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-secondary/5 border border-secondary/10 flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-all duration-500">
                      <step.icon className="w-7 h-7 text-secondary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-xl mb-2 tracking-tight">{step.title}</h4>
                      <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-[3rem] p-10 md:p-16 shadow-2xl border border-border relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 blur-[100px] -mr-32 -mt-32 rounded-full" />
              <h3 className="text-4xl font-bold text-primary mb-4 tracking-tight relative z-10">Admissions Inquiry</h3>
              <p className="text-muted-foreground text-lg mb-12 font-medium relative z-10">Fill out the form below and our team will get in touch with you shortly.</p>
              
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 relative z-10">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-primary uppercase tracking-widest">Parent/Guardian Name</label>
                    <input 
                      {...form.register("parentName")}
                      className="w-full px-6 py-4 rounded-2xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-4 focus:ring-secondary/10 transition-all font-medium"
                      placeholder="Jane Doe"
                    />
                    {form.formState.errors.parentName && (
                      <p className="text-red-500 text-xs font-bold">{form.formState.errors.parentName.message}</p>
                    )}
                  </div>
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-primary uppercase tracking-widest">Student Name</label>
                    <input 
                      {...form.register("studentName")}
                      className="w-full px-6 py-4 rounded-2xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-4 focus:ring-secondary/10 transition-all font-medium"
                      placeholder="John Doe"
                    />
                    {form.formState.errors.studentName && (
                      <p className="text-red-500 text-xs font-bold">{form.formState.errors.studentName.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-bold text-primary uppercase tracking-widest">Grade Applying For</label>
                  <select 
                    {...form.register("gradeApplyingFor")}
                    className="w-full px-6 py-4 rounded-2xl bg-background border border-border text-foreground focus:outline-none focus:ring-4 focus:ring-secondary/10 transition-all font-medium appearance-none cursor-pointer"
                  >
                    <option value="">Select a Grade</option>
                    <option value="Pre-K">Pre-K / Kindergarten</option>
                    <option value="Grade 1-5">Primary (Grades 1-5)</option>
                    <option value="Grade 6-8">Middle (Grades 6-8)</option>
                    <option value="Grade 9-12">High (Grades 9-12)</option>
                  </select>
                  {form.formState.errors.gradeApplyingFor && (
                    <p className="text-red-500 text-xs font-bold">{form.formState.errors.gradeApplyingFor.message}</p>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-sm font-bold text-primary uppercase tracking-widest">Email Address</label>
                    <input 
                      type="email"
                      {...form.register("email")}
                      className="w-full px-6 py-4 rounded-2xl bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-4 focus:ring-secondary/10 transition-all font-medium"
                      placeholder="jane@example.com"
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

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full px-10 py-6 rounded-2xl font-black text-xl bg-primary text-white shadow-2xl hover:shadow-primary/20 hover:scale-[1.02] active:scale-100 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-3 group"
                >
                  {isPending ? "Submitting..." : (
                    <>
                      Submit Application Inquiry
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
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
