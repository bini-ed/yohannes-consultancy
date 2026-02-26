import { motion } from "framer-motion";

const industries = [
  "Educational Institutions",
  "Government & Public Sector",
  "Commercial & Office Buildings",
  "Hospitality & Resorts",
  "Residential Complexes",
  "Cultural & Community Centers",
];

const Industries = () => {
  return (
    <section id="industries" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-16"
        >
          <div className="h-0.5 w-12 bg-accent mb-6" />
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Sectors We Serve
          </h2>
          <p className="text-muted-foreground text-lg">
            Exceptional design and engineering solutions across diverse sectors in Ethiopia and beyond.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-border">
          {industries.map((industry, index) => (
            <motion.div
              key={industry}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ backgroundColor: "hsl(210 15% 92% / 0.5)", transition: { duration: 0.3 } }}
              className="group border-b border-r border-border p-10 cursor-default relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-500" />
              <span className="relative text-xs text-accent font-semibold tracking-widest uppercase mb-4 block group-hover:translate-x-1 transition-transform duration-300">
                0{index + 1}
              </span>
              <h3 className="relative text-xl font-serif font-semibold text-foreground group-hover:text-accent group-hover:translate-x-1 transition-all duration-300">
                {industry}
              </h3>
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
