import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, MouseEvent } from "react";
import { TrendingUp, Shield, Users, BarChart3, Globe, Lightbulb, LucideIcon } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Architectural Design",
    description: "Comprehensive architectural design services including 3D rendering, animation, and detailed engineering for residential, commercial, and institutional projects.",
  },
  {
    icon: Shield,
    title: "Engineering Services",
    description: "Structural, electrical, mechanical, and sanitary engineering with specifications and bill of quantities for complete project delivery.",
  },
  {
    icon: Users,
    title: "Urban & Regional Planning",
    description: "Master planning, urban development, town planning, structure planning, and integrated development planning across urban and rural areas.",
  },
  {
    icon: BarChart3,
    title: "Construction Management",
    description: "Project supervision, contract administration, tender document preparation, and construction management with quality assurance throughout the project lifecycle.",
  },
  {
    icon: Globe,
    title: "Infrastructure Development",
    description: "Geotechnical engineering, infrastructure development, environmental studies, and landscape design for comprehensive project solutions.",
  },
  {
    icon: Lightbulb,
    title: "Specialized Services",
    description: "Historical building renovation, interior design, cadaster preparation, base mapping, land registration, and GIS services with IT support.",
  },
];

const TiltServiceCard = ({ service, index }: { service: { icon: LucideIcon; title: string; description: string }; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 250, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 250, damping: 25 });

  const handleMouseMove = (e: MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="[perspective:800px]"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group p-8 rounded-sm border border-border bg-card hover:border-accent/50 hover:shadow-[0_20px_40px_-15px_hsl(40_70%_50%/0.15)] transition-all duration-500"
      >
        <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-500">
          <Icon className="w-6 h-6 text-accent group-hover:rotate-6 transition-transform duration-500" />
        </div>
        <h3 className="text-xl font-serif font-semibold text-card-foreground mb-3 group-hover:text-accent transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {service.description}
        </p>
        <div className="mt-4 h-0.5 w-0 bg-accent group-hover:w-12 transition-all duration-500" />
      </motion.div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-background">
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
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive consulting services delivered with commitment to quality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <TiltServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
