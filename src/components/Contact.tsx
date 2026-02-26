import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-navy-gradient">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="h-0.5 w-12 bg-accent mb-6" />
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground mb-6">
              Let's Talk
            </h2>
            <p className="text-primary-foreground/70 text-lg leading-relaxed mb-10">
              Ready to transform your organization? Reach out and let's discuss how we can help you achieve your goals.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-accent" />
                <span className="text-primary-foreground/80">info@yohannesconsulting.com</span>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-accent" />
                <span className="text-primary-foreground/80">+251-11-662-7628</span>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="w-5 h-5 text-accent" />
                <span className="text-primary-foreground/80">Addis Ababa, Ethiopia</span>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="First Name"
                className="w-full bg-primary-foreground/5 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/30 px-5 py-4 rounded-sm focus:outline-none focus:border-accent transition-colors"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="w-full bg-primary-foreground/5 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/30 px-5 py-4 rounded-sm focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-primary-foreground/5 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/30 px-5 py-4 rounded-sm focus:outline-none focus:border-accent transition-colors"
            />
            <textarea
              placeholder="Tell us about your project..."
              rows={5}
              className="w-full bg-primary-foreground/5 border border-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/30 px-5 py-4 rounded-sm focus:outline-none focus:border-accent transition-colors resize-none"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-10 py-4 bg-accent text-accent-foreground font-semibold text-sm uppercase tracking-widest rounded-sm hover:bg-gold-light transition-colors duration-300"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
