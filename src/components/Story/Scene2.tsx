import { motion } from 'framer-motion';
import CharacterYuanan from './common/CharacterYuanan';
import Window from './common/Window';
import Desk from './common/Desk';
import Floor from './common/Floor';
import DustParticles from './common/DustParticles';
import SpeechBubble from './common/SpeechBubble';
import Plant from './common/Plant';

/* ───── 台灯 ───── */

function DeskLamp() {
  return (
    <svg viewBox="0 0 80 120" className="w-full h-full">
      {/* 灯座 */}
      <ellipse cx="40" cy="110" rx="20" ry="6" fill="#8B7355" opacity="0.3" />
      <rect x="30" y="100" width="20" height="12" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" rx="2" />
      {/* 灯杆 */}
      <path d="M38 100 L35 50" stroke="#8B7355" strokeWidth="2.5" fill="none" />
      <path d="M42 100 L45 50" stroke="#8B7355" strokeWidth="2.5" fill="none" />
      {/* 灯杆关节 */}
      <circle cx="40" cy="75" r="4" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" />
      {/* 灯罩 */}
      <path d="M20 50 L60 50 L55 20 L25 20 Z" fill="#FDF6E3" stroke="#8B7355" strokeWidth="2" />
      {/* 灯泡 */}
      <motion.circle
        cx="40" cy="38" r="8"
        fill="#FFD700" opacity="0.6"
        animate={{ opacity: [0.5, 0.7, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* 灯光 */}
      <motion.path
        d="M25 50 L10 110 L70 110 L55 50 Z"
        fill="url(#lampGlow)"
        opacity="0.15"
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <defs>
        <linearGradient id="lampGlow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ───── 草稿纸（抛物线 + 远山叠加） ───── */

function SketchPaper({ className = '' }: { className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
    >
      <svg viewBox="0 0 160 120" className="w-full h-full">
        {/* 纸张 */}
        <rect x="0" y="0" width="160" height="120" fill="#FDF6E3" stroke="#8B7355" strokeWidth="1.5" rx="2" />
        {/* 横线 */}
        {[20, 35, 50, 65, 80, 95].map((y) => (
          <line key={y} x1="10" y1={y} x2="150" y2={y} stroke="#E0E0E0" strokeWidth="0.5" opacity="0.5" />
        ))}
        {/* 远山轮廓（淡棕色） */}
        <motion.path
          d="M20 70 L40 45 L60 58 L90 38 L110 50 L140 42"
          stroke="#D4A574"
          strokeWidth="1.5"
          fill="none"
          opacity="0.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1 }}
        />
        {/* 抛物线（铅笔色，与远山叠加） */}
        <motion.path
          d="M25 75 Q50 25 75 75 Q100 125 135 75"
          stroke="#8B7355"
          strokeWidth="2"
          fill="none"
          opacity="0.6"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, delay: 1.5 }}
        />
        {/* 抛物线标注 */}
        <motion.text
          x="75" y="30"
          fontSize="8"
          fill="#8B7355"
          opacity="0.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 3 }}
        >
          y = ax²
        </motion.text>
        {/* 谷底标注 */}
        <motion.text
          x="68" y="88"
          fontSize="6"
          fill="#D4A574"
          opacity="0.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 3.5 }}
        >
          谷底 = 起点
        </motion.text>
        {/* 铅笔痕（新加的浅痕） */}
        <motion.path
          d="M25 75 Q50 25 75 75"
          stroke="#8B7355"
          strokeWidth="1"
          fill="none"
          opacity="0.3"
          strokeDasharray="4,2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 2.5 }}
        />
      </svg>
    </motion.div>
  );
}

/* ───── 雏菊水彩画 ───── */

function DaisyPainting({ className = '' }: { className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3 }}
    >
      <svg viewBox="0 0 140 100" className="w-full h-full">
        {/* 纸张 */}
        <rect x="2" y="2" width="136" height="96" fill="#FDF6E3" stroke="#8B7355" strokeWidth="1" rx="2" />
        {/* 水痕晕染效果 */}
        <ellipse cx="70" cy="55" rx="45" ry="35" fill="#E8F4E8" opacity="0.4" />
        <ellipse cx="50" cy="45" rx="20" ry="15" fill="#FFF5E6" opacity="0.3" />
        <ellipse cx="90" cy="60" rx="18" ry="12" fill="#FFE4E1" opacity="0.3" />
        {/* 花瓣 — 白色带点淡黄 */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 70 + 12 * Math.cos(rad);
          const y1 = 52 + 10 * Math.sin(rad);
          const x2 = 70 + 28 * Math.cos(rad);
          const y2 = 52 + 24 * Math.sin(rad);
          return (
            <ellipse
              key={i}
              cx={(x1 + x2) / 2}
              cy={(y1 + y2) / 2}
              rx="10"
              ry="6"
              fill={i % 2 === 0 ? '#FFFFF0' : '#FFF8DC'}
              stroke="#E8D4A8"
              strokeWidth="0.6"
              opacity="0.9"
              transform={`rotate(${angle + 90}, ${(x1 + x2) / 2}, ${(y1 + y2) / 2})`}
            />
          );
        })}
        {/* 花心 */}
        <circle cx="70" cy="52" r="10" fill="#FFD700" stroke="#DAA520" strokeWidth="0.8" opacity="0.85" />
        <circle cx="67" cy="50" r="2" fill="#FFA500" opacity="0.5" />
        <circle cx="73" cy="54" r="1.5" fill="#FFA500" opacity="0.4" />
        {/* 花茎 */}
        <path d="M70 62 Q68 75 72 88" stroke="#7CB342" strokeWidth="2" fill="none" opacity="0.7" />
        {/* 叶子 */}
        <ellipse cx="65" cy="72" rx="6" ry="3" fill="#9CCC65" stroke="#7CB342" strokeWidth="0.5" opacity="0.6" transform="rotate(-20, 65, 72)" />
        {/* 未完成的水痕 */}
        <path d="M110 30 Q115 40 112 55" stroke="#87CEEB" strokeWidth="1.5" fill="none" opacity="0.25" />
        <path d="M20 70 Q18 80 22 88" stroke="#D4A574" strokeWidth="1" fill="none" opacity="0.2" />
        {/* 铅笔轮廓线（未完成感） */}
        <path d="M70 25 Q85 30 95 40" stroke="#8B7355" strokeWidth="0.5" fill="none" opacity="0.3" strokeDasharray="3,2" />
      </svg>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════
   Scene2 — 数学课堂
   ═══════════════════════════════════════════════════════ */

