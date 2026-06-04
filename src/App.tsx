import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import GamePage from './pages/GamePage';

type Page = 'home' | 'game';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [playMusic, setPlayMusic] = useState(false);

  const handleStart = () => {
    setPlayMusic(true);
    setCurrentPage('game');
  };

  const handleBackToHome = () => {
    setPlayMusic(false);
    setCurrentPage('home');
  };

  return (
    <AnimatePresence mode="wait">
      {currentPage === 'home' ? (
        <motion.div
          key="home"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <HomePage onStart={handleStart} />
        </motion.div>
      ) : (
        <motion.div
          key="game"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <GamePage onBack={handleBackToHome} playMusic={playMusic} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
