import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import profileImage from "@/assets/profile-pic.jpg";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-light/5 via-transparent to-accent-glow/5" />
      <div className="particles absolute inset-0">
        <div className="absolute w-96 h-96 rounded-full bg-primary-glow/10 blur-3xl animate-float top-20 left-20" />
        <div className="absolute w-80 h-80 rounded-full bg-accent-glow/10 blur-3xl animate-float animation-delay-2s bottom-20 right-20" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-5xl lg:text-7xl font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Hi, I'm <span className="gradient-text">Harsh Dubey</span>
            </motion.h1>

            <motion.div
              className="space-y-6 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-2xl lg:text-4xl font-semibold text-foreground">
                AI & Full Stack Developer
              </h2>

              <div className="flex items-center justify-center lg:justify-start gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-lg">Pune, Maharashtra, India</span>
              </div>

              <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                Computer Engineering student passionate about AI/ML, full-stack
                development, and creating innovative solutions. Currently
                pursuing BE from DIT Pune.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Button
                variant="default"
                size="lg"
                className="hero-glow transition-smooth hover-glow"
                asChild
              >
                <a href="/resume.pdf" download>
                  <Download className="w-4 h-4 mr-2" />
                  Download Resume
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="transition-smooth hover-glow"
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact Me
              </Button>
            </motion.div>

            <motion.div
              className="flex gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full hover:bg-primary/10 transition-smooth hover-glow"
                asChild
              >
                <a
                  href="https://linkedin.com/in/harsh-dubey07"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full hover:bg-primary/10 transition-smooth hover-glow"
                asChild
              >
                <a
                  href="https://github.com/Harsh-dubey-git"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="w-5 h-5" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full hover:bg-primary/10 transition-smooth hover-glow"
                asChild
              >
                <a href="mailto:harsh.dubeyy07@gmail.com">
                  <Mail className="w-5 h-5" />
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden shadow-2xl border-4 border-gradient-to-br from-primary/20 to-accent-glow/20">
                <img
                  src={profileImage}
                  alt="Harsh Dubey - AI & Full Stack Developer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/10 to-accent-glow/10 animate-pulse" />
              <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-primary/5 to-accent-glow/5 blur-xl" />
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="animate-bounce">
            <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
              <div className="w-1 h-3 bg-primary rounded-full animate-pulse mt-2" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
