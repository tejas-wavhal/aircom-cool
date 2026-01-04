"use client";

import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export function useCreateInquiry() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data) => {
      // DISABLED FOR STATIC EXPORT
      // Form submission is disabled for the static version
      // You can enable this later when connecting to your backend

      console.log("Inquiry form data (not submitted):", data);

      // Simulate success for UI feedback
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({ success: true });
        }, 500);
      });

      /* Original implementation (uncomment when backend is ready):
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to submit inquiry");
      }

      return await res.json();
      */
    },
    onSuccess: () => {
      toast({
        title: "Form Submitted",
        description: "Thank you for your interest! (Note: This is a demo - form not actually sent)",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
