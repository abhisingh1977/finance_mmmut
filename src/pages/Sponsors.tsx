import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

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
            <h3 className="text-center text-2xl font-bold mb-6 text-purple">Platinum Sponsors</h3>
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
            <h3 className="text-center text-2xl font-bold mb-6 text-gold">Gold Sponsors</h3>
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
            <h3 className="text-center text-2xl font-bold mb-6 text-muted-foreground">Silver Sponsors</h3>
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

          {/* Become a Sponsor */}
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
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">Contact Us <ArrowRight className="ml-2 h-4 w-4" /></Button>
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
