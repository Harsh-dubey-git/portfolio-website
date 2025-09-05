import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Calendar } from "lucide-react";

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const educationData = [
    {
      degree: "Bachelor of Engineering - Computer Engineering",
      institution: "Dr. D. Y. Patil Institute of Technology, Pimpri",
      duration: "2023 - 2026",
      status: "Currently Pursuing"
    },
    {
      degree: "Diploma in Computer Engineering", 
      institution: "Government Polytechnic College",
      duration: "2020 - 2023",
      grade: "89.25%"
    }
  ];

  return (
    <section id="education" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4">Education</Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Academic <span className="gradient-text">Foundation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Strong educational background in computer engineering
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="glass-card hover-glow transition-smooth h-full">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold mb-3 gradient-text leading-tight">
                      {edu.degree}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      <span className="font-medium">{edu.institution}</span>
                    </div>
                    
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{edu.duration}</span>
                      {edu.grade && (
                        <>
                          <span className="mx-2">•</span>
                          <span className="font-medium">{edu.grade}</span>
                        </>
                      )}
                    </div>
                    
                    {edu.status && (
                      <Badge variant="secondary" className="text-xs mt-2">
                        {edu.status}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;