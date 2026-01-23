import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Instagram, 
  Linkedin, 
  Twitter, 
  Mail, 
  MapPin, 
  Phone,
  ExternalLink,
  Heart
} from "lucide-react";
import logo from "@/assets/finance_club_logo.png";

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/financeclubmmmut/?hl=en", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com/company/financeclubmmmut", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/financeclubmmmut", label: "Twitter" },
  { icon: Mail, href: "mailto:financeclub@mmmut.ac.in", label: "Email" },
];

const quickLinks = [
  { href: "/events", label: "Events" },
  { href: "/arthavya", label: "Arthavya" },
  { href: "/team", label: "Our Team" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/contact", label: "Contact Us" },
];

const resourceLinks = [
  { href: "#", label: "Financial Resources" },
  { href: "#", label: "Past Events" },
  { href: "#", label: "Newsletter" },
  { href: "#", label: "Blog" },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container-custom mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="The Finance Club" className="h-12 w-auto" />
              <div>
                <h3 className="font-display font-bold text-lg gradient-text">
                  The Finance Club
                </h3>
                <p className="text-xs text-muted-foreground">MMMUT, Gorakhpur</p>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Empowering students with financial literacy, investment knowledge, 
              and leadership skills since 2018.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">
              Resources
            </h4>
            <ul className="space-y-2">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
                <span>
                  MMMUT Campus, Deoria Road,<br />
                  Gorakhpur, UP - 273010
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span>+91 9719163513</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span>financeclub@mmmut.ac.in</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Heart className="h-4 w-4 shrink-0 text-primary" />
                <span >Designed and developed by <br /> Abhi Aryan and Abhishek Gautam</span>
              </li>
            </ul>
            <div className=""></div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {new Date().getFullYear()} The Finance Club, MMMUT. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
