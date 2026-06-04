import { motion } from 'framer-motion';

export default function WallPainting() {
  return (
    <motion.svg
      viewBox="0 0 90 110"
      className="w-full h-full"
      animate={{ rotate: [0, 0.3, -0.3, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
    >
      <rect x="5" y="5" width="80" height="100" fill="#FDF6E3" stroke="#8B7355" strokeWidth="2.5" rx="2" />
      {/* 画框内 */}
      <rect x="12" y="12" width="66" height="86" fill="#E0F7FA" opacity="0.25" />
      {/* 远山 */}
      <path d="M12 75 L32 48 L52 62 L78 38 L78 98 L12 98Z" fill="#FFE4E1" opacity="0.45" stroke="#8B7355" strokeWidth="1" />
      {/* 太阳 */}
      <motion.circle
        cx="62" cy="28" r="9"
        fill="#FFE4B5" opacity="0.6" stroke="#8B7355" strokeWidth="1"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* 飞鸟 */}
      <motion.path
        d="M28 32 Q31 27 34 32"
        stroke="#8B7355" strokeWidth="1" fill="none" opacity="0.45"
        animate={{ x: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M38 26 Q41 21 44 26"
        stroke="#8B7355" strokeWidth="1" fill="none" opacity="0.35"
        animate={{ x: [0, 4, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}
