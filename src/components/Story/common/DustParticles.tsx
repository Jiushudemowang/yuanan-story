import { motion } from 'framer-motion';

interface DustParticlesProps {
  count?: number;
  color?: string;
  altColor?: string;
}

export default function DustParticles({
  count = 14,
  color = '#D4AF37',
  altColor = '#FFE4B5',
}: DustParticlesProps) {
  return (
    <>
      {[...Array(count)].map((_, i) => {
        const size = 2 + (i % 3);
        const left = 10 + ((i * 7) % 80);
        const top = 10 + ((i * 13) % 60);
        return (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: size,
              height: size,
              left: `${left}%`,
              top: `${top}%`,
              backgroundColor: i % 2 === 0 ? color : altColor,
            }}
            animate={{
              y: [0, -25 - (i % 5) * 8, 0],
              x: [0, ((i % 3) - 1) * 15, 0],
              opacity: [0, 0.5 + (i % 3) * 0.15, 0],
            }}
            transition={{
              duration: 4 + (i % 4),
              repeat: Infinity,
              delay: i * 0.6,
              ease: 'easeInOut',
            }}
          />
        );
      })}
    </>
  );
}
