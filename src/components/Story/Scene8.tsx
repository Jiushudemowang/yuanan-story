import { motion } from 'framer-motion';
import CharacterYuanan from './common/CharacterYuanan';
import Window from './common/Window';
import Floor from './common/Floor';
import DustParticles from './common/DustParticles';
import SpeechBubble from './common/SpeechBubble';

/* ───── 蜡烛火焰 ───── */

function CandleFlame({ delay = 0 }: { delay?: number }) {
  return (
    <motion.g>
      <motion.path
        d="M0 0 Q-2 -4 0 -8 Q2 -4 0 0"
        fill="#FFD700"
        opacity="0.9"
        animate={{
          d: [
            'M0 0 Q-2 -4 0 -8 Q2 -4 0 0',
            'M0 0 Q-3 -5 0 -9 Q3 -5 0 0',
            'M0 0 Q-1 -3 0 -7 Q1 -3 0 0',
            'M0 0 Q-2 -4 0 -8 Q2 -4 0 0',
          ],
          opacity: [0.9, 1, 0.8, 0.9],
        }}
        transition={{
          duration: 1.5 + Math.random() * 0.5,
          repeat: Infinity,
          delay,
          ease: 'easeInOut',
        }}
      />
      <motion.path
        d="M0 -2 Q-1 -5 0 -7 Q1 -5 0 -2"
        fill="#FF8C00"
        opacity="0.6"
        animate={{
          d: [
            'M0 -2 Q-1 -5 0 -7 Q1 -5 0 -2',
            'M0 -2 Q-2 -6 0 -8 Q2 -6 0 -2',
            'M0 -2 Q-1 -4 0 -6 Q1 -4 0 -2',
            'M0 -2 Q-1 -5 0 -7 Q1 -5 0 -2',
          ],
        }}
        transition={{
          duration: 1.2 + Math.random() * 0.3,
          repeat: Infinity,
          delay,
          ease: 'easeInOut',
        }}
      />
      {/* 光晕 */}
      <motion.circle
        cx="0"
        cy="-4"
        r="6"
        fill="#FFD700"
        opacity="0.15"
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.2, 0.15] }}
        transition={{ duration: 2, repeat: Infinity, delay }}
      />
    </motion.g>
  );
}

/* ───── 生日蛋糕 ───── */

