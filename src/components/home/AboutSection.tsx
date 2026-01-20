import { motion } from "framer-motion";
import { Target, Eye, Lightbulb } from "lucide-react";

const aboutItems = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To foster financial awareness and literacy among students, empowering them to make informed decisions about their financial futures.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To create a community of financially literate individuals who can navigate the complex world of finance with confidence and expertise.",
  },
  {
    icon: Lightbulb,
    title: "What We Do",
    description:
      "We organize workshops, seminars, competitions, and our flagship fest 'Arthavya' to provide hands-on experience in finance and investing.",
  },
];

export function AboutSection() {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            About Us
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">The Finance Club</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Established in 2018, The Finance Club at MMMUT is a student-run organization 
            dedicated to promoting financial literacy and career opportunities in finance.
          </p>
        </motion.div>

        {/* About Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {aboutItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="h-full p-8 rounded-2xl bg-card border border-border hover-lift">
                <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 p-8 md:p-12 rounded-2xl gradient-bg"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {[
              { value: "50+", label: "Active Members" },
              { value: "100+", label: "Events Conducted" },
              { value: "20+", label: "Industry Partners" },
              { value: "₹5L+", label: "Prize Pool (Arthavya)" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-white/80 text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
