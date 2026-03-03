import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, TrendingUp, Code } from "lucide-react";

type Category = "all" | "finance" | "tech";

const experiences = [
  {
    category: "finance" as const,
    role: "Investment Banking Intern",
    company: "Placeholder Bank",
    period: "Jun 2024 – Aug 2024",
    description: "Worked on M&A deal execution, financial modelling, and client presentations across TMT sector.",
    tags: ["Financial Modelling", "Valuation", "Due Diligence"],
  },
  {
    category: "tech" as const,
    role: "Software Engineering Intern",
    company: "Placeholder Tech Co.",
    period: "Jun 2025 – Aug 2025",
    description: "Built internal data pipeline tools and contributed to backend services using Python and PostgreSQL.",
    tags: ["Python", "PostgreSQL", "ETL Pipelines"],
  },
  {
    category: "finance" as const,
    role: "Equity Research Analyst",
    company: "University Investment Fund",
    period: "Sep 2023 – May 2024",
    description: "Conducted fundamental analysis on mid-cap equities; published weekly reports for the fund.",
    tags: ["Equity Research", "DCF", "Sector Analysis"],
  },
  {
    category: "tech" as const,
    role: "Data Analyst",
    company: "Placeholder Startup",
    period: "Jan 2025 – Apr 2025",
    description: "Designed dashboards and automated reporting workflows for product analytics team.",
    tags: ["SQL", "Tableau", "Data Analysis"],
  },
];

const ExperienceSection = () => {
  const [filter, setFilter] = useState<Category>("all");

  const filtered = filter === "all" ? experiences : experiences.filter((e) => e.category === filter);

  const buttons: { label: string; value: Category; icon: React.ReactNode }[] = [
    { label: "All", value: "all", icon: <Briefcase size={14} /> },
    { label: "Finance", value: "finance", icon: <TrendingUp size={14} /> },
    { label: "Tech / Data", value: "tech", icon: <Code size={14} /> },
  ];

  return (
    <section id="experience" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground mb-8">Finance roots, tech ambitions</p>
        </motion.div>

        {/* Toggle */}
        <div className="flex gap-2 mb-10">
          {buttons.map((btn) => (
            <button
              key={btn.value}
              onClick={() => setFilter(btn.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                filter === btn.value
                  ? "bg-primary text-primary-foreground glow-sm"
                  : "bg-secondary text-secondary-foreground hover:bg-muted"
              }`}
            >
              {btn.icon}
              {btn.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((exp, i) => (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                layout
                className="glass rounded-xl p-6"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg font-semibold">{exp.role}</h3>
                    <p className="text-sm text-primary">{exp.company}</p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground shrink-0">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm text-secondary-foreground mb-4">{exp.description}</p>
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
