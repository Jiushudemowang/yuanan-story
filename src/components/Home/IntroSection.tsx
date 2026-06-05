import { motion } from 'framer-motion';

export default function IntroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="max-w-3xl mx-auto px-4 mb-12"
    >
      <div className="bg-white/60 backdrop-blur-sm pixel-border rounded-lg p-8 md:p-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="relative"
        >
          <svg className="absolute -left-4 -top-4 w-20 h-20 opacity-60" viewBox="0 0 80 80">
            <rect x="10" y="10" width="60" height="60" fill="#FDF6E3" stroke="#8B7355" strokeWidth="3" rx="4"/>
            <path d="M25 35 Q40 25 55 35 Q40 45 25 35" fill="#FFE4E1" stroke="#8B7355" strokeWidth="2"/>
            <path d="M25 45 Q40 35 55 45" stroke="#8B7355" strokeWidth="2"/>
            <circle cx="40" cy="55" r="8" fill="#E0F7FA" stroke="#8B7355" strokeWidth="2"/>
          </svg>
          
          <p className="hand-text text-lg md:text-xl text-brown/80 leading-relaxed pl-8">
            暑假期间，"我"接到了一个特别的任务——帮助一位看似"心理脆弱"的艺术生女生。
            她想学好文化课，却因教育资源匮乏而倍感无助。
            于是，一段关于数学、绘画、救赎与成长的故事，在两个灵魂之间悄然展开...
          </p>
          
          <svg className="absolute -right-4 -bottom-4 w-24 h-24 opacity-60" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="#E0F7FA" stroke="#8B7355" strokeWidth="3"/>
            <path d="M30 50 Q50 30 70 50" stroke="#8B7355" strokeWidth="2" fill="none"/>
            <path d="M30 50 Q50 70 70 50" stroke="#8B7355" strokeWidth="2" fill="none"/>
            <circle cx="50" cy="50" r="15" fill="#FFE4E1"/>
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
}
