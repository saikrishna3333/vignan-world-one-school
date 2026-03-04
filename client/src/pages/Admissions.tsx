import { PageHeader } from "@/components/layout/PageHeader";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api, type AdmissionsInput } from "@shared/routes";
import { useSubmitAdmissionsInquiry } from "@/hooks/use-admissions";
import { CheckCircle2, FileText, Users, Calendar } from "lucide-react";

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

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16">
          
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-3xl font-display font-bold text-primary mb-6">The Application Process</h2>
              <p className="text-muted-foreground mb-8">
                We seek students who are curious, motivated, and eager to contribute to our vibrant community. Our admissions process is designed to discover the unique potential of every child.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "1. Inquiry", desc: "Submit the online inquiry form to register your interest.", icon: FileText },
                  { title: "2. Campus Tour", desc: "Visit our campus and interact with our admissions team.", icon: Users },
                  { title: "3. Assessment", desc: "Age-appropriate interaction or academic assessment.", icon: Calendar },
                  { title: "4. Enrollment", desc: "Finalize admission upon receiving the offer letter.", icon: CheckCircle2 }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                      <step.icon className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-lg">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-border">
              <h3 className="text-2xl font-display font-bold text-primary mb-2">Admissions Inquiry</h3>
              <p className="text-muted-foreground mb-8">Fill out the form below and our team will get in touch with you to schedule a tour.</p>
              
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary">Parent/Guardian Name</label>
                    <input 
                      {...form.register("parentName")}
                      className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all"
                      placeholder="Jane Doe"
                    />
                    {form.formState.errors.parentName && (
                      <p className="text-red-500 text-sm">{form.formState.errors.parentName.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary">Student Name</label>
                    <input 
                      {...form.register("studentName")}
                      className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all"
                      placeholder="John Doe"
                    />
                    {form.formState.errors.studentName && (
                      <p className="text-red-500 text-sm">{form.formState.errors.studentName.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-primary">Grade Applying For</label>
                  <select 
                    {...form.register("gradeApplyingFor")}
                    className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all"
                  >
                    <option value="">Select a Grade</option>
                    <option value="Pre-K">Pre-K / Kindergarten</option>
                    <option value="Grade 1-5">Primary (Grades 1-5)</option>
                    <option value="Grade 6-8">Middle (Grades 6-8)</option>
                    <option value="Grade 9-12">High (Grades 9-12)</option>
                  </select>
                  {form.formState.errors.gradeApplyingFor && (
                    <p className="text-red-500 text-sm">{form.formState.errors.gradeApplyingFor.message}</p>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary">Email Address</label>
                    <input 
                      type="email"
                      {...form.register("email")}
                      className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all"
                      placeholder="jane@example.com"
                    />
                    {form.formState.errors.email && (
                      <p className="text-red-500 text-sm">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary">Phone Number</label>
                    <input 
                      {...form.register("phone")}
                      className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all"
                      placeholder="+1 (555) 000-0000"
                    />
                    {form.formState.errors.phone && (
                      <p className="text-red-500 text-sm">{form.formState.errors.phone.message}</p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full px-6 py-4 mt-4 rounded-xl font-bold bg-primary text-white shadow-lg hover:shadow-xl hover:bg-primary/90 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-200"
                >
                  {isPending ? "Submitting..." : "Submit Application Inquiry"}
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
