import { motion } from "framer-motion";
import { Trophy, Languages, Clapperboard } from "lucide-react";

const achievements = [
  {
    icon: <Trophy size={20} />,
    title: "Karate Black Belt and National Medallist",
    description: "Achieved 1st degree black belt in Kenpo karate and won multiple medals and trophies in national competitions",
    isImage: false,
  },
  {
    icon: <Clapperboard size={20} />,
    title: "Social Media Content Creation",
    description: "TikTok, Instagram, Rednote and Douyin.\n Total 250k+ views and 20k+ engagement count in under 3 months",
    isImage: false,
  },
  {
    icon: <Languages size={20} />,
    title: "Proficiency in 5 Languages",
    description: "English, Mandarin, German, Japanese, Russian.\n Adding Arabic soon",
    isImage: false,
  },
  {
    icon: <img
      src="/hackeurope-logo.png"
      alt="HackEurope Logo"
      className="w-full h-full object-cover"
    />,
    title: "HackEurope",
    description: `Founding Team for Europe's largest student hackathon.\n 3 cities, 1,000 participants, €250k prize pot`,
    isImage: true,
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
            <span className="text-gradient">Side Quests</span>
          </h2>
          <p className="text-muted-foreground mb-12"> Some non-work, non-academic accomplishments</p>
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
                <div className={`shrink-0 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors overflow-hidden flex items-center justify-center
                  ${item.isImage ? "w-10 h-10" : "p-2"}`}
                >
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{item.description}</p>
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