export default function Scene2() {
  return (
    <div className="relative min-h-screen overflow-hidden scene-canvas">
      {/* 墙壁 — 温暖的夜晚 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2D2420] via-[#3D3225] to-[#4A3B2F]" />

      {/* 地板 */}
      <div className="absolute bottom-32 left-0 right-0 h-20">
        <Floor />
      </div>

      {/* 窗户 — 夜晚 */}
      <div className="absolute top-6 left-4 md:left-10 w-40 md:w-52 h-56 md:h-72">
        <Window variant="night" />
      </div>

      {/* 台灯 */}
      <div className="absolute top-32 left-36 md:left-56 w-16 md:w-20 h-24 md:h-28 z-20">
        <DeskLamp />
      </div>

      {/* 台灯光晕（桌面区域） */}
      <motion.div
        className="absolute top-44 left-24 md:left-44 w-48 md:w-64 h-48 md:h-56 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(255,228,181,0.15) 0%, transparent 70%)' }}
        animate={{ opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* 书桌 */}
      <div className="absolute bottom-52 left-1/2 -translate-x-1/2 w-72 md:w-96 h-32 z-10">
        <Desk variant="with-math" />
      </div>

      {/* 愿安 — 苦恼学习 */}
      <div className="absolute bottom-48 left-[28%] md:left-[32%] w-32 md:w-44 h-52 md:h-60 z-0">
        <CharacterYuanan pose="sitting-studying" expression="thoughtful" />
      </div>

      {/* 草稿纸（放在桌上） */}
      <div className="absolute bottom-56 left-[52%] md:left-[54%] w-28 md:w-36 h-20 md:h-24 z-20">
        <SketchPaper />
      </div>

      {/* 雏菊水彩画（放在桌上） */}
      <div className="absolute bottom-56 left-[68%] md:left-[70%] w-20 md:w-28 h-14 md:h-20 z-20">
        <DaisyPainting />
      </div>

      {/* 右下盆栽 */}
      <div className="absolute bottom-48 right-4 md:right-10 w-12 md:w-16 h-14 md:h-18 z-10">
        <Plant />
      </div>

      {/* 对话气泡 */}
      <SpeechBubble text="抛物线像不像远山？" x="58%" y="30%" delay={1.5} />
      <SpeechBubble text="好像有点懂了..." x="22%" y="32%" delay={3} />

      {/* 银白色尘埃（夜晚少量） */}
      <DustParticles count={8} color="#E0E0E0" altColor="#C0C0C0" />

      {/* 全局暖色光晕（台灯氛围） */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 35% 55%, rgba(255,228,181,0.08) 0%, transparent 50%)' }}
      />
    </div>
  );
}
