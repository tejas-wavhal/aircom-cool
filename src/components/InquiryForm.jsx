"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema } from "@/lib/schemas/inquiry";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function InquiryForm() {
  const { mutate, isPending } = useCreateInquiry();

  const form = useForm({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      contactNumber: "",
      serviceType: undefined,
      message: "",
    },
  });

  function onSubmit(data) {
    mutate(data, {
      onSuccess: () => {
        form.reset();
      },
    });
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-2xl shadow-blue-900/20 border-0 bg-white/95 backdrop-blur-sm">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-primary">Get a Free Quote</CardTitle>
        <CardDescription>
          Fill out the form below and our experts will get back to you immediately.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700 font-medium">Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" className="bg-slate-50 border-slate-200 focus:bg-white transition-colors h-11" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="contactNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700 font-medium">Contact Number</FormLabel>
                  <FormControl>
                    <Input placeholder="+1 (555) 000-0000" className="bg-slate-50 border-slate-200 focus:bg-white transition-colors h-11" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="serviceType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700 font-medium">Service Required</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-slate-50 border-slate-200 focus:bg-white h-11">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Installation">AC Installation</SelectItem>
                      <SelectItem value="Servicing">General Servicing</SelectItem>
                      <SelectItem value="Repair">AC Repair</SelectItem>
                      <SelectItem value="Un-installation">Un-installation</SelectItem>
                      <SelectItem value="Water Leakage">Water Leakage Fix</SelectItem>
                      <SelectItem value="Others">Others / Consultation</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-700 font-medium">Message (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell us about the issue..."
                      className="resize-none bg-slate-50 border-slate-200 focus:bg-white min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary transition-all duration-300 shadow-lg shadow-blue-500/25"
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Request Service"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
