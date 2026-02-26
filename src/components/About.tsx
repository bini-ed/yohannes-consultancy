import { motion } from "framer-motion";

const stats = [
  { value: "260+", label: "Projects Completed" },
  { value: "6+", label: "Countries Served" },
  { value: "ISO", label: "Certified Company" },
  { value: "20+", label: "Years Experience" },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-navy-gradient">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="h-0.5 w-12 bg-accent mb-6" />
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground mb-6">
              About Yohannes
            </h2>
            <p className="text-primary-foreground/70 text-lg leading-relaxed mb-6">
              Our multidisciplinary team encompasses architects, urban planners, structural engineers, and specialists across various fields, bringing diverse experience from both private and public sectors.
            </p>
            <p className="text-primary-foreground/60 leading-relaxed mb-10">
              As an ISO certified company, we have successfully completed over 260 projects, working with governmental institutions, universities, and private enterprises across Ethiopia, Egypt, Sudan, Somaliland, Dubai, and the USA.
            </p>
            <a
              href="#contact"
              className="inline-block px-8 py-4 border border-gold/40 text-gold font-semibold text-sm uppercase tracking-widest rounded-sm hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            >
              Work With Us
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                className="border-l-2 border-accent/40 hover:border-accent pl-6 py-4 transition-colors duration-300 cursor-default"
              >
                <div className="text-4xl md:text-5xl font-serif font-bold text-gradient-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/60 text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
