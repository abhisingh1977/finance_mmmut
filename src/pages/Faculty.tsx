import { motion } from "framer-motion";
import { Linkedin, Mail } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";

interface FacultyMember {
    name: string;
    designation: string;
    role: string;
    image: string;
    linkedin?: string;
    email?: string;
}

const president: FacultyMember = {
    name: "DR. L B PRASAD",
    designation: "Professor and Head MSD",
    role: "President",
    image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768949303/lb_prasad_j5ibl2.jpg",
    linkedin: "#",
    email: "#",
};

const facultyMembers: FacultyMember[] = [
    {
        name: "Dr. Ugrasen",
        designation: "Assistant Professor",
        role: "Co-ordinator",
        image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768949379/IMGFaculty293_knfssg.jpg",
        linkedin: "#",
        email: "#",
    },
    {
        name: "Dr. Bharti Shukla",
        designation: "Assistant Professor",
        role: "Co-ordinator",
        image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768949303/bharti_shukla_kvhp5b.jpg",
        linkedin: "#",
        email: "#",
    },
    {
        name: "Er. Bijendra Pushkar",
        designation: "Assistant Professor",
        role: "Secretary",
        image: "https://res.cloudinary.com/dsvnqnvt7/image/upload/v1768949303/bijendra_pushkar_aibc4r.jpg",
        linkedin: "#",
        email: "#",
    },
];

const FacultyCard = ({ member, isLarge = false }: { member: FacultyMember; isLarge?: boolean }) => (
    <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
    >
        <Card className={`hover-lift group overflow-hidden bg-card/50 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-all duration-300 ${isLarge ? 'max-w-lg mx-auto' : ''}`}>
            <CardContent className={`${isLarge ? 'p-10' : 'p-6'} text-center`}>
                <div className={`relative ${isLarge ? 'w-44 h-44' : 'w-32 h-32'} mx-auto mb-6 rounded-full overflow-hidden ring-4 ring-primary/20 group-hover:ring-primary/50 transition-all duration-300`}>
                    <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                </div>
                <h3 className={`font-display font-bold text-foreground ${isLarge ? 'text-2xl' : 'text-lg'} mb-1`}>
                    {member.name}
                </h3>
                <p className={`text-muted-foreground ${isLarge ? 'text-base' : 'text-sm'} mb-1`}>
                    {member.designation}
                </p>
                <p className={`text-primary font-semibold ${isLarge ? 'text-lg' : 'text-sm'} mb-4`}>
                    {member.role}
                </p>
                <div className="flex items-center justify-center gap-3">
                    {member.linkedin && (
                        <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center justify-center ${isLarge ? 'w-11 h-11' : 'w-9 h-9'} rounded-full bg-primary/10 hover:bg-[#0077B5] hover:text-white transition-all duration-300`}
                            aria-label={`${member.name}'s LinkedIn`}
                        >
                            <Linkedin className={isLarge ? 'h-5 w-5' : 'h-4 w-4'} />
                        </a>
                    )}
                    {member.email && (
                        <a
                            href={`mailto:${member.email}`}
                            className={`inline-flex items-center justify-center ${isLarge ? 'w-11 h-11' : 'w-9 h-9'} rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground transition-all duration-300`}
                            aria-label={`Email ${member.name}`}
                        >
                            <Mail className={isLarge ? 'h-5 w-5' : 'h-4 w-4'} />
                        </a>
                    )}
                </div>
            </CardContent>
        </Card>
    </motion.div>
);

const Faculty = () => {
    return (
        <Layout>
            <section className="section-padding">
                <div className="container-custom">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                            Our Faculty
                        </span>
                        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
                            Meet Our <span className="gradient-text">OFFICE BEARERS</span>
                        </h1>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                            The distinguished faculty members guiding The Finance Club.
                        </p>
                    </motion.div>

                    {/* President Card - Large and on top */}
                    <div className="mb-12">
                        <FacultyCard member={president} isLarge />
                    </div>

                    {/* Other Faculty Members */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {facultyMembers.map((member) => (
                            <FacultyCard key={member.name} member={member} />
                        ))}
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default Faculty;
