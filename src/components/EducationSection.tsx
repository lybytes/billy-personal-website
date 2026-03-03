import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const educationData = [
  {
    period: "2022 – 2026",
    degree: "BSc Computer Science",
    institution: "University of Placeholder",
    description: "Focused on algorithms, data structures, and machine learning.",
    highlights: ["Dean's List 2023", "Top 5% in cohort", "Relevant modules: ML, Distributed Systems, Data Engineering"],
  },
  {
    period: "2020 – 2022",
    degree: "A-Levels",
    institution: "Placeholder College",
    description: "Mathematics, Further Mathematics, Economics, Computer Science.",
    highlights: ["A*A*A*A", "Academic Scholarship", "Head of Computer Science Society"],
  },
  {
    period: "2015 – 2020",
    degree: "GCSEs",
    institution: "Placeholder School",
    description: "12 GCSEs including Mathematics and English.",
    highlights: ["Top of Year Award", "9 Grade 9s"],
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient">Education</span>
          </h2>
          <p className="text-muted-foreground mb-12">My academic journey</p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent" />

          <div className="space-y-12">
            {educationData.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative pl-16 md:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-6 top-1 w-4 h-4 rounded-full bg-primary glow-sm" />

                <div className="glass rounded-xl p-6">
                  <span className="font-mono text-xs text-primary">{item.period}</span>
                  <h3 className="text-lg font-semibold mt-1 flex items-center gap-2">
                    <GraduationCap size={18} className="text-primary" />
                    {item.degree}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.institution}</p>
                  <p className="text-sm text-secondary-foreground mt-3">{item.description}</p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.highlights.map((h, j) => (
                      <span
                        key={j}
                        className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                      >
                        {j === 0 ? <Award size={12} className="text-primary" /> : <BookOpen size={12} className="text-primary" />}
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
