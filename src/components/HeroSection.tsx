import { motion } from "framer-motion";
import profileImg from "@/assets/profile-placeholder.jpg";

const HeroSection = () => {
  return (
    <section id="about" className="min-h-screen flex items-center section-padding pt-32">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="font-mono text-primary text-sm mb-4">Hi, I'm</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="text-foreground">Billy </span>
            <span className="text-gradient">Ly</span>
            <span className="ml-2">👋</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-2">
            I'm a <span className="text-primary font-semibold">Data Science</span> and 
            <span className="text-primary font-semibold"> Full Stack Development</span> student
          </p>
          <p className="text-muted-foreground max-w-lg leading-relaxed mt-4">
            Welcome to my personal website - explore my journey, projects, and the things that keep me curious!
          </p>
          <div className="flex gap-4 mt-8">
            <a
              href="#contact"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity glow-sm"
            >
              Get in Touch
            </a>
            <a
              href="#projects"
              className="px-6 py-3 border border-border rounded-lg text-foreground hover:bg-secondary transition-colors"
            >
              View Projects
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden glow animate-float">
              <img
                src={profileImg}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-4 rounded-full border border-primary/20 animate-pulse-glow" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;