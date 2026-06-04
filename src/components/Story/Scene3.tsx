import { motion } from 'framer-motion';
import CharacterYuanan from './common/CharacterYuanan';
import Window from './common/Window';
import Desk from './common/Desk';
import Floor from './common/Floor';
import DustParticles from './common/DustParticles';
import SpeechBubble from './common/SpeechBubble';
import Plant from './common/Plant';

/* ───── 深夜台灯（更强的光效） ───── */

function NightLamp() {
  return (
    <svg viewBox="0 0 80 120" className="w-full h-full">
      {/* 灯座 */}
      <ellipse cx="40" cy="110" rx="20" ry="6" fill="#8B7355" opacity="0.3" />
      <rect x="30" y="100" width="20" height="12" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" rx="2" />
      {/* 灯杆 */}
      <path d="M38 100 L35 50" stroke="#8B7355" strokeWidth="2.5" fill="none" />
      <path d="M42 100 L45 50" stroke="#8B7355" strokeWidth="2.5" fill="none" />
      <circle cx="40" cy="75" r="4" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" />
      {/* 灯罩 */}
      <path d="M20 50 L60 50 L55 20 L25 20 Z" fill="#FDF6E3" stroke="#8B7355" strokeWidth="2" />
      {/* 灯泡 */}
      <motion.circle
        cx="40" cy="38" r="8"
        fill="#FFD700" opacity="0.7"
        animate={{ opacity: [0.6, 0.8, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* 强烈的光锥 */}
      <motion.path
        d="M20 50 L0 120 L80 120 L60 50 Z"
        fill="url(#nightLampGlow)"
        opacity="0.2"
        animate={{ opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <defs>
        <linearGradient id="nightLampGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ───── 皱巴巴的卷子 ───── */

function CrumpledPaper({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 80 60"
      className={className}
      animate={{ y: [0, -0.5, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M5 5 L75 3 L78 55 L2 58 Z" fill="#FDF6E3" stroke="#8B7355" strokeWidth="1" />
      {/* 褶皱 */}
      <path d="M10 15 Q40 20 70 12" stroke="#E0E0E0" strokeWidth="0.5" fill="none" />
      <path d="M15 35 Q45 30 65 38" stroke="#E0E0E0" strokeWidth="0.5" fill="none" />
      <path d="M20 50 Q40 45 60 52" stroke="#E0E0E0" strokeWidth="0.5" fill="none" />
      {/* 分数（红色，不及格） */}
      <text x="30" y="30" fontSize="12" fill="#E57373" opacity="0.6">58</text>
      <line x1="25" y1="35" x2="55" y2="35" stroke="#E57373" strokeWidth="0.8" opacity="0.4" />
    </motion.svg>
  );
}

/* ───── 纸巾团 ───── */

function TissueBall({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 20" className={className}>
      <path d="M5 5 Q12 0 19 5 Q22 10 18 15 Q12 20 6 15 Q2 10 5 5Z" fill="#F5F5F5" stroke="#C0C0C0" strokeWidth="0.8" />
      <path d="M8 8 Q12 6 16 8" stroke="#C0C0C0" strokeWidth="0.5" fill="none" />
      <path d="M7 12 Q12 10 17 12" stroke="#C0C0C0" strokeWidth="0.5" fill="none" />
    </svg>
  );
}

/* ───── 草稿纸（眼泪洇出小太阳 — 核心特效） ───── */

function TearPaper({ className = '' }: { className?: string }) {
  return (
    <motion.div className={className}>
      <svg viewBox="0 0 180 140" className="w-full h-full">
        {/* 纸张 */}
        <rect x="0" y="0" width="180" height="140" fill="#FDF6E3" stroke="#8B7355" strokeWidth="1.5" rx="2" />
        {/* 横线 */}
        {[25, 40, 55, 70, 85, 100, 115].map((y) => (
          <line key={y} x1="10" y1={y} x2="170" y2={y} stroke="#E0E0E0" strokeWidth="0.5" opacity="0.4" />
        ))}

        {/* 眼泪水渍（扩散动画） */}
        <motion.ellipse
          cx="90" cy="75"
          rx="5" ry="4"
          fill="#87CEEB"
          opacity="0.3"
          animate={{
            rx: [5, 30, 45, 50],
            ry: [4, 22, 35, 40],
            opacity: [0.3, 0.15, 0.1, 0.08],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: 2,
            ease: 'easeOut',
          }}
        />

        {/* 小太阳轮廓（从水渍中"洇出"） */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.2, 0.4, 0.6, 0.5] }}
          transition={{ duration: 8, delay: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* 太阳中心 */}
          <motion.circle
            cx="90" cy="75"
            r="8"
            fill="#FFD700"
            opacity="0.5"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          {/* 光芒 */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <motion.line
              key={i}
              x1="90" y1="75"
              x2={90 + 18 * Math.cos((angle * Math.PI) / 180)}
              y2={75 + 18 * Math.sin((angle * Math.PI) / 180)}
              stroke="#FFD700"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.5"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
          {/* 笑脸 */}
          <path d="M85 73 Q90 76 95 73" stroke="#8B7355" strokeWidth="0.8" fill="none" opacity="0.4" />
          <circle cx="87" cy="70" r="1" fill="#8B7355" opacity="0.4" />
          <circle cx="93" cy="70" r="1" fill="#8B7355" opacity="0.4" />
        </motion.g>

        {/* 铅笔字迹（模糊的公式） */}
        <text x="20" y="20" fontSize="6" fill="#8B7355" opacity="0.3">x² + y² = ...</text>
        <text x="120" y="130" fontSize="5" fill="#8B7355" opacity="0.2">草稿</text>
      </svg>
    </motion.div>
  );
}

/* ───── 手机（显示消息） ───── */

function PhoneWithMessage({ className = '' }: { className?: string }) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -1, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 40 60" className="w-full h-full">
        {/* 手机 */}
        <rect x="5" y="2" width="30" height="56" rx="4" fill="#2D2D2D" stroke="#8B7355" strokeWidth="1" />
        {/* 屏幕 */}
        <rect x="8" y="8" width="24" height="40" fill="#1A1A2E" />
        {/* 消息气泡 */}
        <motion.g
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: [0, 1, 1, 0.8], y: [5, 0, 0, 0] }}
          transition={{ duration: 6, delay: 3, repeat: Infinity, repeatDelay: 4 }}
        >
          <rect x="10" y="15" width="20" height="18" rx="3" fill="#4A6741" opacity="0.8" />
          <line x1="13" y1="20" x2="27" y2="20" stroke="white" strokeWidth="0.8" opacity="0.6" />
          <line x1="13" y1="25" x2="24" y2="25" stroke="white" strokeWidth="0.8" opacity="0.6" />
          <line x1="13" y1="30" x2="20" y2="30" stroke="white" strokeWidth="0.8" opacity="0.6" />
        </motion.g>
        {/* 屏幕光 */}
        <motion.rect
          x="8" y="8" width="24" height="40"
          fill="#E0F7FA"
          opacity="0.05"
          animate={{ opacity: [0.03, 0.06, 0.03] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </svg>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   Scene3 — 深夜倾诉
   ═══════════════════════════════════════════════════════ */

export default function Scene3() {
  return (
    <div className="relative min-h-screen overflow-hidden scene-canvas">
      {/* 墙壁 — 深夜 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A2E] via-[#16213E] to-[#1A1A2E]" />

      {/* 地板 */}
      <div className="absolute bottom-32 left-0 right-0 h-20">
        <Floor />
      </div>

      {/* 窗户 — 夜晚（窗帘拉开） */}
      <div className="absolute top-6 left-4 md:left-10 w-40 md:w-52 h-56 md:h-72">
        <Window variant="night" />
      </div>

      {/* 台灯 */}
      <div className="absolute top-28 left-36 md:left-56 w-16 md:w-20 h-24 md:h-28 z-20">
        <NightLamp />
      </div>

      {/* 台灯光晕（强烈） */}
      <motion.div
        className="absolute top-36 left-20 md:left-40 w-56 md:w-72 h-56 md:h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(255,228,181,0.2) 0%, transparent 70%)' }}
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* 书桌 */}
      <div className="absolute bottom-52 left-1/2 -translate-x-1/2 w-72 md:w-96 h-32 z-10">
        <Desk />
      </div>

      {/* 愿安 — 趴在桌上哭泣 */}
      <div className="absolute bottom-48 left-[28%] md:left-[32%] w-36 md:w-48 h-52 md:h-60 z-0">
        <CharacterYuanan pose="lying-crying" expression="crying" />
      </div>

      {/* 草稿纸（眼泪洇出小太阳） */}
      <div className="absolute bottom-56 left-[52%] md:left-[54%] w-32 md:w-40 h-24 md:h-28 z-20">
        <TearPaper />
      </div>

      {/* 皱巴巴的卷子 */}
      <div className="absolute bottom-58 left-[18%] md:left-[20%] w-16 md:w-20 h-10 md:h-14 z-10">
        <CrumpledPaper />
      </div>

      {/* 纸巾团 */}
      <div className="absolute bottom-56 left-[68%] md:left-[70%] w-6 h-5 z-10">
        <TissueBall />
      </div>
      <div className="absolute bottom-54 left-[70%] md:left-[72%] w-5 h-4 z-10">
        <TissueBall />
      </div>

      {/* 手机 */}
      <div className="absolute bottom-54 left-[58%] md:left-[60%] w-8 md:w-10 h-10 md:h-14 z-20">
        <PhoneWithMessage />
      </div>

      {/* 右侧盆栽 */}
      <div className="absolute bottom-48 right-4 md:right-10 w-10 md:w-14 h-10 md:h-14 z-10 opacity-50">
        <Plant />
      </div>

      {/* 对话气泡 */}
      <SpeechBubble text="活着有什么用..." x="32%" y="28%" delay={1} />
      <SpeechBubble text="难过也可以是温柔的" x="55%" y="24%" delay={3} />

      {/* 银白色尘埃（深夜少量） */}
      <DustParticles count={6} color="#E0E0E0" altColor="#C0C0C0" />

      {/* 全局暗角 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 35% 55%, rgba(255,228,181,0.05) 0%, transparent 50%)' }}
      />
    </div>
  );
}
