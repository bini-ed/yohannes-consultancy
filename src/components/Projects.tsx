import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, MouseEvent } from "react";
import projectGast from "@/assets/project-gast.jpg";
import projectAdigrat from "@/assets/project-adigrat.jpg";
import projectAastu from "@/assets/project-aastu.jpg";
import projectPsssa from "@/assets/project-psssa.jpg";
import projectAdama from "@/assets/project-adama.jpg";
import projectCyt from "@/assets/project-cyt.webp";

const projects = [
  {
    title: "GAST Resort and Amusement Park",
    category: "Hospitality",
    image: projectGast,
  },
  {
    title: "Adigrat University Administration Building",
    category: "Educational",
    image: projectAdigrat,
  },
  {
    title: "AASTU Research and Technology Center",
    category: "Educational",
    image: projectAastu,
  },
  {
    title: "Public Servants Social Security Agency HQ",
    category: "Office",
    image: projectPsssa,
  },
  {
    title: "Adama City Cultural Center",
    category: "Cultural",
    image: projectAdama,
  },
  {
    title: "Children and Youth Theatre",
    category: "Cultural",
    image: projectCyt,
  },
];

const TiltCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 200, damping: 20 });
  const glareX = useTransform(x, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(y, [-0.5, 0.5], [0, 100]);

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="[perspective:1200px]"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative overflow-hidden rounded-sm cursor-pointer shadow-md hover:shadow-[0_25px_50px_-12px_hsl(40_70%_50%/0.2)] transition-shadow duration-500"
      >
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
            loading="lazy"
          />
        </div>

        {/* 3D Glare overlay */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity duration-500"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([gx, gy]) =>
                `radial-gradient(circle at ${gx}% ${gy}%, hsl(40 70% 80% / 0.4), transparent 60%)`
            ),
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(220_55%_6%/0.9)] via-[hsl(220_55%_6%/0.2)] to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-500" />

        <div
          className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500"
          style={{ transform: "translateZ(30px)" }}
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-accent mb-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            {project.category}
          </span>
          <h3 className="text-lg font-serif font-semibold text-primary-foreground group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
          <div className="mt-3 h-[1px] w-0 bg-accent/50 group-hover:w-full transition-all duration-700 delay-100" />
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32 bg-background">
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
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg">
            A selection of our architectural works across Ethiopia and beyond.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <TiltCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
