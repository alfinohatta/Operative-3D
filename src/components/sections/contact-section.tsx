"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import SectionAnimation from "@/components/three/section-animation";
import { Mail, Phone } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  company: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

export default function ContactSection() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We will get back to you shortly.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-16 sm:py-24 relative overflow-hidden">
      <SectionAnimation />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Connect With Our Global Team</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Whether you have a question about features, trials, pricing, or anything else, our team is ready to answer all your questions.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
                <div>
                    <h3 className="text-2xl font-bold">New York Headquarters</h3>
                    <p className="text-muted-foreground mt-2">123 Media Avenue, Suite 500<br/>New York, NY 10001, USA</p>
                    <div className="mt-4 space-y-2">
                      <p className="flex items-center text-muted-foreground"><Phone className="h-4 w-4 mr-2" /> +1 (212) 555-0123</p>
                      <p className="flex items-center text-muted-foreground"><Mail className="h-4 w-4 mr-2" /> sales.us@operative.com</p>
                    </div>
                </div>
                 <div>
                    <h3 className="text-2xl font-bold">London Office</h3>
                    <p className="text-muted-foreground mt-2">789 Broadcasting Lane, Floor 8<br/>London, W1A 1AA, United Kingdom</p>
                    <div className="mt-4 space-y-2">
                      <p className="flex items-center text-muted-foreground"><Phone className="h-4 w-4 mr-2" /> +44 20 7946 0123</p>
                      <p className="flex items-center text-muted-foreground"><Mail className="h-4 w-4 mr-2" /> sales.uk@operative.com</p>
                    </div>
                </div>
                 <div>
                    <h3 className="text-2xl font-bold">General Inquiries</h3>
                     <div className="mt-4 space-y-2">
                      <p className="flex items-center text-muted-foreground"><Mail className="h-4 w-4 mr-2" /> support@operative.com</p>
                      <p className="flex items-center text-muted-foreground"><Mail className="h-4 w-4 mr-2" /> careers@operative.com</p>
                    </div>
                </div>
            </div>
            <div className="bg-background/50 backdrop-blur-sm p-8 rounded-lg">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                        <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                        <Input placeholder="john.doe@company.com" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="company"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Company (Optional)</FormLabel>
                        <FormControl>
                        <Input placeholder="Your Company Inc." {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                        <Textarea placeholder="How can we help you?" {...field} rows={5} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <Button type="submit" className="w-full" size="lg">Send Message</Button>
                </form>
            </Form>
            </div>
        </div>
      </div>
    </section>
  );
}
