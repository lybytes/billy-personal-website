import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const educationData = [
    {
    period: "Sep 2025 - Aug 2026",
    degree: "MSc Data Science",
    institution: "London School of Economics and Political Science",
    location: "London, United Kingdom",
    description: `Data Anlysis and Statistical Methods, Machine Learning and Data Mining, Managing and Visualising Data,
      Reinforcement Learning, Deep Learning, Distributed Computing for Big Data`,
    results: "Currently Attending",
    highlights: ["Strand Residency Programme", "Department of Statistics Student Spotlight"],
  },
  {
    period: "Sep 2021 - May 2025",
    degree: "BA Management Science and Information Systems Studies (MSISS)",
    institution: "Trinity College Dublin",
    location: "Dublin, Ireland",
    description:  `Probability and Statistics, Data Analytics, Time Series Modelling, Multivariate Linear Analysis, Stochastic Models, 
    Linear Algebra, Management Science, Data Structures and Algorithms, Economics, Finance, Derivatives`,
    results: "First Class Honours (I)",
    highlights: ["Ranked Top 5 in Cohort", "Rank 1 in Foundation Scholarship Exams", "Rank 3 in Kaggle Forecasting Competition ",
       "Entrance Exhibition Award", "Laidlaw Scholarship", "2x Book Prizes"],
  },
  {
    period: "Feb 2024 - June 2024",
    degree: "Exchange Semester - Data Science and Commerce",
    institution: "University of Sydney",
    location: "Sydney, Australia",
    description:  `Data Science, Big Data and Data Variety, Digital Business Management, Strategic Management, Project Analytics`,
    results: "Distinction",
    highlights: [],
  },
  {
    period: "Sep 2019 – July 2021", 
    degree: "Irish Leaving Certificate",
    institution: "The Institute of Education",
    location: "Dublin, Ireland",
    description: "Subjects: English, Irish, Mathematics, Biology, Physics, German, Accounting, Business Studies",
    results: "625/625 (Maximum)",
    highlights: ["Scored 99th percentile nationwide ", "IoE Results Day Award", "Chess Club"],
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
                  <span className="font-mono text-s text-primary">{item.period}</span>
                  <h3 className="text-lg font-semibold mt-1 flex items-center gap-2">
                    <GraduationCap size={18} className="text-primary" />
                    {item.degree}
                  </h3>
                  <p className="text-sm text-secondary-foreground mt-2"><strong>{item.institution}</strong></p>
                  <p className="text-sm text-secondary-foreground mt-2">📍{item.location} </p>
                  <p className="text-sm text-secondary-foreground mt-3">Grade: <strong>{item.results}</strong></p>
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
