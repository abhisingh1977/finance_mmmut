import { motion } from "framer-motion";
import { Trophy, Users, Calendar, ArrowRight, Zap, Flame, Skull } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";

const competitions = [
  { title: "Stock Pitch", description: "Present your best stock picks to a panel of judges.", prize: "₹50,000" },
  { title: "Case Study", description: "Solve real-world financial case studies.", prize: "₹40,000" },
  { title: "Trading Simulation", description: "Virtual trading competition with real market data.", prize: "₹30,000" },
  { title: "Quiz Competition", description: "Test your financial knowledge.", prize: "₹25,000" },
  { title: "Business Plan", description: "Present your startup business plan.", prize: "₹35,000" },
  { title: "Debate", description: "Debate on current financial topics.", prize: "₹20,000" },
];

// Fog particle component
const FogParticle = ({ delay, x, size }: { delay: number; x: number; size: number }) => (
  <motion.div
    className="absolute rounded-full bg-red-900/20 blur-3xl"
    style={{
      width: size,
      height: size,
      left: `${x}%`,
      bottom: 0,
    }}
    initial={{ y: 0, opacity: 0 }}
    animate={{
      y: [-20, -100, -20],
      opacity: [0, 0.4, 0],
    }}
    transition={{
      duration: 8,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

// Static noise component
const StaticNoise = () => (
  <div className="absolute inset-0 noise-overlay pointer-events-none" />
);

// Flickering text component
const FlickerText = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <motion.span
    className={`inline-block ${className}`}
    animate={{
      opacity: [1, 0.9, 1, 0.85, 1, 1, 0.9, 1],
    }}
    transition={{
      duration: 3,
      repeat: Infinity,
      ease: "linear",
    }}
  >
    {children}
  </motion.span>
);

const Arthavya = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden stranger-bg">
        {/* Background Image Layer */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768945369/ChatGPT_Image_Jan_21_2026_02_57_38_AM_xa0tql.png')`,
            filter: 'brightness(0.95) saturate(0.9)',
          }}
        />
        
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
      
        {/* Red Fog Overlay */}
        <div className="absolute inset-0 fog-overlay" />
        
        {/* Animated Fog Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <FogParticle key={i} delay={i * 0.8} x={10 + i * 12} size={200 + i * 50} />
          ))}
        </div>
        
        {/* Static Noise */}
        <StaticNoise />
        
        {/* Vignette Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
        
        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {/* Top Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <Flame className="h-5 w-5 text-red-500 flicker" />
            <span className="text-red-400 font-medium tracking-[0.3em] uppercase text-sm">
              Annual Finance Fest
            </span>
            <Flame className="h-5 w-5 text-red-500 flicker" />
          </motion.div>
          
          {/* Main Title - Stranger Things Style */}
          <motion.h1 
            initial={{ opacity: 0, scale: 0.8 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ delay: 0.2, duration: 1, type: "spring" }}
            className="mb-6"
          >
            <FlickerText className="stranger-text text-7xl md:text-9xl lg:text-[10rem] font-bold tracking-wider">
              ARTHAVYA
            </FlickerText>
          </motion.h1>
          
          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-red-100/80 max-w-2xl mx-auto mb-10 font-light"
          >
            Enter the <span className="text-red-500 font-semibold">Upside Down</span> of finance. 
            The biggest fest of Eastern UP awaits.
          </motion.p>
          
          {/* CTA Button */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mb-16"
          >
            <Button 
              size="lg" 
              className="bg-red-600 hover:bg-red-700 text-white border-2 border-red-500 stranger-glow px-8 py-6 text-lg group transition-all duration-300"
            >
              <a href="/Events">Register Now</a>
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
          
          {/* Stats Row */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.8, duration: 0.8 }}
            className="grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            {[
              { icon: Trophy, value: "₹5L+", label: "Prize Pool" },
              { icon: Users, value: "1000+", label: "Participants" },
              { icon: Calendar, value: "3 Days", label: "Duration" },
            ].map((item, index) => (
              <motion.div 
                key={item.label} 
                className="text-center group"
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-red-950/50 border border-red-800/50 flex items-center justify-center stranger-border">
                  <item.icon className="h-5 w-5 text-red-500" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {item.value}
                </div>
                <div className="text-red-300/60 text-sm uppercase tracking-wider">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        {/* Bottom Fog Layer */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black to-transparent" />
      </section>

      {/* Competitions Section */}
      <section className="relative py-24 px-4 stranger-bg overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 fog-overlay opacity-50" />
        <StaticNoise />
        
        <div className="container-custom relative z-10">
          {/* Section Header */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Zap className="h-5 w-5 text-red-500" />
              <span className="text-red-400 tracking-[0.2em] uppercase text-sm">
                Enter The Arena
              </span>
              <Zap className="h-5 w-5 text-red-500" />
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <FlickerText className="stranger-text">
                Competitions
              </FlickerText>
            </h2>
            <p className="text-red-200/60 max-w-2xl mx-auto text-lg">
              Face your fears. Prove your worth. Win legendary prizes.
            </p>
          </motion.div>
          
          {/* Competitions Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {competitions.map((comp, index) => (
              <motion.div 
                key={comp.title} 
                initial={{ opacity: 0, y: 40 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <motion.div 
                  className="stranger-card rounded-xl p-6 h-full cursor-pointer transition-all duration-300 shake-hover group"
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 0 40px rgba(209, 15, 31, 0.3), 0 0 80px rgba(209, 15, 31, 0.1)"
                  }}
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-red-900/80 to-red-950 border border-red-800/50 flex items-center justify-center mb-5 stranger-border group-hover:stranger-glow transition-all duration-300">
                    <Skull className="h-7 w-7 text-red-500 group-hover:text-red-400 transition-colors" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors">
                    {comp.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-red-200/50 text-sm mb-4 leading-relaxed">
                    {comp.description}
                  </p>
                  
                  {/* Prize */}
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-red-500" />
                    <span className="text-lg font-bold text-red-500 stranger-text text-shadow-none" style={{ textShadow: '0 0 10px rgba(209, 15, 31, 0.5)' }}>
                      {comp.prize}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
          
          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-center mt-16"
          >
            <Button 
              variant="outline" 
              size="lg" 
              className="border-red-800 text-red-400 hover:bg-red-950 hover:text-red-300 hover:border-red-600 transition-all duration-300 group"
            >
              View All Events
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </div>
        
        {/* Bottom Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
      </section>
    </Layout>
  );
};

export default Arthavya;
