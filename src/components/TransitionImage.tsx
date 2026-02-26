import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface TransitionImageProps {
  src: string;
  alt: string;
  quote?: string;
  author?: string;
}

const TransitionImage = ({ src, alt, quote, author }: TransitionImageProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.05]);
  const clipProgress = useTransform(scrollYProgress, [0, 0.3], [100, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.2, 0.45, 0.7, 0.9], [0, 1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0.2, 0.45], [40, 0]);

  return (
    <div ref={ref} className="relative h-[50vh] md:h-[60vh] overflow-hidden">
      {/* Clip reveal mask */}
      <motion.div
        className="absolute inset-0"
        style={{
          clipPath: useTransform(clipProgress, (v) => `inset(0 0 ${v}% 0)`),
        }}
      >
        <motion.img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          style={{ y, scale }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-[hsl(var(--navy-deep)/0.6)]" />
      </motion.div>

      {/* Quote overlay */}
      {quote && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center z-10 px-6"
          style={{ opacity: textOpacity, y: textY }}
        >
          <div className="text-center max-w-2xl">
            <div className="h-0.5 w-12 bg-accent mx-auto mb-6" />
            <p className="text-xl md:text-2xl font-serif italic text-primary-foreground/90 leading-relaxed">
              "{quote}"
            </p>
            {author && (
              <span className="mt-4 block text-sm uppercase tracking-widest text-accent">
                — {author}
              </span>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default TransitionImage;
