import { motion } from 'framer-motion';
import CharacterYuanan from './common/CharacterYuanan';
import Window from './common/Window';
import Desk from './common/Desk';
import Floor from './common/Floor';
import DustParticles from './common/DustParticles';
import Sunbeams from './common/Sunbeams';
import SpeechBubble from './common/SpeechBubble';
import Plant from './common/Plant';

/* ───── 飞舞的蝴蝶（场景特效） ───── */

function FlyingButterfly({ x, y, color = '#FFE4E1', delay = 0 }: { x: string; y: string; color?: string; delay?: number }) {
  return (
    <motion.div
      className="absolute"
      style={{ left: x, top: y }}
      animate={{
        x: [-20, 20, -20],
        y: [-15, -35, -15],
        rotate: [0, 15, -15, 0],
      }}
      transition={{ duration: 5 + delay, repeat: Infinity, delay }}
    >
      <svg viewBox="0 0 48 36" className="w-10 h-8">
        <motion.ellipse
          cx="12" cy="18" rx="10" ry="14"
          fill={color} stroke="#8B7355" strokeWidth="1.5"
          animate={{ scaleY: [1, 0.6, 1] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />
        <motion.ellipse
          cx="36" cy="18" rx="10" ry="14"
          fill={color} stroke="#8B7355" strokeWidth="1.5"
          animate={{ scaleY: [1, 0.6, 1] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />
        <rect x="22" y="8" width="4" height="20" fill="#8B7355" rx="2" />
        <circle cx="24" cy="6" r="3" fill="#8B7355" />
      </svg>
    </motion.div>
  );
}

/* ───── 窗外树叶 ───── */

function TreeBranches() {
  return (
    <svg viewBox="0 0 100 80" className="w-full h-full">
      <motion.path
        d="M50 80 Q45 60 30 45 Q20 35 25 20"
        stroke="#4A6741" strokeWidth="2" fill="none"
        animate={{ d: ['M50 80 Q45 60 30 45 Q20 35 25 20', 'M50 80 Q46 61 31 46 Q21 36 26 21', 'M50 80 Q45 60 30 45 Q20 35 25 20'] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M50 80 Q55 55 70 40 Q80 30 75 15"
        stroke="#4A6741" strokeWidth="2" fill="none"
        animate={{ d: ['M50 80 Q55 55 70 40 Q80 30 75 15', 'M50 80 Q54 56 69 41 Q79 31 74 16', 'M50 80 Q55 55 70 40 Q80 30 75 15'] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* 树叶团 */}
      <motion.circle cx="25" cy="22" r="8" fill="#98FB98" stroke="#4A6741" strokeWidth="1" opacity="0.5"
        animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.circle cx="75" cy="16" r="7" fill="#98FB98" stroke="#4A6741" strokeWidth="1" opacity="0.5"
        animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      />
      <motion.circle cx="35" cy="42" r="6" fill="#98FB98" stroke="#4A6741" strokeWidth="1" opacity="0.4"
        animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
      />
      <motion.circle cx="65" cy="38" r="7" fill="#98FB98" stroke="#4A6741" strokeWidth="1" opacity="0.4"
        animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 4.5, repeat: Infinity, delay: 1.5 }}
      />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════
   Scene4 — 蝴蝶蜕变
   ═══════════════════════════════════════════════════════ */

export default function Scene4() {
  return (
    <div className="relative min-h-screen overflow-hidden scene-canvas">
      {/* 墙壁 — 明亮的白天 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F0F8FF] via-[#FFFEF0] to-[#FDF6E3]" />

      {/* 地板 */}
      <div className="absolute bottom-32 left-0 right-0 h-20">
        <Floor />
      </div>

      {/* 阳光光束 — 更明亮 */}
      <Sunbeams count={6} baseColor="255,228,225" opacity={0.15} />

      {/* 窗户 — 白天 */}
      <div className="absolute top-6 left-4 md:left-10 w-40 md:w-52 h-56 md:h-72">
        <Window variant="day" />
      </div>

      {/* 窗外树叶（在窗户前方一点） */}
      <div className="absolute top-4 left-36 md:left-52 w-24 md:w-32 h-20 md:h-24 pointer-events-none">
        <TreeBranches />
      </div>

      {/* 墙上装饰 */}
      <div className="absolute top-20 left-48 md:left-72 w-14 md:w-18 h-14 md:h-18">
        {/* 太阳装饰 */}
        <motion.svg
          viewBox="0 0 60 60"
          className="w-full h-full"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="30" cy="30" r="12" fill="#FFD700" opacity="0.4" stroke="#8B7355" strokeWidth="1" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1={30 + 14 * Math.cos((angle * Math.PI) / 180)}
              y1={30 + 14 * Math.sin((angle * Math.PI) / 180)}
              x2={30 + 20 * Math.cos((angle * Math.PI) / 180)}
              y2={30 + 20 * Math.sin((angle * Math.PI) / 180)}
              stroke="#FFD700" strokeWidth="1.5" opacity="0.5"
            />
          ))}
        </motion.svg>
      </div>

      {/* 书桌 */}
      <div className="absolute bottom-52 left-1/2 -translate-x-1/2 w-72 md:w-96 h-32 z-10">
        <Desk />
      </div>

      {/* 愿安 — 兴奋举卷子 */}
      <div className="absolute bottom-48 left-1/2 -translate-x-1/2 w-40 md:w-52 h-56 md:h-64 z-0">
        <CharacterYuanan pose="standing-excited" expression="excited" />
      </div>

      {/* 右下盆栽 */}
      <div className="absolute bottom-48 right-4 md:right-10 w-12 md:w-16 h-14 md:h-18 z-10">
        <Plant />
      </div>

      {/* 飞舞的蝴蝶 */}
      <FlyingButterfly x="15%" y="25%" color="#FFE4E1" delay={0} />
      <FlyingButterfly x="75%" y="20%" color="#E0F7FA" delay={1.5} />
      <FlyingButterfly x="60%" y="15%" color="#FFE4E1" delay={3} />

      {/* 对话气泡 */}
      <SpeechBubble text="及格了！！！" x="35%" y="28%" delay={1} />
      <SpeechBubble text="蝴蝶要飞啦~" x="55%" y="22%" delay={2} />

      {/* 金色尘埃 */}
      <DustParticles count={12} color="#FFD700" altColor="#FFE4B5" />

      {/* 全局光晕 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 20%, rgba(255,215,0,0.12) 0%, transparent 50%)' }}
      />
    </div>
  );
}
