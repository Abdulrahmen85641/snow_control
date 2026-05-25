import { motion } from 'framer-motion';
import ParticleCanvas from './ParticleCanvas';

interface HeroSectionProps {
  label?: string;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
}

export default function HeroSection({ label, title, subtitle, icon }: HeroSectionProps) {
  const today = new Date();
  const dateStr = label || today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <section className="relative w-full h-[220px] sm:h-[280px] lg:h-[320px] overflow-hidden bg-white">
      <ParticleCanvas />
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xs font-medium tracking-widest text-[#6B6B6B] uppercase flex items-center gap-2"
        >
          {icon}
          {dateStr}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
          className="mt-3 text-3xl sm:text-[3rem] lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight text-[#121212]"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.4 }}
          className="mt-3 sm:mt-4 text-base sm:text-lg lg:text-xl text-[#6B6B6B] max-w-xl"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
