import { motion } from "framer-motion";

const techStack = [
  { name: "Python", icon: "🐍" },
  { name: "JavaScript", icon: "⚡" },
  { name: "TypeScript", icon: "🔷" },
  { name: "React", icon: "⚛️" },
  { name: "Node.js", icon: "🟢" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Docker", icon: "🐳" },
  { name: "Git", icon: "📦" },
  { name: "SQL", icon: "🗄️" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "Pandas", icon: "🐼" },
  { name: "AWS", icon: "☁️" },
];

const TechStackSection = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground mb-12">Tools & technologies I work with</p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ scale: 1.1, y: -4 }}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="hex-badge w-20 h-20 bg-secondary flex items-center justify-center text-3xl group-hover:bg-muted transition-colors duration-200">
                {tech.icon}
              </div>
              <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors font-medium">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-10"
        >
          💡 You can replace the emoji icons with actual logos by adding images to the tech stack data.
        </motion.p>
      </div>
    </section>
  );
};

export default TechStackSection;
