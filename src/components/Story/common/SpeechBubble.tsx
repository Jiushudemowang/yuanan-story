import { motion } from 'framer-motion';

interface SpeechBubbleProps {
  text: string;
  x: string;
  y: string;
  delay?: number;
}

export default function SpeechBubble({ text, x, y, delay = 0 }: SpeechBubbleProps) {
  return (
    <motion.div
      className="absolute z-20"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0.7, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: 'easeOut' }}
    >
      <div className="relative bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-xl pixel-border shadow-lg">
        <p className="pixel-text text-xs text-brown leading-relaxed whitespace-nowrap">{text}</p>
        <div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0"
          style={{
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: '10px solid white',
            filter: 'drop-shadow(0 2px 0 #8B7355)',
          }}
        />
      </div>
    </motion.div>
  );
}
