import { motion } from 'framer-motion';
import CharacterMe from './common/CharacterMe';
import Window from './common/Window';
import Desk from './common/Desk';
import WallClock from './common/WallClock';
import WallPainting from './common/WallPainting';
import Bookshelf from './common/Bookshelf';
import Plant from './common/Plant';
import Floor from './common/Floor';
import DustParticles from './common/DustParticles';
import Sunbeams from './common/Sunbeams';
import SpeechBubble from './common/SpeechBubble';

/* ───────────────────── 同学角色（Scene1 专属）───────────────────── */

function CharacterFriend({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 130 210"
      className={className}
      animate={{ y: [0, -2, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
    >
      <ellipse cx="65" cy="202" rx="42" ry="7" fill="#8B7355" opacity="0.2" />
      <rect x="42" y="155" width="17" height="42" fill="#3D5A47" stroke="#8B7355" strokeWidth="1.5" rx="2" />
      <rect x="68" y="155" width="17" height="42" fill="#3D5A47" stroke="#8B7355" strokeWidth="1.5" rx="2" />
      <g transform="rotate(3, 65, 140)">
        <path d="M35 82 Q30 150 42 158 L88 158 Q100 150 95 82 Q65 72 35 82Z" fill="#FDF6E3" stroke="#8B7355" strokeWidth="2.5" />
        <circle cx="65" cy="105" r="2" fill="#8B7355" opacity="0.5" />
        <circle cx="65" cy="125" r="2" fill="#8B7355" opacity="0.5" />
        <circle cx="65" cy="145" r="2" fill="#8B7355" opacity="0.5" />
      </g>
      <path d="M35 92 Q18 120 30 138" stroke="#8B7355" strokeWidth="2" fill="none" />
      <circle cx="30" cy="142" r="5.5" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1.5" />
      <motion.path
        d="M95 90 Q115 75 110 55"
        stroke="#8B7355"
        strokeWidth="2"
        fill="none"
        initial={{ d: 'M95 90 Q115 75 110 55' }}
        animate={{ d: ['M95 90 Q115 75 110 55', 'M95 90 Q118 70 112 48', 'M95 90 Q115 75 110 55'] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <circle cx="110" cy="52" r="5.5" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1.5" />
      <rect x="59" y="60" width="12" height="14" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1" />
      <circle cx="65" cy="52" r="24" fill="#FFE4E1" stroke="#8B7355" strokeWidth="2.5" />
      <path d="M40 46 Q36 24 52 20 Q65 15 80 23 Q86 36 84 50" fill="#6B5B4F" stroke="#4A4035" strokeWidth="1.5" />
      <path d="M43 28 Q52 18 62 21" stroke="#4A4035" strokeWidth="1" fill="none" opacity="0.6" />
      <path d="M58 20 Q70 16 78 25" stroke="#4A4035" strokeWidth="1" fill="none" opacity="0.6" />
      <path d="M48 24 Q54 14 60 22" stroke="#4A4035" strokeWidth="1.5" fill="none" />
      <motion.g
        animate={{ scaleY: [1, 0.08, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 2 }}
        style={{ transformOrigin: '65px 52px' }}
      >
        <circle cx="55" cy="50" r="3.5" fill="#4A6741" />
        <circle cx="75" cy="50" r="3.5" fill="#4A6741" />
      </motion.g>
      <circle cx="56" cy="49" r="1.2" fill="white" />
      <circle cx="76" cy="49" r="1.2" fill="white" />
      <path d="M48 40 Q53 37 58 40" stroke="#5D4037" strokeWidth="1.5" fill="none" />
      <path d="M70 39 Q75 36 80 39" stroke="#5D4037" strokeWidth="1.5" fill="none" />
      <path d="M58 66 Q65 69 72 66" stroke="#8B7355" strokeWidth="1.5" fill="none" />
      <motion.ellipse
        cx="65" cy="68"
        rx="4" ry="2.5"
        fill="#8B7355"
        opacity={0}
        animate={{ opacity: [0, 0.25, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, delay: 1 }}
      />
    </motion.svg>
  );
}

/* ═══════════════════════════════════════════════════════
   主场景
   ═══════════════════════════════════════════════════════ */

export default function Scene1() {
  return (
    <div className="relative min-h-screen overflow-hidden scene-canvas">
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8F0] via-[#FDF6E3] to-[#F5E6D3]" />

      <div className="absolute bottom-32 left-0 right-0 h-20">
        <Floor />
      </div>

      <Sunbeams />

      <div className="absolute top-6 left-4 md:left-10 w-40 md:w-52 h-56 md:h-72">
        <Window />
      </div>

      <div className="absolute top-10 left-48 md:left-72 w-14 md:w-18 h-14 md:h-18">
        <WallClock />
      </div>

      <div className="absolute top-16 left-72 md:left-96 w-16 md:w-22 h-20 md:h-28">
        <WallPainting />
      </div>

      <div className="absolute top-12 right-4 md:right-10 w-18 md:w-22 h-40 md:h-52">
        <Bookshelf />
      </div>

      <div className="absolute bottom-52 left-1/2 -translate-x-1/2 w-72 md:w-96 h-32 z-10">
        <Desk />
      </div>

      <div className="absolute bottom-48 left-[30%] md:left-[34%] w-32 md:w-44 h-52 md:h-60 z-0">
        <CharacterMe variant="sitting" />
      </div>

      <div className="absolute bottom-46 right-[28%] md:right-[32%] w-32 md:w-44 h-56 md:h-64 z-0">
        <CharacterFriend />
      </div>

      <div className="absolute bottom-48 left-4 md:left-10 w-12 md:w-16 h-14 md:h-18 z-10">
        <Plant />
      </div>

      <SpeechBubble text="嘿，有事求你..." x="62%" y="30%" delay={1.5} />
      <SpeechBubble text="什么事？" x="30%" y="30%" delay={2.8} />

      <DustParticles />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 18% 28%, rgba(255,228,225,0.22) 0%, transparent 55%)' }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 82% 72%, rgba(224,247,250,0.15) 0%, transparent 55%)' }}
      />
    </div>
  );
}
