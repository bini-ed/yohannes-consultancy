import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.7, 0.95]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-start overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        <img
          src={heroBg}
          alt="Yohannes Consulting corporate office"
          className="w-full h-full object-cover"
          loading="eager"
        />
      </motion.div>
      <motion.div className="absolute inset-0 hero-overlay" style={{ opacity: overlayOpacity }} />

      {/* Content */}
      <motion.div className="relative z-10 container mx-auto px-6 pt-20" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "4rem" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-0.5 bg-accent mb-8"
          />
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-primary-foreground leading-tight mb-6">
            Exceptional Design
            <br />
            <span className="text-gradient-gold">& Engineering</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/70 max-w-xl mb-10 font-light leading-relaxed">
            Architecture, urban planning, and engineering solutions across Ethiopia and beyond — over 260 projects delivered with excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.a
              href="#services"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(40 70% 50% / 0.3)" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 bg-accent text-accent-foreground font-semibold text-sm uppercase tracking-widest rounded-sm hover:bg-gold-light transition-colors duration-300 text-center"
            >
              Our Services
            </motion.a>
            <motion.a
              href="#about"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 border border-primary-foreground/30 text-primary-foreground font-semibold text-sm uppercase tracking-widest rounded-sm hover:border-gold hover:text-gold transition-colors duration-300 text-center"
            >
              Learn More
            </motion.a>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-6 flex items-center gap-3"
        >
          <div className="w-px h-12 bg-gold/50" />
          <span className="text-primary-foreground/50 text-xs uppercase tracking-[0.2em]">
            Scroll to explore
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
