import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ChevronRight } from "lucide-react";

const projects = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio built with React, TypeScript, and Framer Motion. Clean, responsive, and animated.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    link: "#",
    github: "#",
  },
  {
    title: "Data Pipeline Tool",
    description: "Automated ETL pipeline for processing and visualizing financial datasets at scale.",
    tags: ["Python", "Apache Airflow", "PostgreSQL", "Docker"],
    link: "#",
    github: "#",
  },
  {
    title: "Stock Screener Dashboard",
    description: "Full-stack web app for screening and analyzing equities with real-time data and custom filters.",
    tags: ["Next.js", "Python", "REST API", "Chart.js"],
    link: "#",
    github: "#",
  },
  {
    title: "ML Sentiment Analyzer",
    description: "NLP model for sentiment analysis on financial news, achieving 89% accuracy on test data.",
    tags: ["Python", "scikit-learn", "NLP", "Pandas"],
    link: "#",
    github: "#",
  },
];

const ProjectsSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground mb-12">Things I've built and shipped</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group glass rounded-xl p-6 relative overflow-hidden cursor-pointer transition-all duration-300 hover:border-primary/40"
            >
              {/* Hover glow */}
              <AnimatePresence>
                {hoveredIndex === i && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"
                  />
                )}
              </AnimatePresence>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-3">
                    <a href={project.github} className="text-muted-foreground hover:text-foreground transition-colors">
                      <Github size={18} />
                    </a>
                    <a href={project.link} className="text-muted-foreground hover:text-foreground transition-colors">
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>

                <p className="text-sm text-secondary-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2 py-1 rounded bg-secondary text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center text-xs text-primary font-medium group-hover:gap-2 gap-1 transition-all">
                  Learn more <ChevronRight size={14} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
