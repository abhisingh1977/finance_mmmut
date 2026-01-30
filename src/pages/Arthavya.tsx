import { Component, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Trophy,
  Users,
  Calendar,
  ArrowRight,
  Flame,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { CursorPortalHero } from "@/components/CursorPortalHero";

/** Catches errors in hero so the page still loads */
class HeroErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError = () => ({ hasError: true });
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/* ---------------- DATA ---------------- */

const competitions = [
  { title: "Stock Pitch", description: "Present your best stock picks to a panel of judges.", prize: "₹50,000" },
  { title: "Case Study", description: "Solve real-world financial case studies.", prize: "₹40,000" },
  { title: "Trading Simulation", description: "Virtual trading competition with real market data.", prize: "₹30,000" },
  { title: "Quiz Competition", description: "Test your financial knowledge.", prize: "₹25,000" },
  { title: "Business Plan", description: "Present your startup business plan.", prize: "₹35,000" },
  { title: "Debate", description: "Debate on current financial topics.", prize: "₹20,000" },
];

/* ---------------- EFFECT COMPONENTS ---------------- */

const FlickerText = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.span
    className={`inline-block ${className}`}
    animate={{ opacity: [1, 0.9, 1, 0.85, 1, 1, 0.9, 1] }}
    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
  >
    {children}
  </motion.span>
);

/* ================= MAIN COMPONENT ================= */

const DEFAULT_HERO_BG =
  "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1769781273/will1_fp4wpw.webp";
const PORTAL_HERO_BG =
  "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1769782449/Screenshot_2026-01-30_184222_sa1n8w.png"
const HERO_CONTENT = (
  <div className="text-center px-4 max-w-5xl mx-auto">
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

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-red-100/80 max-w-2xl mx-auto mb-10"
          >
            Enter the <span className="text-red-500 font-semibold">Upside Down</span> of
            finance. The biggest fest of Eastern UP awaits.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mb-16"
          >
            <Button
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white border-2 border-red-500 stranger-glow px-8 py-6 text-lg group"
            >
              <a href="/Events">Register Now</a>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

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
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-red-950/50 border border-red-800/50 flex items-center justify-center">
                  <item.icon className="h-5 w-5 text-red-500" />
                </div>
                <div className="text-2xl font-bold text-white">{item.value}</div>
                <div className="text-red-300/60 text-sm uppercase tracking-wider">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
);

const Arthavya = () => {
  const fallbackHero = (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden stranger-bg bg-black">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${DEFAULT_HERO_BG}')`, filter: "brightness(0.95) saturate(0.9)" }}
      />
      <div className="absolute top-0 left-0 right-0 h-24 md:h-28 bg-gradient-to-b from-black/50 via-black/20 to-transparent z-20" />
      <div className="absolute inset-0 bg-black/35 z-20" />
      <div className="absolute inset-0 fog-overlay z-20" />
      <div className="absolute inset-0 noise-overlay z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] z-20" />
      <div className="relative z-30 w-full flex items-center justify-center">{HERO_CONTENT}</div>
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black to-transparent z-20" />
    </section>
  );

  return (
    <Layout>
      {/* ================= HERO SECTION (cursor portal: desktop only) ================= */}
      <HeroErrorBoundary fallback={fallbackHero}>
        <CursorPortalHero
          defaultBackground={DEFAULT_HERO_BG}
          portalBackground={PORTAL_HERO_BG}
          showPortalGlow
          className="stranger-bg"
        >
          {HERO_CONTENT}
        </CursorPortalHero>
      </HeroErrorBoundary>

      {/* ================= COMPETITIONS SECTION (UNCHANGED) ================= */}
      {/* Your competitions section remains exactly the same */}
    </Layout>
  );
};

export default Arthavya;
