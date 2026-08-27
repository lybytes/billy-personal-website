import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    eyebrow: "Highest Score in Cohort — LSE ST443 Machine Learning",
    title: "Hyperspectral Vegetation Classification with EnMAP Satellite Imagery",
    description: `Binary glacier-ice detection from 218-band EnMAP hyperspectral imagery, built as my part of our group's 8-class land-cover project. Reframed a severely imbalanced problem (~5% glacier pixels), chose F1 over accuracy for monitoring cost, and tuned three models — an SVM won at 96.8% F1 on the best precision/recall balance.`,
    tags: ["Python", "scikit-learn", "SVM", "XGBoost", "Logistic Regression", "PCA", "Optuna", "F1 / precision-recall"],
    // TODO: replace placeholder with the actual GitHub repository URL
    github: "#",
    caseStudy: "/projects/st443",
  },
  {
    title: "League of Legends Toxicity Analysis",
    description: `Analysed dataset of 10,000 League of Legends Challenger Games to identify the behavioural
    profiles of toxic players and model any relationships`,
    tags: ["Seaborn", "Scikit-learn", "NumPy", "Pandas", "Matplotlib", "HuggingFace"],
    link: "#",
    github: "https://github.com/lybytes/toxicity-analysis-lol",
  },
  {
    title: "EuroNav",
    description: `For the Saturn (YC S24) "Build the Next Decade" Hackathon, developed an interactive AI dashboard that monitors 
    regulatory updates on EU-INC and flags critical vulnerabilities tailored to each business, then follows up with suggested next steps`,
    tags: ["Tailwind CSS", "React", "Typescript", "Claude API", "Cloudflare"],
    link: "#",
    github: "https://github.com/lybytes/eu-inc-monitor",
  },
  {
    title: "ISMF Website",
    description: "Helped develop first website of ISMF",
    tags: ["React", "Typescript", "Tailwind CSS", "Git", "Zapier"],
    link: "#",
    github: "https://github.com/IrishSMF/ISMF-Website",
  },
  {
    title: "Chef Claude",
    description: "AI Recipe Generator - Creates a unique food recipe when given list of ingredients ",
    tags: ["React", "HTML", 'CSS', "JavaScript", "Claude API"],
    link: "#",
    github: "https://github.com/lybytes/chef-claude",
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
          <p className="text-muted-foreground mb-12">Things I've built</p>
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
                {project.eyebrow && (
                  <p className="font-mono text-xs text-primary mb-2">{project.eyebrow}</p>
                )}

                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-3">
                    {!project.caseStudy && project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.link && project.link !== "#" && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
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

                {project.caseStudy && (
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github size={14} />
                      Source
                    </a>
                    <Link
                      to={project.caseStudy}
                      className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:gap-2 transition-all"
                    >
                      Read Case Study
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
