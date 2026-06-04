import { motion } from 'framer-motion';
import CharacterYuanan from './common/CharacterYuanan';
import Window from './common/Window';
import Floor from './common/Floor';
import DustParticles from './common/DustParticles';
import Sunbeams from './common/Sunbeams';
import SpeechBubble from './common/SpeechBubble';
import Plant from './common/Plant';

/* ───── 画架 ───── */

function Easel({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 120 180"
      className={className}
      animate={{ rotate: [0, 0.3, -0.3, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* 后腿 */}
      <line x1="30" y1="170" x2="45" y2="20" stroke="#8B7355" strokeWidth="3" />
      <line x1="90" y1="170" x2="75" y2="20" stroke="#8B7355" strokeWidth="3" />
      {/* 前腿 */}
      <line x1="60" y1="170" x2="60" y2="15" stroke="#8B7355" strokeWidth="3" />
      {/* 横档 */}
      <line x1="38" y1="60" x2="82" y2="60" stroke="#8B7355" strokeWidth="2.5" />
      <line x1="42" y1="120" x2="78" y2="120" stroke="#8B7355" strokeWidth="2.5" />
      {/* 画布托 */}
      <rect x="35" y="115" width="50" height="6" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" rx="1" />
      {/* 画布 */}
      <rect x="38" y="25" width="44" height="90" fill="#F5F5DC" stroke="#8B7355" strokeWidth="2" rx="1" />
      {/* 未完成的雏菊 */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        {/* 花茎 */}
        <path d="M60 95 Q62 80 60 65" stroke="#98FB98" strokeWidth="2" fill="none" />
        {/* 花瓣 */}
        <ellipse cx="55" cy="60" rx="6" ry="4" fill="#FFE4E1" stroke="#FFB6C1" strokeWidth="1" transform="rotate(-30, 55, 60)" />
        <ellipse cx="65" cy="60" rx="6" ry="4" fill="#FFE4E1" stroke="#FFB6C1" strokeWidth="1" transform="rotate(30, 65, 60)" />
        <ellipse cx="60" cy="55" rx="4" ry="6" fill="#FFE4E1" stroke="#FFB6C1" strokeWidth="1" />
        <ellipse cx="60" cy="65" rx="4" ry="6" fill="#FFE4E1" stroke="#FFB6C1" strokeWidth="1" />
        {/* 花心 */}
        <circle cx="60" cy="60" r="3" fill="#FFD700" />
        {/* 未完成的部分（铅笔草稿） */}
        <path d="M48 58 Q45 50 48 42" stroke="#C0C0C0" strokeWidth="0.8" fill="none" strokeDasharray="3,3" />
        <path d="M72 58 Q75 50 72 42" stroke="#C0C0C0" strokeWidth="0.8" fill="none" strokeDasharray="3,3" />
      </motion.g>
      {/* 夹子 */}
      <rect x="55" y="22" width="10" height="6" fill="#C4A77D" stroke="#8B7355" strokeWidth="1" rx="1" />
    </motion.svg>
  );
}

/* ───── 颜料盘（放在小桌上） ───── */

function Palette({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 80 50"
      className={className}
      animate={{ y: [0, -1, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      <ellipse cx="40" cy="25" rx="36" ry="20" fill="#FDF6E3" stroke="#8B7355" strokeWidth="2" />
      {/* 拇指孔 */}
      <ellipse cx="65" cy="30" rx="6" ry="4" fill="#FDF6E3" stroke="#8B7355" strokeWidth="1.5" />
      {/* 颜料块 */}
      <circle cx="22" cy="18" r="5" fill="#FFB6C1" stroke="#8B7355" strokeWidth="0.8" />
      <circle cx="35" cy="14" r="5" fill="#87CEEB" stroke="#8B7355" strokeWidth="0.8" />
      <circle cx="48" cy="14" r="5" fill="#FFD700" stroke="#8B7355" strokeWidth="0.8" />
      <circle cx="28" cy="32" r="5" fill="#98FB98" stroke="#8B7355" strokeWidth="0.8" />
      <circle cx="42" cy="32" r="5" fill="#E6E6FA" stroke="#8B7355" strokeWidth="0.8" />
      <circle cx="55" cy="28" r="4" fill="#FF69B4" stroke="#8B7355" strokeWidth="0.8" />
      {/* 混色痕迹 */}
      <path d="M25 20 Q30 25 35 20" stroke="#8B7355" strokeWidth="0.5" fill="none" opacity="0.3" />
      <path d="M38 16 Q42 22 48 16" stroke="#8B7355" strokeWidth="0.5" fill="none" opacity="0.3" />
    </motion.svg>
  );
}

/* ───── 画笔筒 ───── */

function BrushHolder({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 60" className={className}>
      {/* 筒 */}
      <path d="M8 20 L10 55 L30 55 L32 20 Z" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" />
      <ellipse cx="20" cy="20" rx="12" ry="4" fill="#FDF6E3" stroke="#8B7355" strokeWidth="1.5" />
      {/* 画笔 */}
      <line x1="14" y1="20" x2="12" y2="5" stroke="#8B7355" strokeWidth="1.5" />
      <rect x="10" y="2" width="4" height="6" fill="#E0F7FA" stroke="#8B7355" strokeWidth="0.8" />
      <line x1="20" y1="20" x2="20" y2="2" stroke="#8B7355" strokeWidth="1.5" />
      <rect x="18" y="-2" width="4" height="6" fill="#FFE4E1" stroke="#8B7355" strokeWidth="0.8" />
      <line x1="26" y1="20" x2="28" y2="6" stroke="#8B7355" strokeWidth="1.5" />
      <rect x="26" y="2" width="4" height="6" fill="#98FB98" stroke="#8B7355" strokeWidth="0.8" />
    </svg>
  );
}

/* ───── 水桶 ───── */

function WaterBucket({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 50 50"
      className={className}
      animate={{ y: [0, 0.5, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M10 15 L12 42 L38 42 L40 15 Z" fill="#E0E0E0" stroke="#8B7355" strokeWidth="1.5" opacity="0.5" />
      <ellipse cx="25" cy="15" rx="15" ry="5" fill="#E0E0E0" stroke="#8B7355" strokeWidth="1.5" />
      {/* 水 */}
      <ellipse cx="25" cy="18" rx="12" ry="4" fill="#87CEEB" opacity="0.3" />
      {/* 水面涟漪 */}
      <motion.ellipse
        cx="25" cy="20"
        rx="8" ry="2"
        fill="none"
        stroke="#87CEEB"
        strokeWidth="0.5"
        opacity="0.4"
        animate={{ rx: [6, 10, 6], opacity: [0.4, 0.1, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* 提手 */}
      <path d="M10 15 Q25 0 40 15" fill="none" stroke="#8B7355" strokeWidth="1.5" />
    </motion.svg>
  );
}

/* ───── 背景墙上的画布 ───── */

function WallCanvas({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 100 80"
      className={className}
      animate={{ rotate: [0, 0.2, -0.2, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <rect x="2" y="2" width="96" height="76" fill="#F5F5DC" stroke="#8B7355" strokeWidth="2" rx="1" />
      {/* 简单的风景画 */}
      <path d="M10 55 L30 35 L50 48 L80 28 L90 55 Z" fill="#98FB98" opacity="0.4" stroke="#8B7355" strokeWidth="1" />
      <circle cx="75" cy="22" r="10" fill="#FFE4B5" opacity="0.5" stroke="#8B7355" strokeWidth="1" />
      {/* 画钉 */}
      <circle cx="50" cy="4" r="2" fill="#8B7355" />
    </motion.svg>
  );
}

/* ═══════════════════════════════════════════════════════
   Scene5 — 画室时光
   ═══════════════════════════════════════════════════════ */

export default function Scene5() {
  return (
    <div className="relative min-h-screen overflow-hidden scene-canvas">
      {/* 墙壁 — 画室暖白（淡淡的颜料痕迹） */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8F0] via-[#FDF6E3] to-[#F5E6D3]" />
      {/* 颜料痕迹叠加 */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03]"
        style={{ background: 'radial-gradient(circle at 20% 30%, #FFB6C1 0%, transparent 40%), radial-gradient(circle at 70% 60%, #87CEEB 0%, transparent 40%), radial-gradient(circle at 50% 80%, #FFD700 0%, transparent 40%)' }}
      />

      {/* 地板 */}
      <div className="absolute bottom-32 left-0 right-0 h-20">
        <Floor />
      </div>

      {/* 阳光光束 — 下午的金色 */}
      <Sunbeams count={5} baseColor="255,215,0" opacity={0.12} />

      {/* 窗户 — 白天 */}
      <div className="absolute top-6 left-4 md:left-10 w-40 md:w-52 h-56 md:h-72">
        <Window variant="day" />
      </div>

      {/* 墙上的画布 */}
      <div className="absolute top-12 left-48 md:left-72 w-20 md:w-28 h-16 md:h-22">
        <WallCanvas />
      </div>

      {/* 画架（中偏右） */}
      <div className="absolute bottom-44 right-[20%] md:right-[28%] w-24 md:w-32 h-36 md:h-44 z-10">
        <Easel />
      </div>

      {/* 小桌子（画架旁） */}
      <div className="absolute bottom-40 right-[5%] md:right-[12%] w-16 md:w-20 h-20 md:h-24 z-10">
        <svg viewBox="0 0 80 100" className="w-full h-full">
          <rect x="10" y="25" width="60" height="6" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" rx="1" />
          <rect x="18" y="31" width="8" height="60" fill="#C4A77D" stroke="#8B7355" strokeWidth="1" />
          <rect x="54" y="31" width="8" height="60" fill="#C4A77D" stroke="#8B7355" strokeWidth="1" />
        </svg>
      </div>

      {/* 颜料盘 */}
      <div className="absolute bottom-44 right-[2%] md:right-[8%] w-14 md:w-18 h-8 md:h-10 z-20">
        <Palette />
      </div>

      {/* 画笔筒 */}
      <div className="absolute bottom-48 right-[8%] md:right-[15%] w-8 md:w-10 h-10 md:h-14 z-20">
        <BrushHolder />
      </div>

      {/* 水桶（地上） */}
      <div className="absolute bottom-32 right-[15%] md:right-[22%] w-10 md:w-12 h-8 md:h-10 z-0">
        <WaterBucket />
      </div>

      {/* 愿安 — 画画 */}
      <div className="absolute bottom-42 right-[25%] md:right-[32%] w-36 md:w-48 h-52 md:h-60 z-0">
        <CharacterYuanan pose="painting" expression="focused" />
      </div>

      {/* 左侧盆栽 */}
      <div className="absolute bottom-48 left-4 md:left-10 w-12 md:w-16 h-14 md:h-18 z-10">
        <Plant />
      </div>

      {/* 对话气泡 */}
      <SpeechBubble text="画笔是魔法棒~" x="42%" y="28%" delay={1} />
      <SpeechBubble text="颜料盘里有彩虹" x="65%" y="22%" delay={2.5} />

      {/* 金色尘埃（画室氛围） */}
      <DustParticles count={12} color="#FFD700" altColor="#FFE4B5" />

      {/* 全局光晕 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 60% 30%, rgba(255,215,0,0.1) 0%, transparent 50%)' }}
      />
    </div>
  );
}
