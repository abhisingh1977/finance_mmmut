import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Phone, MapPin, Loader2 } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { sendEmail } from "@/lib/emailService";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    const result = await sendEmail({
      name,
      email,
      subject,
      message,
      formType: "Contact",
    });

    setIsSubmitting(false);

    if (result.success) {
      toast({
        title: "Message Sent!",
        description: result.message || "Thank you for reaching out. We will respond to your email soon.",
      });
      form.reset();
    } else {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: result.message || "Could not send message. Please try again later.",
      });
    }
  };

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">Contact</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Get in <span className="gradient-text">Touch</span></h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Have questions about our events, workshops, or partnerships? We'd love to hear from you.</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              {[
                { icon: Mail, title: "Email", value: "financeclub@mmmut.ac.in" },
                { icon: Phone, title: "Phone", value: "+91 9719163513" },
                { icon: MapPin, title: "Address", value: "MMMUT Campus, Deoria Road, Gorakhpur, UP - 273010" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border">
                  <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
              {/* Map */}
              <div className="rounded-xl overflow-hidden h-64 bg-muted">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3561.8!2d83.37!3d26.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDQ1JzAwLjAiTiA4M8KwMjInMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" />
              </div>
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="p-8 rounded-2xl bg-card border border-border">
              <h3 className="font-display text-xl font-semibold mb-6">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className="block text-sm font-medium mb-1.5">Name</label><Input name="name" placeholder="Your name" required /></div>
                  <div><label className="block text-sm font-medium mb-1.5">Email</label><Input name="email" type="email" placeholder="your@email.com" required /></div>
                </div>
                <div><label className="block text-sm font-medium mb-1.5">Subject</label><Input name="subject" placeholder="How can we help?" required /></div>
                <div><label className="block text-sm font-medium mb-1.5">Message</label><Textarea name="message" placeholder="Your message..." rows={5} required /></div>
                <Button type="submit" className="w-full gradient-bg text-white" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
