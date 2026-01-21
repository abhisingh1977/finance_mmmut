import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const events = [
  { id: 1, title: "Back To Pavilion", description: "Learn the fundamentals of stock market investing from industry experts.", date: "Jan 15, 2026", location: "Seminar Hall A", image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1767775828/Screenshot_2026-01-07_141837_dbvf0g.png", category: "Workshop" },
  { id: 2, title: "Business Tycoon", description: "Explore the future of decentralized finance and blockchain technology.", date: "Jan 22, 2026", location: "Auditorium", image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1767775938/Screenshot_2026-01-07_141912_xyovfb.png", category: "Seminar" },
  { id: 3, title: "Fiscal Shots", description: "An introduction to investment banking careers and opportunities.", date: "Feb 5, 2026", location: "Online", image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1767775903/Screenshot_2026-01-07_141555_nmjtfo.png", category: "Webinar" },
  { id: 4, title: "Captital Classroom Workshop", description: "Master budgeting, saving, and investing for your future.", date: "Feb 15, 2026", location: "Seminar Hall B", image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1767775828/Screenshot_2026-01-07_141659_s1pwlf.png", category: "Workshop" },
  { id: 5, title: "Meme War", description: "Understanding mutual funds and building a diversified portfolio.", date: "Feb 28, 2026", location: "Online", image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1767775828/Screenshot_2026-01-07_141813_vnkoue.png", category: "Webinar" },
  { id: 6, title: "Rise To Top", description: "Test your trading skills in our virtual stock trading competition.", date: "Mar 10, 2026", location: "Computer Lab", image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1767776251/Screenshot_2026-01-07_142643_x3gaod.png", category: "Competition" },
  { id: 7, title: "AD-Mania", description: "Test your trading skills in our virtual stock trading competition.", date: "Mar 10, 2026", location: "Computer Lab", image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768980921/WhatsApp_Image_2026-01-20_at_11.47.22_AM_ktzl3o.jpg", category: "Competition" },
  { id: 7, title: "Megabucks", description: "Test your trading skills in our virtual stock trading competition.", date: "Mar 10, 2026", location: "Computer Lab", image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768761624/Screenshot_2026-01-19_000855_esax1c.png", category: "Competition" },
  { id: 8, title: "Bizz Quiz", description: "Test your trading skills in our virtual stock trading competition.", date: "Mar 10, 2026", location: "Computer Lab", image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768761624/Screenshot_2026-01-19_000855_esax1c.png", category: "Competition" },
  { id: 9, title: "Dollar Discussion", description: "Test your trading skills in our virtual stock trading competition.", date: "Mar 10, 2026", location: "Computer Lab", image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768761624/Screenshot_2026-01-19_000855_esax1c.png", category: "Competition" },
  { id: 10, title: "Informals", description: "Test your trading skills in our virtual stock trading competition.", date: "Mar 10, 2026", location: "Computer Lab", image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768761624/Screenshot_2026-01-19_000855_esax1c.png", category: "Competition" },
];

const Events = () => {
  return (
    <Layout>
      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">Our Events</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4"><span className="gradient-text">Events & Workshops</span></h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Discover our upcoming events designed to enhance your financial knowledge and skills.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div key={event.id} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                <Card className="overflow-hidden hover-lift group h-full">
                  <div className="relative overflow-hidden">
                    <img src={event.image} alt={event.title} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium">{event.category}</span>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-display text-xl font-semibold mb-2">{event.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{event.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-1.5"><Calendar className="h-4 w-4 text-primary" />{event.date}</div>
                      <div className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-primary" />{event.location}</div>
                    </div>
                    <Button className="w-full gradient-bg text-white">Register Now <ArrowRight className="ml-2 h-4 w-4" /></Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Events;
