import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const coreSkills = [
    "React", "Python", "Node.js", "JavaScript", "Java", "FastAPI",
    "MongoDB", "Tailwind CSS", "Azure", "Git", "OpenAI",
    "Next.js", "TypeScript", "Supabase", "Firebase", "Power BI"
  ];

  return (
    <section id="skills" className="py-16">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <Badge variant="secondary" className="mb-4">Skills & Technologies</Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Technical <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive skill set spanning full-stack development, AI/ML, and modern cloud technologies
          </p>
        </motion.div>

        {/* Core Technologies */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <Card className="glass-card p-6">
            <CardContent>
              <h3 className="text-xl font-bold text-center mb-6 gradient-text">
                Core Technologies
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {coreSkills.map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className="cursor-default"
                  >
                    <Badge 
                      variant="outline" 
                      className="text-sm py-2 px-4 hover:bg-primary/10 hover:border-primary transition-all duration-300"
                    >
                      {tech}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;