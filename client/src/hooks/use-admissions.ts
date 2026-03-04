import { useMutation } from "@tanstack/react-query";
import { api, type AdmissionsInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useSubmitAdmissionsInquiry() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: AdmissionsInput) => {
      const validated = api.admissions.create.input.parse(data);
      const res = await fetch(api.admissions.create.path, {
        method: api.admissions.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.admissions.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to submit inquiry");
      }
      
      return api.admissions.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Application Received",
        description: "Our admissions team will contact you shortly.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Submission Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}
