import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Building, Calendar, MapPin, Award } from "lucide-react";

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      company: "iBase Technologies",
      position: "Python Intern",
      duration: "Jul 2022 - Aug 2022",
      location: "Nagpur, Maharashtra, India",
      description: "Hands-on experience with Python programming and development"
    },
    {
      company: "Godrej Infotech",
      position: "Data Analytics Intern",
      duration: "Aug 2024 - Oct 2024",
      location: "Remote",
      description: "Data analytics and Power BI dashboard development"
    },
    {
      company: "Infosys Springboard",
      position: "Java Full Stack Intern", 
      duration: "Oct 2024 - Dec 2024",
      location: "Remote",
      description: "Full-stack development using React.js and Spring Boot"
    },
    {
      company: "Dentsu Global Services",
      position: "AI/ML Intern",
      duration: "Jun 2025 - Aug 2025",
      location: "Pune, Maharashtra, India",
      description: "AI/ML development with GenAI and RAG pipelines"
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4">Professional Experience</Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Career <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A timeline of professional experiences, internships, and key achievements 
            in AI/ML and full-stack development
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card className="glass-card hover-glow transition-smooth h-full">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold mb-2">{exp.position}</h3>
                    
                    <div className="flex items-center gap-2 text-primary font-medium mb-2">
                      <Building className="w-4 h-4" />
                      <span>{exp.company}</span>
                    </div>
                    
                    <div className="flex flex-col gap-1 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {exp.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;