import { motion } from 'framer-motion';

export default function Plant() {
  return (
    <motion.svg
      viewBox="0 0 70 90"
      className="w-full h-full"
      animate={{ rotate: [0, 1.2, -1.2, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M18 62 L22 88 L48 88 L52 62Z" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" />
      <rect x="15" y="56" width="40" height="9" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" rx="2" />
      <motion.path
        d="M35 58 Q28 38 22 32 Q26 42 35 58"
        fill="#4A6741"
        stroke="#8B7355"
        strokeWidth="1.2"
        initial={{ d: 'M35 58 Q28 38 22 32 Q26 42 35 58' }}
        animate={{ d: ['M35 58 Q28 38 22 32 Q26 42 35 58', 'M35 58 Q26 36 20 30 Q26 42 35 58', 'M35 58 Q28 38 22 32 Q26 42 35 58'] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M35 58 Q42 35 48 28 Q44 40 35 58"
        fill="#4A6741"
        stroke="#8B7355"
        strokeWidth="1.2"
        initial={{ d: 'M35 58 Q42 35 48 28 Q44 40 35 58' }}
        animate={{ d: ['M35 58 Q42 35 48 28 Q44 40 35 58', 'M35 58 Q44 33 50 26 Q44 40 35 58', 'M35 58 Q42 35 48 28 Q44 40 35 58'] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M35 58 Q33 32 35 24 Q37 32 35 58"
        fill="#4A6741"
        stroke="#8B7355"
        strokeWidth="1.2"
        initial={{ d: 'M35 58 Q33 32 35 24 Q37 32 35 58' }}
        animate={{ d: ['M35 58 Q33 32 35 24 Q37 32 35 58', 'M35 58 Q32 30 34 22 Q37 32 35 58', 'M35 58 Q33 32 35 24 Q37 32 35 58'] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}
