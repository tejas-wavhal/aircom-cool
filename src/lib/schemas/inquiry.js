import { z } from "zod";

export const insertInquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  contactNumber: z.string().min(10, "Please enter a valid contact number"),
  serviceType: z.string().min(1, "Please select a service type"),
  message: z.string().optional(),
});
