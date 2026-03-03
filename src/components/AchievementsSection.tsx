import { motion } from "framer-motion";
import { Trophy, Rocket, Star, Zap } from "lucide-react";

const achievements = [
  {
    icon: <Trophy size={20} />,
    title: "Hackathon Winner",
    description: "Won 1st place at University Hackathon 2024 — built a real-time collaborative coding platform in 24 hours.",
  },
  {
    icon: <Rocket size={20} />,
    title: "Startup Weekend",
    description: "Led a team of 5 to build and pitch a fintech MVP. Placed top 3 out of 20 teams.",
  },
  {
    icon: <Star size={20} />,
    title: "Open Source Contributor",
    description: "Contributed to popular open-source projects with 50+ merged PRs across various repositories.",
  },
  {
    icon: <Zap size={20} />,
    title: "Marathon Finisher",
    description: "Completed my first marathon in 4:12. Proof that debugging endurance translates to running endurance.",
  },
];

const AchievementsSection = () => {
  return (
    <section id="achievements" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient">Side Quests & Achievements</span>
          </h2>
          <p className="text-muted-foreground mb-12">The fun stuff outside the 9-to-5</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="glass rounded-xl p-6 group hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0 group-hover:bg-primary/20 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
