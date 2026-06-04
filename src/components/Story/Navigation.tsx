import { motion } from 'framer-motion';

interface NavigationProps {
  currentScene: number;
  totalScenes: number;
  onPrev: () => void;
  onNext: () => void;
  onBackToHome: () => void;
}

export default function Navigation({
  currentScene,
  totalScenes,
  onPrev,
  onNext,
  onBackToHome,
}: NavigationProps) {
  return (
    <div className="fixed top-0 left-0 right-0 p-4 md:p-6 z-50">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBackToHome}
          className="pixel-border rounded-lg px-4 py-2 bg-white/80 backdrop-blur-sm flex items-center gap-2"
        >
          <svg className="w-5 h-5 text-brown" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10 18l-8-8 8-8M18 10H2"/>
          </svg>
          <span className="pixel-text text-xs text-brown">返回</span>
        </motion.button>
        
        <div className="flex items-center gap-2">
          {[...Array(totalScenes)].map((_, index) => (
            <motion.div
              key={index}
              className={`w-3 h-3 rounded-full ${
                index < currentScene
                  ? 'bg-gold'
                  : index === currentScene
                  ? 'bg-brown'
                  : 'bg-brown/30'
              }`}
              animate={{ scale: index === currentScene ? 1.2 : 1 }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
        
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onPrev}
            disabled={currentScene === 0}
            className={`pixel-border rounded-lg px-4 py-2 flex items-center gap-2 ${
              currentScene === 0
                ? 'bg-gray-200/50 cursor-not-allowed'
                : 'bg-white/80 backdrop-blur-sm'
            }`}
          >
            <svg className={`w-5 h-5 ${currentScene === 0 ? 'text-gray-400' : 'text-brown'}`} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 10l-5 5-5-5M19 10H1"/>
            </svg>
            <span className={`pixel-text text-xs ${currentScene === 0 ? 'text-gray-400' : 'text-brown'}`}>上一页</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            disabled={currentScene === totalScenes - 1}
            className={`pixel-border rounded-lg px-4 py-2 flex items-center gap-2 ${
              currentScene === totalScenes - 1
                ? 'bg-gray-200/50 cursor-not-allowed'
                : 'bg-white/80 backdrop-blur-sm'
            }`}
          >
            <span className={`pixel-text text-xs ${currentScene === totalScenes - 1 ? 'text-gray-400' : 'text-brown'}`}>下一页</span>
            <svg className={`w-5 h-5 ${currentScene === totalScenes - 1 ? 'text-gray-400' : 'text-brown'}`} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 10l5-5 5 5M1 10h18"/>
            </svg>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
