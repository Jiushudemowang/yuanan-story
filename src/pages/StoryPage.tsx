import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { storyData } from '../data/storyData';
import Scene1 from '../components/Story/Scene1';
import Scene2 from '../components/Story/Scene2';
import Scene3 from '../components/Story/Scene3';
import Scene4 from '../components/Story/Scene4';
import Scene5 from '../components/Story/Scene5';
import Scene6 from '../components/Story/Scene6';
import Scene7 from '../components/Story/Scene7';
import Scene8 from '../components/Story/Scene8';
import TextOverlay from '../components/Story/TextOverlay';
import Navigation from '../components/Story/Navigation';

interface StoryPageProps {
  onBack: () => void;
}

const scenes = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8];

export default function StoryPage({ onBack }: StoryPageProps) {
  const [currentScene, setCurrentScene] = useState(0);
  const [currentLine, setCurrentLine] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentSceneData = storyData.scenes[currentScene];

  const handleNextLine = useCallback(() => {
    if (currentLine < currentSceneData.content.length - 1) {
      setCurrentLine(prev => prev + 1);
    } else {
      if (currentScene < storyData.scenes.length - 1) {
        setIsTransitioning(true);
        setTimeout(() => {
          setCurrentScene(prev => prev + 1);
          setCurrentLine(0);
          setIsTransitioning(false);
        }, 500);
      }
    }
  }, [currentLine, currentSceneData.content.length, currentScene]);

  const handlePrevScene = useCallback(() => {
    if (currentScene > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentScene(prev => prev - 1);
        setCurrentLine(0);
        setIsTransitioning(false);
      }, 500);
    }
  }, [currentScene]);

  const handleNextScene = useCallback(() => {
    if (currentScene < storyData.scenes.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentScene(prev => prev + 1);
        setCurrentLine(0);
        setIsTransitioning(false);
      }, 500);
    }
  }, [currentScene]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        handleNextLine();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrevScene();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleNextLine, handlePrevScene]);

  const handleClick = () => {
    if (!isTransitioning) {
      handleNextLine();
    }
  };

  const CurrentSceneComponent = scenes[currentScene];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-screen"
      onClick={handleClick}
    >
      <Navigation
        currentScene={currentScene}
        totalScenes={storyData.scenes.length}
        onPrev={handlePrevScene}
        onNext={handleNextScene}
        onBackToHome={onBack}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          <CurrentSceneComponent />
        </motion.div>
      </AnimatePresence>

      <TextOverlay content={currentSceneData.content} currentLine={currentLine} />

      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="fixed bottom-4 right-4 text-brown/40"
      >
        <span className="pixel-text text-xs">按空格或点击继续</span>
      </motion.div>
    </motion.div>
  );
}
