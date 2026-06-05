import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getDialogueById, Dialogue } from '../data/dialogueData';
import Scene1 from '../components/Story/Scene1';
import Scene2 from '../components/Story/Scene2';
import Scene3 from '../components/Story/Scene3';
import Scene4 from '../components/Story/Scene4';
import Scene5 from '../components/Story/Scene5';
import Scene6 from '../components/Story/Scene6';
import Scene7 from '../components/Story/Scene7';
import Scene8 from '../components/Story/Scene8';
import Scene9 from '../components/Story/Scene9';
import AudioPlayer from '../components/AudioPlayer';

interface GamePageProps {
  onBack: () => void;
  playMusic?: boolean;
}

const scenes = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6, Scene7, Scene8, Scene9];

const avatarColors: Record<string, string> = {
  me: '#E0F7FA',
  yuanan: '#FFE4E1',
  friend: '#FDF6E3',
  narrator: '#E6E6FA',
};

const avatarIcons: Record<string, string> = {
  me: '👨',
  yuanan: '👧',
  friend: '🧑',
  narrator: '📖',
};

export default function GamePage({ onBack, playMusic = false }: GamePageProps) {
  const [currentDialogueId, setCurrentDialogueId] = useState<string>('intro_1');
  const [currentDialogue, setCurrentDialogue] = useState<Dialogue | null>(null);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [showChoices, setShowChoices] = useState(false);
  const [currentScene, setCurrentScene] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  // 强制加载初始对话（组件挂载时执行一次）
  useEffect(() => {
    const dialogue = getDialogueById(currentDialogueId);
    if (dialogue) {
      setCurrentDialogue(dialogue);
      setCurrentScene(dialogue.scene - 1);
      setDisplayedText('');
      setIsTyping(true);
      setShowChoices(false);
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    const dialogue = getDialogueById(currentDialogueId);
    if (dialogue) {
      setCurrentDialogue(dialogue);
      setCurrentScene(dialogue.scene - 1);
      setDisplayedText('');
      setIsTyping(true);
      setShowChoices(false);
    }
  }, [currentDialogueId]);

  useEffect(() => {
    if (!currentDialogue || !isTyping) return;

    const text = currentDialogue.text;
    let index = 0;

    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
        setIsTyping(false);
        setShowChoices(true);
      }
    }, 50);

    return () => clearInterval(timer);
  }, [currentDialogue, isTyping]);

  const handleContinue = useCallback((nextId: string) => {
    setHistory(prev => [...prev, currentDialogueId]);
    setCurrentDialogueId(nextId);
  }, [currentDialogueId]);

  const handleGoBack = useCallback(() => {
    if (history.length === 0) {
      onBack();
      return;
    }
    const prevId = history[history.length - 1];
    setHistory(prev => prev.slice(0, -1));
    setCurrentDialogueId(prevId);
  }, [history, onBack]);

  const handleSkip = () => {
    if (isTyping && currentDialogue) {
      setDisplayedText(currentDialogue.text);
      setIsTyping(false);
      setShowChoices(true);
    }
  };

  const CurrentSceneComponent = scenes[currentScene];

  // 数据未就绪时显示加载中，避免空白
  if (!isReady || !currentDialogue) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="relative min-h-screen overflow-hidden scene-canvas flex items-center justify-center"
      >
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-10 h-10 border-4 border-brown/30 border-t-brown rounded-full mx-auto mb-4"
          />
          <p className="pixel-text text-brown">故事加载中...</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative min-h-screen overflow-hidden scene-canvas"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScene}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 scene-canvas"
        >
          <CurrentSceneComponent />
        </motion.div>
      </AnimatePresence>

      <AudioPlayer src="./长岛的海.mp3" autoPlay={playMusic} />

      {/* 顶部返回按钮 */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onBack}
        className="fixed top-4 left-4 z-50 pixel-border rounded-lg px-4 py-2 bg-white/80 backdrop-blur-sm flex items-center gap-2 pointer-events-auto"
      >
        <svg className="w-5 h-5 text-brown" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10 18l-8-8 8-8M18 10H2"/>
        </svg>
        <span className="pixel-text text-xs text-brown">返回</span>
      </motion.button>

      <motion.div
        className="fixed bottom-0 left-0 right-0 p-4 md:p-6 pointer-events-auto"
        onClick={handleSkip}
      >
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative bg-white/95 backdrop-blur-sm pixel-border rounded-xl p-4 md:p-6"
          >
            {history.length > 0 && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleGoBack();
                }}
                className="absolute top-2 right-2 z-10 pixel-border rounded-md px-2 py-1 bg-cream/90 backdrop-blur-sm flex items-center gap-1 pointer-events-auto"
              >
                <svg className="w-3 h-3 text-brown" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 5l-5 5 5 5M3 10h12"/>
                </svg>
                <span className="pixel-text text-xs text-brown">上一步</span>
              </motion.button>
            )}
            {currentDialogue && (
              <>
                <div className="flex items-start gap-3 mb-3">
                  <motion.div
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                    style={{ backgroundColor: avatarColors[currentDialogue.avatar] }}
                  >
                    {avatarIcons[currentDialogue.avatar]}
                  </motion.div>
                  <div>
                    <h3 className="pixel-text text-sm text-brown">{currentDialogue.speaker}</h3>
                    <p className="hand-text text-lg md:text-xl text-brown/90 leading-relaxed mt-1 whitespace-pre-line">
                      {displayedText}
                      {isTyping && (
                        <motion.span
                          animate={{ opacity: [1, 0] }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                        >|</motion.span>
                      )}
                    </p>
                  </div>
                </div>

                <AnimatePresence>
                  {showChoices && currentDialogue.choices && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex flex-col gap-2 mt-4"
                    >
                      {currentDialogue.choices.map((choice, index) => (
                        <motion.button
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.02, x: 5 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleContinue(choice.next);
                          }}
                          className="w-full text-left px-4 py-3 bg-cream/80 hover:bg-pink/30 pixel-border rounded-lg transition-colors"
                        >
                          <span className="hand-text text-lg text-brown">{choice.text}</span>
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="fixed bottom-4 right-4 text-brown/40 z-50 pointer-events-auto"
      >
        <span className="pixel-text text-xs">点击跳过</span>
      </motion.div>
    </motion.div>
  );
}
