import { motion } from 'framer-motion';

interface WallClockProps {
  animateHands?: boolean;
}

export default function WallClock({ animateHands = true }: WallClockProps) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      className="w-full h-full"
      animate={{ rotate: [0, 0.8, -0.8, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <circle cx="32" cy="32" r="28" fill="#FDF6E3" stroke="#8B7355" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="3" fill="#8B7355" />
      {/* 刻度 */}
      {[0, 3, 6, 9].map((h) => {
        const a = (h * 30 - 90) * (Math.PI / 180);
        return (
          <line
            key={h}
            x1={32 + 22 * Math.cos(a)} y1={32 + 22 * Math.sin(a)}
            x2={32 + 26 * Math.cos(a)} y2={32 + 26 * Math.sin(a)}
            stroke="#8B7355" strokeWidth="2"
          />
        );
      })}
      {/* 时针 */}
      {animateHands ? (
        <motion.line
          x1="32" y1="32" x2="32" y2="18"
          stroke="#8B7355" strokeWidth="2.2" strokeLinecap="round"
          animate={{ rotate: [0, 6, 0] }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '32px 32px' }}
        />
      ) : (
        <line x1="32" y1="32" x2="32" y2="18" stroke="#8B7355" strokeWidth="2.2" strokeLinecap="round" />
      )}
      {/* 分针 */}
      {animateHands ? (
        <motion.line
          x1="32" y1="32" x2="42" y2="32"
          stroke="#8B7355" strokeWidth="1.8" strokeLinecap="round"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '32px 32px' }}
        />
      ) : (
        <line x1="32" y1="32" x2="42" y2="32" stroke="#8B7355" strokeWidth="1.8" strokeLinecap="round" />
      )}
    </motion.svg>
  );
}
