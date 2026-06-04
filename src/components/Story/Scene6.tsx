import { motion } from 'framer-motion';
import CharacterYuanan from './common/CharacterYuanan';
import CharacterMe from './common/CharacterMe';
import DustParticles from './common/DustParticles';
import SpeechBubble from './common/SpeechBubble';

/* ───── 太阳 ───── */

function Sun({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 80 80"
      className={className}
    >
      <motion.circle
        cx="40" cy="40" r="18"
        fill="#FFD700" opacity="0.6"
        stroke="#8B7355" strokeWidth="1"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
        <motion.line
          key={i}
          x1="40" y1="40"
          x2={40 + 28 * Math.cos((angle * Math.PI) / 180)}
          y2={40 + 28 * Math.sin((angle * Math.PI) / 180)}
          stroke="#FFD700" strokeWidth="2" strokeLinecap="round"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </motion.svg>
  );
}

/* ───── 大树 ───── */

function BigTree({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 200" className={className}>
      {/* 树干 */}
      <path d="M45 200 Q50 150 48 100 Q46 60 50 30" stroke="#8B7355" strokeWidth="8" fill="none" />
      <path d="M50 120 Q35 100 25 80" stroke="#8B7355" strokeWidth="5" fill="none" />
      <path d="M48 90 Q65 70 75 55" stroke="#8B7355" strokeWidth="4" fill="none" />
      {/* 树根 */}
      <path d="M45 200 Q30 195 20 200" stroke="#8B7355" strokeWidth="3" fill="none" />
      <path d="M48 200 Q65 195 75 200" stroke="#8B7355" strokeWidth="3" fill="none" />
      {/* 树冠 */}
      <motion.circle cx="50" cy="35" r="35" fill="#4A6741" opacity="0.7" stroke="#8B7355" strokeWidth="1.5"
        animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle cx="30" cy="50" r="25" fill="#5A7D5A" opacity="0.6" stroke="#8B7355" strokeWidth="1"
        animate={{ scale: [1, 1.03, 1] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
      <motion.circle cx="70" cy="45" r="28" fill="#5A7D5A" opacity="0.6" stroke="#8B7355" strokeWidth="1"
        animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
      <motion.circle cx="55" cy="20" r="20" fill="#6B9B6B" opacity="0.5" stroke="#8B7355" strokeWidth="1"
        animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      />
      {/* 树叶点缀 */}
      <motion.circle cx="25" cy="30" r="4" fill="#98FB98" opacity="0.4"
        animate={{ y: [0, -3, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 0.2 }}
      />
      <motion.circle cx="80" cy="25" r="3" fill="#98FB98" opacity="0.4"
        animate={{ y: [0, -2, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 0.8 }}
      />
      <motion.circle cx="60" cy="10" r="3" fill="#98FB98" opacity="0.3"
        animate={{ y: [0, -2, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: 1.2 }}
      />
    </svg>
  );
}

/* ───── 长椅 ───── */

function Bench({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 60" className={className}>
      {/* 椅背 */}
      <rect x="10" y="5" width="140" height="8" fill="#C4A77D" stroke="#8B7355" strokeWidth="2" rx="2" />
      <line x1="20" y1="13" x2="20" y2="28" stroke="#8B7355" strokeWidth="2" />
      <line x1="50" y1="13" x2="50" y2="28" stroke="#8B7355" strokeWidth="2" />
      <line x1="80" y1="13" x2="80" y2="28" stroke="#8B7355" strokeWidth="2" />
      <line x1="110" y1="13" x2="110" y2="28" stroke="#8B7355" strokeWidth="2" />
      <line x1="140" y1="13" x2="140" y2="28" stroke="#8B7355" strokeWidth="2" />
      {/* 椅面 */}
      <rect x="8" y="28" width="144" height="8" fill="#C4A77D" stroke="#8B7355" strokeWidth="2" rx="2" />
      {/* 椅腿 */}
      <rect x="15" y="36" width="6" height="20" fill="#8B7355" />
      <rect x="139" y="36" width="6" height="20" fill="#8B7355" />
      {/* 中间支撑 */}
      <rect x="75" y="36" width="6" height="15" fill="#8B7355" />
      {/* 阴影 */}
      <ellipse cx="80" cy="58" rx="70" ry="4" fill="#8B7355" opacity="0.2" />
    </svg>
  );
}

/* ───── 草地 ───── */

function Grass({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 80" className={className} preserveAspectRatio="none">
      <rect x="0" y="0" width="800" height="80" fill="#98FB98" opacity="0.3" />
      {/* 草叶 */}
      {[50, 150, 250, 350, 450, 550, 650, 750].map((x, i) => (
        <motion.path
          key={x}
          d={`M${x} 80 Q${x + 5} 60 ${x + (i % 2 === 0 ? 10 : -5)} 45`}
          stroke="#4A6741" strokeWidth="1" fill="none" opacity="0.3"
          animate={{ d: [`M${x} 80 Q${x + 5} 60 ${x + (i % 2 === 0 ? 10 : -5)} 45`, `M${x} 80 Q${x + 3} 60 ${x + (i % 2 === 0 ? 8 : -3)} 45`, `M${x} 80 Q${x + 5} 60 ${x + (i % 2 === 0 ? 10 : -5)} 45`] }}
          transition={{ duration: 3 + i * 0.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </svg>
  );
}

/* ───── 蒲公英 ───── */

function Dandelion({ x, y }: { x: string; y: string }) {
  return (
    <motion.div className="absolute" style={{ left: x, top: y }}>
      <svg viewBox="0 0 24 50" className="w-6 h-12">
        {/* 茎 */}
        <line x1="12" y1="50" x2="12" y2="20" stroke="#8B7355" strokeWidth="1.5" />
        {/* 叶子 */}
        <path d="M12 40 Q5 38 3 42" stroke="#4A6741" strokeWidth="1" fill="none" />
        <path d="M12 35 Q18 33 21 36" stroke="#4A6741" strokeWidth="1" fill="none" />
        {/* 绒球 */}
        <motion.circle cx="12" cy="15" r="8" fill="#F5F5DC" stroke="#C0C0C0" strokeWidth="0.8" opacity="0.8"
          animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity }}
        />
        {/* 飘散的种子 */}
        <motion.circle cx="5" cy="8" r="1.5" fill="#F5F5DC" opacity="0.5"
          animate={{ x: [0, -5, -10], y: [0, -8, -15], opacity: [0.5, 0.3, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        />
        <motion.circle cx="20" cy="10" r="1" fill="#F5F5DC" opacity="0.5"
          animate={{ x: [0, 6, 12], y: [0, -6, -12], opacity: [0.5, 0.3, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 2 }}
        />
        <motion.circle cx="15" cy="5" r="1.2" fill="#F5F5DC" opacity="0.5"
          animate={{ x: [0, 3, 6], y: [0, -10, -18], opacity: [0.5, 0.3, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, delay: 3 }}
        />
      </svg>
    </motion.div>
  );
}

/* ───── 云朵 ───── */

function Cloud({ x, y, scale = 1 }: { x: string; y: string; scale?: number }) {
  return (
    <motion.div
      className="absolute"
      style={{ left: x, top: y, transform: `scale(${scale})` }}
      animate={{ x: [0, 15, 0] }}
      transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 120 48" className="w-24 h-10">
        <ellipse cx="60" cy="28" rx="36" ry="16" fill="white" opacity="0.7" />
        <ellipse cx="36" cy="32" rx="24" ry="12" fill="white" opacity="0.7" />
        <ellipse cx="84" cy="32" rx="24" ry="12" fill="white" opacity="0.7" />
        <ellipse cx="48" cy="20" rx="20" ry="12" fill="white" opacity="0.7" />
        <ellipse cx="72" cy="20" rx="20" ry="12" fill="white" opacity="0.7" />
      </svg>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   Scene6 — 夏日约定
   ═══════════════════════════════════════════════════════ */

export default function Scene6() {
  return (
    <div className="relative min-h-screen overflow-hidden scene-canvas">
      {/* 天空 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#87CEEB] via-[#B0E0E6] to-[#E0F7FA]" />

      {/* 太阳 */}
      <div className="absolute top-8 right-8 md:right-16 w-16 md:w-20 h-16 md:h-20">
        <Sun />
      </div>

      {/* 云朵 */}
      <Cloud x="10%" y="8%" scale={1.2} />
      <Cloud x="45%" y="12%" scale={0.8} />
      <Cloud x="70%" y="6%" scale={1} />

      {/* 大树（左侧） */}
      <div className="absolute bottom-28 left-4 md:left-8 w-32 md:w-44 h-48 md:h-60 z-10">
        <BigTree />
      </div>

      {/* 草地 */}
      <div className="absolute bottom-28 left-0 right-0 h-16">
        <Grass />
      </div>

      {/* 远处的山/海（淡淡线条） */}
      <div className="absolute bottom-36 left-0 right-0 h-12 pointer-events-none">
        <svg viewBox="0 0 800 60" className="w-full h-full" preserveAspectRatio="none">
          <path d="M0 60 Q100 30 200 45 Q300 20 400 40 Q500 15 600 35 Q700 25 800 50 L800 60 Z" fill="#87CEEB" opacity="0.2" />
          <path d="M0 60 Q150 35 300 50 Q450 30 600 48 Q700 38 800 55 L800 60 Z" fill="#E0F7FA" opacity="0.3" />
        </svg>
      </div>

      {/* 长椅 */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-56 md:w-72 h-16 z-20">
        <Bench />
      </div>

      {/* 愿安 — 坐在长椅上 */}
      <div className="absolute bottom-36 left-[35%] md:left-[38%] w-32 md:w-40 h-44 md:h-52 z-10">
        <CharacterYuanan pose="bench" expression="smile" />
      </div>

      {/* 主角 — 坐在长椅上（侧头看愿安） */}
      <div className="absolute bottom-36 left-[52%] md:left-[54%] w-32 md:w-40 h-44 md:h-52 z-10">
        <CharacterMe variant="sitting" expression="smile" />
      </div>

      {/* 蒲公英 */}
      <Dandelion x="15%" y="75%" />
      <Dandelion x="78%" y="78%" />
      <Dandelion x="60%" y="82%" />

      {/* 对话气泡 */}
      <SpeechBubble text="我们约定一起看海" x="30%" y="30%" delay={1} />
      <SpeechBubble text="一起看画展" x="55%" y="26%" delay={2.5} />

      {/* 金色尘埃 */}
      <DustParticles count={10} color="#FFD700" altColor="#FFE4B5" />

      {/* 阳光光斑 */}
      <DappledSunlight />

      {/* 全局光晕 */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 80% 15%, rgba(255,215,0,0.12) 0%, transparent 40%)' }}
      />
    </div>
  );
}

/* ───── 斑驳阳光（复用 Scene7 的） ───── */

function DappledSunlight() {
  return (
    <>
      {[...Array(10)].map((_, i) => {
        const size = 12 + (i % 3) * 6;
        const left = 10 + ((i * 19) % 80);
        const top = 50 + ((i * 13) % 40);
        return (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: size,
              height: size * 0.8,
              left: `${left}%`,
              top: `${top}%`,
              background: 'radial-gradient(ellipse at center, rgba(255,215,0,0.1) 0%, transparent 70%)',
            }}
            animate={{
              x: [0, 8, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              delay: i * 0.5,
              ease: 'easeInOut',
            }}
          />
        );
      })}
    </>
  );
}
