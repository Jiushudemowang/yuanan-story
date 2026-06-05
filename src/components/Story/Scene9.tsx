import { motion } from 'framer-motion';
import CharacterYuanan from './common/CharacterYuanan';
import CharacterMe from './common/CharacterMe';

/* ───── 太阳 ───── */
function Sun() {
  return (
    <motion.div
      className="absolute"
      style={{ right: '15%', top: '18%' }}
      animate={{ y: [0, 4, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 80 80" className="w-20 h-20 md:w-28 md:h-28">
        <circle cx="40" cy="40" r="28" fill="#FFD700" opacity="0.9" />
        <circle cx="40" cy="40" r="36" fill="#FFA500" opacity="0.4" />
        <circle cx="40" cy="40" r="44" fill="#FF8C00" opacity="0.2" />
      </svg>
    </motion.div>
  );
}

/* ───── 海浪 ───── */
function Waves() {
  return (
    <div className="absolute bottom-28 left-0 right-0 h-32 pointer-events-none">
      <svg viewBox="0 0 400 80" preserveAspectRatio="none" className="w-full h-full">
        <defs>
          <linearGradient id="waveGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A90E2" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#1E3A5F" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 40 Q50 30 100 40 T200 40 T300 40 T400 40 V80 H0 Z"
          fill="url(#waveGrad)"
          animate={{
            d: [
              'M0 40 Q50 30 100 40 T200 40 T300 40 T400 40 V80 H0 Z',
              'M0 40 Q50 50 100 40 T200 40 T300 40 T400 40 V80 H0 Z',
              'M0 40 Q50 30 100 40 T200 40 T300 40 T400 40 V80 H0 Z',
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M0 50 Q50 40 100 50 T200 50 T300 50 T400 50 V80 H0 Z"
          fill="url(#waveGrad)"
          opacity="0.5"
          animate={{
            d: [
              'M0 50 Q50 40 100 50 T200 50 T300 50 T400 50 V80 H0 Z',
              'M0 50 Q50 60 100 50 T200 50 T300 50 T400 50 V80 H0 Z',
              'M0 50 Q50 40 100 50 T200 50 T300 50 T400 50 V80 H0 Z',
            ],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        />
      </svg>
    </div>
  );
}

/* ───── 沙滩 ───── */
function Beach() {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none">
      <svg viewBox="0 0 400 80" preserveAspectRatio="none" className="w-full h-full">
        <ellipse cx="200" cy="20" rx="250" ry="40" fill="#F4E4C1" opacity="0.9" />
        <ellipse cx="100" cy="35" rx="120" ry="25" fill="#E8D4A8" opacity="0.6" />
        <ellipse cx="300" cy="30" rx="100" ry="20" fill="#E8D4A8" opacity="0.5" />
      </svg>
    </div>
  );
}

/* ───── 飞鸟 ───── */
function Birds() {
  return (
    <>
      <motion.svg
        viewBox="0 0 24 12"
        className="absolute w-6 h-3"
        style={{ left: '25%', top: '22%' }}
        animate={{ x: [0, 80, 160], y: [0, -8, 4], opacity: [0, 1, 0] }}
        transition={{ duration: 10, repeat: Infinity, delay: 0 }}
      >
        <path d="M2 6 Q6 2 12 6 Q18 2 22 6" stroke="#5D4037" strokeWidth="1.2" fill="none" />
      </motion.svg>
      <motion.svg
        viewBox="0 0 24 12"
        className="absolute w-5 h-2.5"
        style={{ left: '20%', top: '26%' }}
        animate={{ x: [0, 70, 140], y: [0, -6, 6], opacity: [0, 1, 0] }}
        transition={{ duration: 11, repeat: Infinity, delay: 2 }}
      >
        <path d="M2 6 Q6 2 12 6 Q18 2 22 6" stroke="#5D4037" strokeWidth="1" fill="none" />
      </motion.svg>
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   Scene9 — 海边日出
   ═══════════════════════════════════════════════════════ */

export default function Scene9() {
  return (
    <div className="relative min-h-screen overflow-hidden scene-canvas">
      {/* 天空 — 日出渐变 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFF5E6] via-[#FFE4C4] to-[#FFB6C1]" />

      {/* 太阳光晕 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 80% 25%, rgba(255,215,0,0.25) 0%, transparent 45%)' }}
      />

      <Sun />
      <Birds />

      {/* 远处的海平线 */}
      <div className="absolute bottom-[30%] left-0 right-0 h-px bg-[#4A90E2] opacity-40" />

      <Waves />
      <Beach />

      {/* 两个身影 — 站在海边 */}
      <div className="absolute bottom-16 left-[35%] md:left-[40%] w-28 md:w-36 h-44 md:h-52 z-10">
        <CharacterMe variant="standing" expression="smile" />
      </div>

      <div className="absolute bottom-14 right-[32%] md:right-[38%] w-28 md:w-36 h-48 md:h-56 z-10">
        <CharacterYuanan pose="standing" expression="peaceful" />
      </div>

      {/* 脚印 */}
      <div className="absolute bottom-10 left-[48%] w-3 h-5 bg-[#D4C4A0] rounded-full opacity-40 rotate-12" />
      <div className="absolute bottom-10 left-[50%] w-3 h-5 bg-[#D4C4A0] rounded-full opacity-40 -rotate-6" />

      {/* 对话气泡 */}
      <motion.div
        className="absolute"
        style={{ left: '58%', top: '55%' }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <div className="bg-white/90 backdrop-blur-sm pixel-border rounded-xl px-4 py-2 shadow-lg">
          <p className="pixel-text text-xs text-brown whitespace-nowrap">好美...</p>
        </div>
      </motion.div>

      <motion.div
        className="absolute"
        style={{ left: '28%', top: '52%' }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <div className="bg-white/90 backdrop-blur-sm pixel-border rounded-xl px-4 py-2 shadow-lg">
          <p className="pixel-text text-xs text-brown whitespace-nowrap">一起看海...</p>
        </div>
      </motion.div>

      {/* 全局暖色覆盖 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 80%, rgba(255,160,122,0.15) 0%, transparent 60%)' }}
      />
    </div>
  );
}
