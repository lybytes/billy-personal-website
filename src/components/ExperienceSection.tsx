import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, TrendingUp, Code, ExternalLink } from "lucide-react";

type Category = "tech" | "finance" | "all" ;

const experiences = [

  {
    category: "tech" as const,
    role: "Software Engineer",
    company: "Project VIGILANT",
    location: "📍Dublin, Ireland",
    link: "https://www.vigilantproject.eu/",
    period: "Oct 2024 – April 2025",
    description: [
                    `Developed a Python package for synthetic hate speech generation to help EU police better fight 
                    hate speech in under-resourced languages`,
                    `Engineered an NLP pipeline using NER models for entity annotation and Azure for masking and machine translation`,
                    `Demonstrated synthetic data effectiveness through mBERT classification experiment, achieving ~15% higher accuracy and F1-score`
                  ],
    tags: ["Python", "Microsoft Azure", "NLP", "PyTorch", "NER", "Scikit-learn", "Pandas"],
  },
  {
    category: "tech" as const,
    role: "Undergraduate Researcher",
    company: "ADAPT Research Centre",
    location: "📍Dublin, Ireland",
    link: "https://www.adaptcentre.ie/",
    period: "May 2023 – June 2023",
    description: [
      "Received €10,000 in competitive research funding to analyse features of a novel Twitter disinformation dataset containing 24,000+ entries",
      "Conducted sentiment and readability analyses using VADER, TextBlob, NLTK and SpaCy libraries",
      "Trained ML models to classify Tweet reliability using Word2vec and TF-IDF; reached peak accuracy of 96%",
    ],
    tags: ["NLP", "Python", "Scikit-learn", "Pandas", "NumPy", "NLTK", "TF-IDF", "Word2Vec"],
  },
  {
    category: "tech" as const,
    role: "Data Analyst Intern",
    company: "Culture Goes Europe e.V.",
    location: "📍Erfurt, Germany",
    link: "https://www.cge-erfurt.org/",
    period: "Dec 2023 – Jan 2024",
    description: [
      "Conducted data analysis in R to support project proposal aiding 1,500+ politically persecuted activists and educators",
      "Collected data and teaching resources to enhance adult education on European Green Deal",
      "Developed and published Notion website for EU-funded multi-million-euro project"
    ],
    tags: ["R", "Notion", "Data Visualisation"],
  },
  {
    category: "tech" as const,
    role: "Frontend Developer",
    company: "Irish Student Managed Fund",
    location: "📍 Virtual",
    link: "https://www.ismf.ie/",
    period: "Sep 2025 – Dec 2025",
    description: [
      "Contributed to engineering the first public-facing website using React and TypeScript",
      "Architected core UI/UX components using modern React frameworks, as well as page routing and interactive elements under an Agile system",
      "Automated reports uploading workflows using Zapier and Git workflows"
    ],
    tags: ["React", "Typescript", "Zapier", "Git", "Tailwind CSS"],
  },
  {
    category: "finance" as const,
    role: "Summer Analyst",
    company: "Citibank",
    location: "📍Dublin, Ireland",
    link: "https://www.citi.com/",
    period: "July 2024 – Sep 2024",
    description: ["Markets and Banking Operations"],
    tags: ["PowerPoint", "Excel", "Word"],
  },
  {
    category: "finance" as const,
    role: "Senior Investment Analyst",
    company: "Trinity Student Managed Fund",
    location: "📍Dublin, Ireland",
    link: "https://www.linkedin.com/company/trinity-smf/",
    period: "Oct 2022 – April 2024",
    description: ["€700k~ AUM"],
    tags: ["DCF Modelling", "Equity Research", "Relative Valuation"],
  },
  {
    category: "finance" as const,
    role: "Strategy Consultant",
    location: "📍Sydney, Australia",
    company: "180 Degrees Consulting",
    period: "Mar 2024 – May 2024",
    description: ["Conducted UK market research for an Australian homelessness charity"],
    tags: ["Market Research", "Excel", "PowerPoint"],
  }
];

const ExperienceSection = () => {
  const [filter, setFilter] = useState<Category>("tech");

  const filtered = filter === "all" ? experiences : experiences.filter((e) => e.category === filter);

  const buttons: { label: string; value: Category; icon: React.ReactNode }[] = [
    { label: "Tech / Data", value: "tech", icon: <Code size={14} /> },
    { label: "Finance", value: "finance", icon: <TrendingUp size={14} /> },
    { label: "All", value: "all", icon: <Briefcase size={14} /> },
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
                    <a href={exp.link} target= "_blank" className="transition-colors hover:text-white hover:underline" >
                      <p className="text-sm font-semibold text-primary transition-colors hover:text-white hover:underline">{exp.company}</p>
                    </a>

                    <p className="text-sm text-secondary-foreground mt-2"><strong>{exp.location}</strong></p>
                  </div>
                  <span className="font-mono text-s text-primary">
                    {exp.period}
                  </span>
                </div>
                <ul className="text-sm text-secondary-foreground mb-4 list-disc list-inside space-y-1">
                  {exp.description.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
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
