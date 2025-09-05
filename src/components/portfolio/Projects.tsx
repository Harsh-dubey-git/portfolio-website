import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Github, Award } from "lucide-react";

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const projects = [
    {
      title: "WHEELY - AI Assistant for Manufacturing",
      description: "Engineered a GenAI-powered assistant (Wheely) to support dealers and sales reps with instant insights on products, claims, and orders, significantly reducing support response time.",
      longDescription: "Implemented a Retrieval-Augmented Generation (RAG) pipeline by combining OpenAI GPT APIs with Supabase (pgvector) semantic search, and deployed the FastAPI backend on Azure, enabling scalable, context-aware conversational AI.",
      technologies: ["ReactJS", "Python", "FastAPI", "Supabase", "OpenAI API", "Azure"],
      category: "AI/ML",
      featured: true,
      award: "Rising Storytellers Award 🏆",
      links: {
        demo: "#",
        github: "#"
      }
    },
    {
      title: "AI-Powered News Analyzer",
      description: "Engineered a web application that detects misinformation and verifies news authenticity in real-time, enhancing digital media trust and literacy.",
      longDescription: "Implemented and deployed a serverless RAG pipeline using Genkit AI with Google Gemini models on Firebase, enabling contextual news analysis, fact-checking, scoring, and source reliability verification.",
      technologies: ["Next.js", "TailwindCSS", "Genkit AI", "Firebase", "Google Gemini"],
      category: "AI/ML",
      featured: true,
      links: {
        demo: "#",
        github: "#"
      }
    },
    {
      title: "QueueFlow - Digital Queue Management",
      description: "QueueFlow eliminates long waiting lines by allowing users to book slots digitally and receive real-time notifications, improving efficiency in canteens, clinics, and service desks.",
      longDescription: "Designed a modern, responsive interface with live queue tracking and admin management, enabling smooth operations and better user experience for both customers and staff.",
      technologies: ["ReactJS", "Express.js", "Node.js", "MongoDB"],
      category: "Full Stack",
      featured: false,
      links: {
        demo: "#",
        github: "#"
      }
    }
  ];

  return (
    <section id="projects" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <Badge variant="secondary" className="mb-4">Featured Work</Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Selected <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A collection of projects showcasing my expertise in AI/ML, full-stack development, 
            and innovative problem-solving
          </p>
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Card className={`glass-card hover-glow transition-smooth ${
                project.featured ? 'border-primary/50 shadow-xl' : ''
              }`}>
                <div className={`grid ${project.featured ? 'lg:grid-cols-2' : ''} gap-8 p-8`}>
                  <div className="space-y-6">
                    <CardHeader className="p-0">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <Badge 
                            variant={project.category === 'AI/ML' ? 'default' : 'secondary'}
                            className="mb-2"
                          >
                            {project.category}
                          </Badge>
                          {project.featured && (
                            <Badge variant="outline" className="ml-2 bg-primary/10 border-primary">
                              Featured
                            </Badge>
                          )}
                        </div>
                        {project.award && (
                          <div className="flex items-center gap-2 text-sm text-primary font-medium">
                            <Award className="w-4 h-4" />
                            {project.award}
                          </div>
                        )}
                      </div>
                      <CardTitle className="text-2xl lg:text-3xl font-bold">
                        {project.title}
                      </CardTitle>
                    </CardHeader>
                    
                    <CardContent className="p-0 space-y-4">
                      <p className="text-muted-foreground text-lg leading-relaxed">
                        {project.description}
                      </p>
                      <p className="text-sm text-muted-foreground/80 leading-relaxed">
                        {project.longDescription}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge 
                            key={tech} 
                            variant="outline" 
                            className="text-xs hover:bg-primary/10 transition-smooth"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="flex gap-4 pt-4">
                        <Button 
                          variant="default" 
                          size="sm"
                          className="hover-glow transition-smooth"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View Project
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="hover-glow transition-smooth"
                        >
                          <Github className="w-4 h-4 mr-2" />
                          Source Code
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                  
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* GitHub Integration CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <Card className="glass-card max-w-2xl mx-auto">
            <CardContent className="p-8">
              <Github className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-2xl font-bold mb-4">Explore More on GitHub</h3>
              <p className="text-muted-foreground mb-6">
                Discover additional projects, contributions, and code samples on my GitHub profile
              </p>
              <Button 
                variant="default" 
                size="lg" 
                className="hover-glow transition-smooth"
                asChild
              >
                <a 
                  href="https://github.com/Harsh-dubey-git" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Github className="w-4 h-4 mr-2" />
                  View GitHub Profile
                </a>
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;