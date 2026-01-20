import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const sponsors = [
    { name: "Float 24*7", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947284/Screenshot_2026-01-21_034125_xjpoud.png" },
    { name: "Acer", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034220_ppmsf0.png" },
    { name: "Stock Edge", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947294/Screenshot_2026-01-21_034353_hrb0p0.png" },
    { name: "Ganesh Mishthan", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947293/Screenshot_2026-01-21_034344_xazifu.png" },
    { name: "Rameshwaram Dosa", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947284/Screenshot_2026-01-21_034150_qocwdz.png" },
    { name: "Indian News", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034159_witckw.png" },
    { name: "StockGro", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034258_fldaze.png" },
    { name: "farzi Dhaba", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034212_zn1k31.png" },
    { name: "Good Day Sweets", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034251_dgr9lg.png" },
    { name: "ABYSM", logo: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768947262/Screenshot_2026-01-21_034243_qq6j00.png" },
];

export function SponsorsSection() {
    return (
        <section className="section-padding bg-muted/30">
            <div className="container-custom">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <Building2 className="h-5 w-5 text-primary" />
                        <span className="text-primary font-medium">Our Partners</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                        Previous <span className="gradient-text">Sponsors</span>
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        We're grateful to our amazing sponsors who have supported our events
                        and helped us create memorable experiences for students.
                    </p>
                </motion.div>

                {/* Sponsors Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
                    {sponsors.map((sponsor, index) => (
                        <motion.div
                            key={sponsor.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="group"
                        >
                            <div className="bg-card border border-border rounded-xl p-6 h-full flex flex-col items-center justify-center gap-4 hover-lift transition-all duration-300 hover:border-primary/30">
                                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                                    <img
                                        src={sponsor.logo}
                                        alt={sponsor.name}
                                        className="w-10 h-10 md:w-20 md:h-20 5object-contain"
                                        onError={(e) => {
                                            e.currentTarget.src = "https://via.placeholder.com/48?text=" + sponsor.name.charAt(0);
                                        }}
                                    />
                                </div>
                                <h3 className="font-semibold text-sm md:text-base text-center text-foreground group-hover:text-primary transition-colors">
                                    {sponsor.name}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="text-center"
                >
                    <Link to="/sponsors">
                        <Button variant="outline" size="lg" className="group">
                            View All Sponsors
                            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
