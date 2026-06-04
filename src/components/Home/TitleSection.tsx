import { motion } from 'framer-motion';

export default function TitleSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      className="text-center py-16 px-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative inline-block"
      >
        <h1 className="pixel-text text-4xl md:text-6xl lg:text-7xl text-brown tracking-wider">
          愿安
        </h1>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-4 -right-4 w-12 h-12 md:w-16 md:h-16"
        >
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <path
              d="M32 8c-8 12-20 12-28 24 8-4 14-4 20 4 4-12 14-12 20-4-8-12-20-12-28-24z"
              fill="#FFE4E1"
              stroke="#8B7355"
              strokeWidth="2"
            />
            <path
              d="M32 16c-4 8-12 8-16 16 4-2 8-2 12 2 2-8 8-8 12-2-4-8-12-8-16-16z"
              fill="#E0F7FA"
              stroke="#8B7355"
              strokeWidth="2"
            />
          </svg>
        </motion.div>
      </motion.div>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="hand-text text-xl md:text-2xl text-brown/80 mt-4"
      >
        一个关于救赎与成长的故事
      </motion.p>
    </motion.div>
  );
}
