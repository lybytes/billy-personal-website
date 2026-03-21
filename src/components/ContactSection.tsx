import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Twitter, FileText } from "lucide-react";

const links = [
  { icon: <Mail size={20} />, label: "Email", href: "lybi@tcd.ie", value: "lybi@tcd.ie" },
  { icon: <Linkedin size={20} />, label: "LinkedIn", href: "https://www.linkedin.com/in/billyly2225/", value: "in/billyly2225/" },
  { icon: <Github size={20} />, label: "GitHub", href: "https://github.com/lybytes", value: "@lybytes" },
  { icon: <FileText size={20} />, label: "Resume", href: "https://drive.google.com/file/d/1OBkasUuXhohkGYrGbchNOjH5w0Ko6qNb/view?usp=sharing", value: "Download CV" },
];

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="text-gradient">Get in Touch</span>
          </h2>
          <p className="text-muted-foreground mb-12">
            Always open to interesting conversations and opportunities.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              className="glass rounded-xl p-5 flex items-center gap-4 hover:border-primary/40 transition-all duration-200 group"
            >
              <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                {link.icon}
              </div>
              <div className="text-left">
                <p className="text-sm font-medium">{link.label}</p>
                <p className="text-xs text-muted-foreground">{link.value}</p>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-sm text-muted-foreground"
        >
        </motion.p>
      </div>
    </section>
  );
};

export default ContactSection;
