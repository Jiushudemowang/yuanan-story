import { motion } from 'framer-motion';
import CharacterYuanan from './common/CharacterYuanan';
import Window from './common/Window';
import Desk from './common/Desk';
import WallClock from './common/WallClock';
import Floor from './common/Floor';
import DustParticles from './common/DustParticles';
import Sunbeams from './common/Sunbeams';
import SpeechBubble from './common/SpeechBubble';
import Plant from './common/Plant';

/* ───── 斑驳阳光（核心特效） ───── */

function DappledSunlight() {
  return (
    <>
      {[...Array(12)].map((_, i) => {
        const size = 15 + (i % 4) * 8;
        const left = 5 + ((i * 17) % 90);
        const top = 20 + ((i * 11) % 70);
        return (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: size,
              height: size * 0.8,
              left: `${left}%`,
              top: `${top}%`,
              background: 'radial-gradient(ellipse at center, rgba(255,215,0,0.12) 0%, transparent 70%)',
              transform: 'rotate(15deg)',
            }}
            animate={{
              x: [0, 10 + (i % 3) * 5, 0],
              y: [0, -5, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 5 + (i % 3),
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'easeInOut',
            }}
          />
        );
      })}
    </>
  );
}

/* ───── 书包 ───── */

function SchoolBag({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 60 70"
      className={className}
      animate={{ y: [0, -1, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* 包身 */}
      <path d="M10 25 Q10 65 30 68 Q50 65 50 25 Q50 15 30 15 Q10 15 10 25Z" fill="#4A5568" stroke="#8B7355" strokeWidth="2" />
      {/* 翻盖 */}
      <path d="M8 25 Q30 20 52 25 L50 38 Q30 33 10 38Z" fill="#5D6B7F" stroke="#8B7355" strokeWidth="1.5" />
      {/* 扣子 */}
      <circle cx="30" cy="30" r="3" fill="#FFD700" stroke="#8B7355" strokeWidth="1" />
      {/* 提手 */}
      <path d="M22 15 Q30 5 38 15" fill="none" stroke="#8B7355" strokeWidth="2" />
      {/* 侧袋 */}
      <rect x="5" y="35" width="6" height="18" rx="2" fill="#4A5568" stroke="#8B7355" strokeWidth="1" />
      <rect x="49" y="35" width="6" height="18" rx="2" fill="#4A5568" stroke="#8B7355" strokeWidth="1" />
      {/* 挂饰（小星星） */}
      <motion.path
        d="M48 45 L50 48 L53 48 L51 51 L52 54 L48 52 L44 54 L45 51 L43 48 L46 48Z"
        fill="#FFD700" stroke="#8B7355" strokeWidth="0.8"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
    </motion.svg>
  );
}

/* ───── 闹钟（显示7:00） ───── */

function AlarmClock({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 50 50"
      className={className}
      animate={{ rotate: [0, 2, -2, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* 底座 */}
      <ellipse cx="25" cy="44" rx="15" ry="4" fill="#8B7355" opacity="0.3" />
      {/* 钟身 */}
      <circle cx="25" cy="25" r="20" fill="#FDF6E3" stroke="#8B7355" strokeWidth="2.5" />
      {/* 铃铛 */}
      <path d="M8 12 Q12 2 18 8" fill="#FFD700" stroke="#8B7355" strokeWidth="1.5" />
      <path d="M32 8 Q38 2 42 12" fill="#FFD700" stroke="#8B7355" strokeWidth="1.5" />
      {/* 刻度 */}
      {[12, 3, 6, 9].map((h) => {
        const angle = (h * 30 - 90) * (Math.PI / 180);
        return (
          <line
            key={h}
            x1={25 + 14 * Math.cos(angle)} y1={25 + 14 * Math.sin(angle)}
            x2={25 + 17 * Math.cos(angle)} y2={25 + 17 * Math.sin(angle)}
            stroke="#8B7355" strokeWidth="2"
          />
        );
      })}
      {/* 时针（7点方向） */}
      <line x1="25" y1="25" x2="15" y2="32" stroke="#8B7355" strokeWidth="2.2" strokeLinecap="round" />
      {/* 分针（12点方向） */}
      <line x1="25" y1="25" x2="25" y2="10" stroke="#8B7355" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="25" cy="25" r="2" fill="#8B7355" />
    </motion.svg>
  );
}

/* ═══════════════════════════════════════════════════════
   Scene7 — 高考祝福
   ═══════════════════════════════════════════════════════ */

export default function Scene7() {
  return (
    <div className="relative min-h-screen overflow-hidden scene-canvas">
      {/* 墙壁 — 清晨 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8F0] via-[#FFE4B5] to-[#FDF6E3]" />

      {/* 地板 */}
      <div className="absolute bottom-32 left-0 right-0 h-20">
        <Floor />
      </div>

      {/* 阳光光束 — 清晨 */}
      <Sunbeams count={6} baseColor="255,215,0" opacity={0.18} />

      {/* 斑驳阳光（核心特效） */}
      <DappledSunlight />

      {/* 窗户 — 清晨 */}
      <div className="absolute top-6 left-4 md:left-10 w-40 md:w-52 h-56 md:h-72">
        <Window variant="day" />
      </div>

      {/* 挂钟 */}
      <div className="absolute top-10 left-48 md:left-72 w-14 md:w-18 h-14 md:h-18">
        <WallClock animateHands={false} />
      </div>

      {/* 书桌 */}
      <div className="absolute bottom-52 left-1/2 -translate-x-1/2 w-72 md:w-96 h-32 z-10">
        <Desk variant="with-exam" />
      </div>

      {/* 闹钟 */}
      <div className="absolute bottom-56 left-[58%] md:left-[56%] w-10 md:w-12 h-10 md:h-12 z-20">
        <AlarmClock />
      </div>

      {/* 书包（椅子旁） */}
      <div className="absolute bottom-40 left-[18%] md:left-[22%] w-12 md:w-16 h-14 md:h-18 z-10">
        <SchoolBag />
      </div>

      {/* 愿安 — 窗前站立 */}
      <div className="absolute bottom-44 right-[20%] md:right-[25%] w-36 md:w-48 h-56 md:h-64 z-0">
        <CharacterYuanan pose="window" expression="peaceful" />
      </div>

      {/* 右侧盆栽 */}
      <div className="absolute bottom-48 right-4 md:right-10 w-12 md:w-16 h-14 md:h-18 z-10">
        <Plant />
      </div>

      {/* 对话气泡 */}
      <SpeechBubble text="斑驳的阳光碎入你的眼睛" x="52%" y="26%" delay={1} />
      <SpeechBubble text="你颜料里的太阳醒了" x="30%" y="30%" delay={2.5} />

      {/* 金色尘埃（清晨） */}
      <DustParticles count={10} color="#FFD700" altColor="#FFE4B5" />

      {/* 全局光晕 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 30% 25%, rgba(255,215,0,0.15) 0%, transparent 50%)' }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 70% 70%, rgba(224,247,250,0.1) 0%, transparent 50%)' }}
      />
    </div>
  );
}
