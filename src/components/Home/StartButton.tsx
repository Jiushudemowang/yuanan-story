import { motion } from 'framer-motion';

interface StartButtonProps {
  onClick: () => void;
}

export default function StartButton({ onClick }: StartButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 1.2 }}
      whileHover={{ scale: 1.05, boxShadow: '0 8px 25px rgba(139, 115, 85, 0.3)' }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group relative px-12 py-4 bg-gradient-to-r from-pink via-purple/50 to-blue rounded-lg pixel-border cursor-pointer"
    >
      <span className="pixel-text text-sm md:text-base text-white relative z-10">
        开始阅读
      </span>
      
      <motion.div
        animate={{ x: ['0%', '100%'] }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
      />
      
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="absolute right-4 top-1/2 -translate-y-1/2"
      >
        <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </motion.div>
    </motion.button>
  );
}
