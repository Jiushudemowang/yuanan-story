import { motion } from 'framer-motion';
import TitleSection from '../components/Home/TitleSection';
import IntroSection from '../components/Home/IntroSection';
import StartButton from '../components/Home/StartButton';

interface HomePageProps {
  onStart: () => void;
}

export default function HomePage({ onStart }: HomePageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen bg-gradient-to-b from-cream via-pink/20 to-blue/20 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          >
            <svg
              className="w-8 h-8"
              viewBox="0 0 32 32"
            >
              <path
                d="M16 4 L18 10 L24 10 L19 14 L21 20 L16 16 L11 20 L13 14 L8 10 L14 10 Z"
                fill="#FFE4E1"
                stroke="#8B7355"
                strokeWidth="1"
              />
            </svg>
          </motion.div>
        ))}
        
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${15 + Math.random() * 70}%`,
              top: `${20 + Math.random() * 70}%`,
            }}
            animate={{
              rotate: [0, 360],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <svg className="w-12 h-12" viewBox="0 0 48 48">
              <circle cx="24" cy="24" r="20" fill="#E0F7FA" stroke="#8B7355" strokeWidth="1" />
              <circle cx="24" cy="24" r="8" fill="#FFE4E1" />
            </svg>
          </motion.div>
        ))}
      </div>
      
      <div className="relative z-10">
        <TitleSection />
        
        <IntroSection />
        
        <div className="flex justify-center">
          <StartButton onClick={onStart} />
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-center mt-12 pb-8"
        >
          <p className="hand-text text-lg text-brown/60">
            愿每一个灵魂都能被温柔以待
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
