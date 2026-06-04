import { motion, AnimatePresence } from 'framer-motion';

interface TextOverlayProps {
  content: string[];
  currentLine: number;
}

export default function TextOverlay({ content, currentLine }: TextOverlayProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-6 md:p-10 bg-gradient-to-t from-black/60 to-transparent">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white/90 backdrop-blur-sm pixel-border rounded-lg p-6 md:p-8">
          <AnimatePresence mode="popLayout">
            {content.slice(0, currentLine + 1).map((line, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`hand-text text-lg md:text-xl ${
                  line === '' ? 'h-8' : ''
                } text-brown/90 leading-relaxed`}
              >
                {line || '\u00A0'}
              </motion.p>
            ))}
          </AnimatePresence>
          
          {currentLine < content.length - 1 && (
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex justify-end mt-4"
            >
              <span className="pixel-text text-xs text-brown/60">点击继续...</span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