function BirthdayCake({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 200 160"
      className={className}
      animate={{ y: [0, -2, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* 蛋糕托盘 */}
      <ellipse cx="100" cy="150" rx="80" ry="8" fill="#8B7355" opacity="0.3" />
      <rect x="20" y="145" width="160" height="6" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" rx="2" />

      {/* 底层 */}
      <path d="M30 110 L170 110 L165 145 L35 145 Z" fill="#FFE4E1" stroke="#8B7355" strokeWidth="2" />
      <path d="M30 110 Q100 100 170 110" fill="#FFB6C1" stroke="#8B7355" strokeWidth="1.5" opacity="0.5" />
      {/* 底层装饰 */}
      {[40, 60, 80, 100, 120, 140, 160].map((x, i) => (
        <circle key={i} cx={x} cy="128" r="4" fill={i % 2 === 0 ? '#E0F7FA' : '#FFD700'} stroke="#8B7355" strokeWidth="0.8" />
      ))}

      {/* 顶层 */}
      <path d="M50 75 L150 75 L147 110 L53 110 Z" fill="#FFF8F0" stroke="#8B7355" strokeWidth="2" />
      <path d="M50 75 Q100 68 150 75" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1.5" opacity="0.5" />
      {/* 顶层装饰 */}
      {[60, 80, 100, 120, 140].map((x, i) => (
        <circle key={i} cx={x} cy="92" r="3" fill={i % 2 === 0 ? '#98FB98' : '#FFD700'} stroke="#8B7355" strokeWidth="0.8" />
      ))}

      {/* "18" 字样 */}
      <text x="85" y="102" fontSize="14" fill="#8B7355" opacity="0.6" fontWeight="bold">18</text>

      {/* 蜡烛（底层） */}
      {[45, 70, 95, 120, 145, 165].map((x, i) => (
        <g key={`bottom-${i}`}>
          <rect x={x - 1} y="102" width="2" height="12" fill="#FDF6E3" stroke="#8B7355" strokeWidth="0.5" />
          <g transform={`translate(${x}, 102)`}>
            <CandleFlame delay={i * 0.2} />
          </g>
        </g>
      ))}

      {/* 蜡烛（顶层） */}
      {[65, 90, 115, 140].map((x, i) => (
        <g key={`top-${i}`}>
          <rect x={x - 1} y="67" width="2" height="12" fill="#FDF6E3" stroke="#8B7355" strokeWidth="0.5" />
          <g transform={`translate(${x}, 67)`}>
            <CandleFlame delay={i * 0.3 + 0.5} />
          </g>
        </g>
      ))}

      {/* 中心大蜡烛 */}
      <rect x="98" y="55" width="4" height="20" fill="#FFD700" stroke="#8B7355" strokeWidth="0.8" />
      <g transform="translate(100, 55)">
        <CandleFlame delay={1} />
      </g>
    </motion.svg>
  );
}

/* ───── 礼物盒 ───── */

function GiftBox({ color = '#E0F7FA', x = 0 }: { color?: string; x?: number }) {
  return (
    <motion.svg
      viewBox="0 0 40 40"
      className="w-full h-full"
      style={{ transform: `translateX(${x}px)` }}
      animate={{ y: [0, -1, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: Math.random() }}
    >
      <rect x="5" y="10" width="30" height="25" fill={color} stroke="#8B7355" strokeWidth="1.5" rx="2" />
      <line x1="20" y1="10" x2="20" y2="35" stroke="#8B7355" strokeWidth="1.5" />
      <line x1="5" y1="22" x2="35" y2="22" stroke="#8B7355" strokeWidth="1.5" />
      {/* 蝴蝶结 */}
      <path d="M20 10 Q15 5 12 10 Q15 12 20 10" fill={color} stroke="#8B7355" strokeWidth="1" />
      <path d="M20 10 Q25 5 28 10 Q25 12 20 10" fill={color} stroke="#8B7355" strokeWidth="1" />
    </motion.svg>
  );
}

/* ───── 气球 ───── */

function Balloon({ color = '#FFB6C1', delay = 0 }: { color?: string; delay?: number }) {
  return (
    <motion.svg
      viewBox="0 0 30 50"
      className="w-full h-full"
      animate={{ y: [0, -3, 0], rotate: [0, 3, -3, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <ellipse cx="15" cy="18" rx="10" ry="14" fill={color} stroke="#8B7355" strokeWidth="1" opacity="0.7" />
      {/* 高光 */}
      <ellipse cx="12" cy="12" rx="3" ry="5" fill="white" opacity="0.2" transform="rotate(-20, 12, 12)" />
      {/* 绳子 */}
      <path d="M15 32 Q18 38 15 45" stroke="#8B7355" strokeWidth="0.8" fill="none" />
      <path d="M15 32 Q12 36 14 40" stroke="#8B7355" strokeWidth="0.5" fill="none" />
    </motion.svg>
  );
}

/* ───── 星星（窗外） ───── */

function TwinklingStars() {
  return (
    <>
      {[...Array(15)].map((_, i) => {
        const x = 10 + (i * 37) % 90;
        const y = 5 + (i * 23) % 40;
        return (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={1 + (i % 2)}
            fill="#D4AF37"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{
              duration: 2 + (i % 3),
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

/* ═══════════════════════════════════════════════════════
   Scene8 — 生日庆祝
   ═══════════════════════════════════════════════════════ */

export default function Scene8() {
  return (
    <div className="relative min-h-screen overflow-hidden scene-canvas">
      {/* 墙壁 — 夜晚暖暗 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2D2420] via-[#3D2B20] to-[#4A3520]" />

      {/* 地板 */}
      <div className="absolute bottom-32 left-0 right-0 h-20">
        <Floor />
      </div>

      {/* 窗户 — 夜晚（窗帘拉开，有星星） */}
      <div className="absolute top-6 left-4 md:left-10 w-40 md:w-52 h-56 md:h-72">
        <Window variant="night" />
      </div>

      {/* 窗外星星 */}
      <div className="absolute top-8 left-12 md:left-20 w-28 md:w-36 h-28 md:h-36 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <TwinklingStars />
        </svg>
      </div>

      {/* 生日蛋糕（居中） */}
      <div className="absolute bottom-48 left-1/2 -translate-x-1/2 w-48 md:w-64 h-36 md:h-44 z-20">
        <BirthdayCake />
      </div>

      {/* 礼物盒（蛋糕两侧） */}
      <div className="absolute bottom-48 left-[20%] md:left-[28%] w-10 md:w-12 h-10 md:h-12 z-10">
        <GiftBox color="#E0F7FA" />
      </div>
      <div className="absolute bottom-44 left-[12%] md:left-[22%] w-8 md:w-10 h-8 md:h-10 z-10">
        <GiftBox color="#FFE4E1" x={5} />
      </div>
      <div className="absolute bottom-48 right-[20%] md:right-[28%] w-10 md:w-12 h-10 md:h-12 z-10">
        <GiftBox color="#FFD700" />
      </div>
      <div className="absolute bottom-44 right-[12%] md:right-[22%] w-8 md:w-10 h-8 md:h-10 z-10">
        <GiftBox color="#E6E6FA" x={-5} />
      </div>

      {/* 气球（角落） */}
      <div className="absolute top-16 right-8 md:right-16 w-8 md:w-10 h-12 md:h-16 z-10">
        <Balloon color="#FFB6C1" delay={0} />
      </div>
      <div className="absolute top-24 right-16 md:right-28 w-6 md:w-8 h-10 md:h-12 z-10">
        <Balloon color="#87CEEB" delay={0.5} />
      </div>
      <div className="absolute top-12 right-24 md:right-40 w-7 md:w-9 h-10 md:h-14 z-10">
        <Balloon color="#FFD700" delay={1} />
      </div>

      {/* 愿安 — 双手合十许愿 */}
      <div className="absolute bottom-40 left-1/2 -translate-x-1/2 w-36 md:w-48 h-56 md:h-64 z-0">
        <CharacterYuanan pose="wishing" expression="peaceful" />
      </div>

      {/* 对话气泡 */}
      <SpeechBubble text="吴佳琦，18岁快乐，也成大人了" x="50%" y="22%" delay={1} />
      <SpeechBubble text="吹蜡烛吧~" x="65%" y="18%" delay={2.5} />

      {/* 金色尘埃 */}
      <DustParticles count={10} color="#FFD700" altColor="#FFE4B5" />

      {/* 烛光氛围 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 70%, rgba(255,140,0,0.08) 0%, transparent 50%)' }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 30% 30%, rgba(255,215,0,0.05) 0%, transparent 40%)' }}
      />
    </div>
  );
}
