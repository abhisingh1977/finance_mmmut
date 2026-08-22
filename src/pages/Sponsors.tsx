import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Send, Loader2 } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { sendEmail } from "@/lib/emailService";

const sponsors = [
  { name: "Ganesh Mishthan", tier: "Platinum", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947293/Screenshot_2026-01-21_034344_xazifu.png" },
  { name: "Rameshwaram Dosa", tier: "Platinum", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947284/Screenshot_2026-01-21_034150_qocwdz.png" },
  { name: "Indian News", tier: "Platinum", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034159_witckw.png" },
  { name: "StockGro", tier: "Platinum", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034258_fldaze.png" },
  { name: "Arzoo Sweets", tier: "Platinum", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947263/Screenshot_2026-01-21_034307_owan3r.png" },
  { name: "Float 24*7", tier: "Gold", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947284/Screenshot_2026-01-21_034125_xjpoud.png" },
  { name: "Acer", tier: "Gold", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034220_ppmsf0.png" },
  { name: "Stock Edge", tier: "Gold", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947294/Screenshot_2026-01-21_034353_hrb0p0.png" },
  { name: "Niwran Times", tier: "Gold", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947263/Screenshot_2026-01-21_034334_r5vpwp.png" },
  { name: "Orchid Party Hall", tier: "Gold", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947263/Screenshot_2026-01-21_034329_qu5bqo.png" },
  { name: "Farzi Dhaba", tier: "Silver", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034212_zn1k31.png" },
  { name: "Good Day Sweets", tier: "Silver", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034251_dgr9lg.png" },
  { name: "ABYSM", tier: "Silver", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034243_qq6j00.png" },
  { name: "Bake Brown", tier: "Silver", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947263/Screenshot_2026-01-21_034324_gqusd9.png" },
  { name: "Crypto Miner India", tier: "Silver", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034220_ppmsf0.png" },
  { name: "Bank of India", tier: "Silver", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947261/Screenshot_2026-01-21_034230_gtgxaa.png" },
];

const benefits = [
  "Brand visibility to 1000+ students",
  "Logo placement on all event materials",
  "Speaking opportunities at events",
  "Direct recruitment access",
  "Social media promotion",
  "Networking with industry leaders",
];

const Sponsors = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSponsorSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name") as string;
    const company = formData.get("company") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const tier = formData.get("tier") as string;
    const message = formData.get("message") as string;

    const result = await sendEmail({
      name,
      company,
      email,
      phone,
      tier,
      subject: `Sponsorship Application from ${company || name}`,
      message,
      formType: "Sponsorship",
    });

    setIsSubmitting(false);

    if (result.success) {
      toast({
        title: "Sponsorship Inquiry Sent!",
        description: result.message || "Thank you for your interest! Our team will get in touch shortly.",
      });
      setIsDialogOpen(false);
      form.reset();
    } else {
      toast({
        variant: "destructive",
        title: "Submission Error",
        description: result.message || "Failed to submit request. Please try again.",
      });
    }
  };

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">Our Partners</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Our <span className="gradient-text">Sponsors</span></h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">We're grateful to our sponsors who make our events possible.</p>
          </motion.div>

          {/* Platinum Sponsors */}
          <div className="mb-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {sponsors.filter(s => s.tier === 'Platinum').map((sponsor, index) => (
                <motion.div key={sponsor.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                  <Card className="hover-lift border-purple/30">
                    <CardContent className="p-6 text-center">
                      <div className="w-20 h-20 mx-auto mb-3 rounded-lg bg-white flex items-center justify-center overflow-hidden">
                        <img src={sponsor.logo} alt={sponsor.name} className="w-full h-full object-contain p-2" />
                      </div>
                      <h3 className="font-semibold text-foreground text-sm">{sponsor.name}</h3>
                      <span className="text-xs px-2 py-1 rounded-full bg-purple/20 text-purple">Platinum</span>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Gold Sponsors */}
          <div className="mb-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {sponsors.filter(s => s.tier === 'Gold').map((sponsor, index) => (
                <motion.div key={sponsor.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                  <Card className="hover-lift border-gold/30">
                    <CardContent className="p-6 text-center">
                      <div className="w-20 h-20 mx-auto mb-3 rounded-lg bg-white flex items-center justify-center overflow-hidden">
                        <img src={sponsor.logo} alt={sponsor.name} className="w-full h-full object-contain p-2" />
                      </div>
                      <h3 className="font-semibold text-foreground text-sm">{sponsor.name}</h3>
                      <span className="text-xs px-2 py-1 rounded-full bg-gold/20 text-gold">Gold</span>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Silver Sponsors */}
          <div className="mb-20">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {sponsors.filter(s => s.tier === 'Silver').map((sponsor, index) => (
                <motion.div key={sponsor.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                  <Card className="hover-lift">
                    <CardContent className="p-4 text-center">
                      <div className="w-16 h-16 mx-auto mb-2 rounded-lg bg-white flex items-center justify-center overflow-hidden">
                        <img src={sponsor.logo} alt={sponsor.name} className="w-full h-full object-contain p-1" />
                      </div>
                      <h3 className="font-semibold text-foreground text-xs">{sponsor.name}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">Silver</span>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Become a Sponsor Section */}
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-2xl gradient-bg p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-white">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Become a Sponsor</h2>
                <p className="text-white/90 mb-6">Partner with us to reach talented students and support financial education.</p>
                <ul className="space-y-3 mb-8">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3 text-white/90">
                      <CheckCircle className="h-5 w-5 text-gold shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                      Become a Sponsor <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px] bg-card text-foreground">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold font-display">Become a Sponsor</DialogTitle>
                      <DialogDescription>
                        Fill out the details below and our team will get back to you with partnership details.
                      </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSponsorSubmit} className="space-y-4 mt-2">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1">Your Name</label>
                          <Input name="name" placeholder="John Doe" required />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-1">Company / Organization</label>
                          <Input name="company" placeholder="Acme Corp" required />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1">Email</label>
                          <Input name="email" type="email" placeholder="john@example.com" required />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-1">Phone Number</label>
                          <Input name="phone" type="tel" placeholder="+91 9876543210" required />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-1">Sponsorship Tier Preference</label>
                        <select
                          name="tier"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <option value="Platinum">Platinum Sponsor</option>
                          <option value="Gold">Gold Sponsor</option>
                          <option value="Silver">Silver Sponsor</option>
                          <option value="Custom">Custom Partnership</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-1">Message / Proposal Details</label>
                        <Textarea name="message" placeholder="Tell us about your brand goals..." rows={3} required />
                      </div>

                      <Button type="submit" className="w-full gradient-bg text-white" disabled={isSubmitting}>
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending Application...
                          </>
                        ) : (
                          <>
                            Submit Sponsorship Request <Send className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
              <div className="hidden md:block">
                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop" alt="Partnership" className="rounded-xl" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Sponsors;
