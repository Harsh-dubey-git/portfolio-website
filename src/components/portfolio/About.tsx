import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Brain, Users, Award } from "lucide-react";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const highlights = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Full Stack Developer",
      description: "Experienced in React, Node.js, Python, and modern web technologies",
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI/ML Enthusiast",
      description: "Passionate about GenAI, RAG pipelines, and intelligent automation",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Team Leader",
      description: "Led teams at Dentsu internship and won Rising Storytellers Award",
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Problem Solver",
      description: "Built innovative solutions from news analyzers to queue management systems",
    },
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4">About Me</Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Passionate About <span className="gradient-text">Innovation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            I'm a Computer Engineering student at Dr. D. Y. Patil Institute of Technology, Pune, 
            with a strong foundation in AI/ML and full-stack development. My journey spans from 
            winning awards at Dentsu Global Services to building innovative applications that 
            solve real-world problems. I'm passionate about leveraging technology to create 
            meaningful impact and continuously learning new technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className="glass-card h-full hover-glow transition-smooth card-tilt">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                    {highlight.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{highlight.title}</h3>
                  <p className="text-sm text-muted-foreground">{highlight.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Card className="glass-card max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Current Focus</h3>
              <p className="text-muted-foreground mb-6">
                Currently exploring advanced AI/ML concepts, contributing to open-source projects, 
                and seeking opportunities to apply my skills in innovative startups and tech companies. 
                I'm particularly interested in roles that combine technical excellence with creative 
                problem-solving.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {["Generative AI", "RAG Systems", "Full Stack Development", "Team Leadership", "Innovation"].map((skill) => (
                  <Badge key={skill} variant="outline" className="hover:bg-primary/10 transition-smooth">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default About;