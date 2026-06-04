import { motion } from 'framer-motion';

interface SunbeamsProps {
  count?: number;
  baseColor?: string;
  opacity?: number;
}

export default function Sunbeams({ count = 5, baseColor = '255,228,225', opacity = 0.1 }: SunbeamsProps) {
  return (
    <>
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: `${2 + i * 7}%`,
            top: '-10%',
            width: 50 + i * 18,
            height: '140%',
            background: `linear-gradient(${140 + i * 5}deg, rgba(${baseColor},${opacity + i * 0.03}) 0%, transparent 55%)`,
            transformOrigin: 'top left',
          }}
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 5 + i, repeat: Infinity, delay: i * 0.4 }}
        />
      ))}
    </>
  );
}
