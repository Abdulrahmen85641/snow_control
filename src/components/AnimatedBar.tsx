import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface AnimatedBarProps {
  percentage: number;
  height?: number;
  color?: string;
  gradient?: boolean;
  delay?: number;
  showLabel?: boolean;
  label?: string;
  trackColor?: string;
}

export default function AnimatedBar({
  percentage,
  height = 12,
  color = '#006D62',
  gradient = true,
  delay = 0,
  showLabel = true,
  label,
  trackColor = '#F0F0F0',
}: AnimatedBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const barColor = gradient
    ? `linear-gradient(90deg, #006D62 0%, #8DB0A4 100%)`
    : color;

  return (
    <div ref={ref} className="w-full">
      <div
        className="w-full rounded-full overflow-hidden"
        style={{ height, backgroundColor: trackColor }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: barColor }}
          initial={{ width: 0 }}
          animate={isVisible ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1], delay: delay / 1000 }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between items-center mt-1">
          {label && (
            <span className="text-[11px] font-medium tracking-wider uppercase text-[#6B6B6B]">
              {label}
            </span>
          )}
          <motion.span
            className="text-xs font-mono text-[#6B6B6B] ml-auto"
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: delay / 1000 + 0.5 }}
          >
            {Math.round(percentage)}%
          </motion.span>
        </div>
      )}
    </div>
  );
}
