import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface AnimatedRingProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  centerContent?: React.ReactNode;
  delay?: number;
}

export default function AnimatedRing({
  percentage,
  size = 120,
  strokeWidth = 8,
  color = '#006D62',
  trackColor = '#F0F0F0',
  centerContent,
  delay = 0,
}: AnimatedRingProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<SVGSVGElement>(null);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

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

  return (
    <svg ref={ref} width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={trackColor}
        strokeWidth={strokeWidth}
      />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={isVisible ? { strokeDashoffset: offset } : {}}
        transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: delay / 1000 }}
      />
      {centerContent && (
        <foreignObject x={strokeWidth} y={strokeWidth} width={size - strokeWidth * 2} height={size - strokeWidth * 2}>
          <div className="flex items-center justify-center w-full h-full transform rotate-90">
            {centerContent}
          </div>
        </foreignObject>
      )}
    </svg>
  );
}
