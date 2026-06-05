import { motion } from 'framer-motion';

export type YuananPose =
  | 'sitting-studying'
  | 'sitting-pensive'
  | 'lying-crying'
  | 'looking-up'
  | 'standing-excited'
  | 'standing'
  | 'painting'
  | 'bench'
  | 'window'
  | 'wishing'
  | 'blowing';

export type YuananExpression =
  | 'sad'
  | 'crying'
  | 'tearful-smile'
  | 'neutral'
  | 'smile'
  | 'excited'
  | 'thoughtful'
  | 'peaceful'
  | 'focused'
  | 'surprised';

interface CharacterYuananProps {
  className?: string;
  pose?: YuananPose;
  expression?: YuananExpression;
}

/* ═══════════════════════════════════════════════════════
   共享头部绘制函数
   ═══════════════════════════════════════════════════════ */

function YuananHead({
  expression,
  extraOffset = 0,
}: {
  expression: YuananExpression;
  extraOffset?: number;
}) {
  const ey = extraOffset;

  const eyeShape = {
    sad: { brow: ['M46 42 Q51 40 56 42', 'M64 42 Q69 40 74 42'], eyeY: 46, mouth: 'M56 62 Q60 60 64 62' },
    crying: { brow: ['M46 40 Q51 36 56 40', 'M64 40 Q69 36 74 40'], eyeY: 46, mouth: 'M56 64 Q60 60 64 64' },
    'tearful-smile': { brow: ['M46 40 Q51 38 56 40', 'M64 40 Q69 38 74 40'], eyeY: 46, mouth: 'M54 60 Q60 65 66 60' },
    neutral: { brow: ['M48 40 Q52 38 56 40', 'M64 40 Q68 38 72 40'], eyeY: 46, mouth: 'M56 62 Q60 62 64 62' },
    smile: { brow: ['M48 38 Q52 36 56 38', 'M64 38 Q68 36 72 38'], eyeY: 46, mouth: 'M54 60 Q60 66 66 60' },
    excited: { brow: ['M48 36 Q52 33 56 36', 'M64 36 Q68 33 72 36'], eyeY: 45, mouth: 'M54 60 Q60 68 66 60' },
    thoughtful: { brow: ['M48 40 Q52 38 56 40', 'M64 40 Q68 40 72 42'], eyeY: 46, mouth: 'M56 64 Q60 62 64 64' },
    peaceful: { brow: ['M48 42 Q52 40 56 42', 'M64 42 Q68 40 72 42'], eyeY: 46, mouth: 'M56 64 Q60 66 64 64' },
    focused: { brow: ['M48 40 Q52 38 56 40', 'M64 40 Q68 38 72 40'], eyeY: 46, mouth: 'M56 64 Q60 62 64 64' },
    surprised: { brow: ['M46 36 Q52 32 58 36', 'M62 36 Q68 32 74 36'], eyeY: 44, mouth: 'M56 62 Q60 68 64 62 Q60 56 56 62' },
  }[expression];

  return (
    <>
      {/* 脖子 */}
      <rect x="53" y="58" width="10" height="12" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1" />

      {/* 头 */}
      <circle cx="58" cy="46" r="21" fill="#FFE4E1" stroke="#8B7355" strokeWidth="2.5" />

      {/* 头顶头发 */}
      <path d="M37 45 Q36 25 48 18 Q58 14 70 20 Q78 30 77 45 Q70 38 58 36 Q46 38 37 45" fill="#6B5B4F" stroke="#4A4035" strokeWidth="1.5" />
      {/* 左侧长发（不挡脸） */}
      <path d="M37 45 Q32 55 34 75 Q36 92 42 98 Q48 92 46 75 Q44 58 42 48" fill="#6B5B4F" stroke="#4A4035" strokeWidth="1.5" />
      {/* 右侧长发（不挡脸） */}
      <path d="M77 45 Q82 55 80 75 Q78 92 72 98 Q66 92 68 75 Q70 58 72 48" fill="#6B5B4F" stroke="#4A4035" strokeWidth="1.5" />
      {/* 刘海 */}
      <path d="M42 28 Q48 22 54 26 Q58 24 62 28 Q66 24 70 30" stroke="#4A4035" strokeWidth="1.2" fill="none" />
      {/* 长发线条 */}
      <path d="M36 48 Q30 68 36 92" stroke="#4A4035" strokeWidth="1.5" fill="none" />
      <path d="M80 48 Q86 68 80 92" stroke="#4A4035" strokeWidth="1.5" fill="none" />

      {/* 蝴蝶结 */}
      <g transform="translate(58, 14)">
        <path d="M-2 0 Q-10 -6 -12 2 Q-10 8 -2 4" fill="#FFB6C1" stroke="#D47878" strokeWidth="1" />
        <path d="M2 0 Q10 -6 12 2 Q10 8 2 4" fill="#FFB6C1" stroke="#D47878" strokeWidth="1" />
        <rect x="-2" y="-1" width="4" height="5" rx="1" fill="#FF69B4" stroke="#D47878" strokeWidth="0.8" />
        <path d="M0 4 Q-3 10 -2 14" stroke="#FF69B4" strokeWidth="1.2" fill="none" />
        <path d="M0 4 Q3 10 2 14" stroke="#FF69B4" strokeWidth="1.2" fill="none" />
      </g>

      {/* 眼睛 */}
      <motion.g
        animate={{ scaleY: [1, 0.08, 1] }}
        transition={{ duration: 4.2, repeat: Infinity, repeatDelay: 2.5 }}
        style={{ transformOrigin: '58px 46px' }}
      >
        <circle cx="49" cy={eyeShape.eyeY + ey} r="3.2" fill="#5D4037" />
        <circle cx="67" cy={eyeShape.eyeY + ey} r="3.2" fill="#5D4037" />
      </motion.g>
      <circle cx="50" cy={eyeShape.eyeY + ey - 1} r="1" fill="white" />
      <circle cx="68" cy={eyeShape.eyeY + ey - 1} r="1" fill="white" />

      {/* 眉毛 */}
      <path d={eyeShape.brow[0]} stroke="#5D4037" strokeWidth="1.5" fill="none" />
      <path d={eyeShape.brow[1]} stroke="#5D4037" strokeWidth="1.5" fill="none" />

      {/* 嘴巴 */}
      <path d={eyeShape.mouth} stroke="#8B7355" strokeWidth="1.8" fill="none" />

      {/* 眼泪（crying / tearful-smile） */}
      {(expression === 'crying' || expression === 'tearful-smile') && (
        <>
          <motion.path
            d="M52 50 L51 60"
            stroke="#87CEEB"
            strokeWidth="1.5"
            fill="none"
            opacity="0.6"
            animate={{ d: ['M52 50 L51 60', 'M52 50 L51 70', 'M52 50 L51 60'] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.path
            d="M70 50 L71 58"
            stroke="#87CEEB"
            strokeWidth="1.5"
            fill="none"
            opacity="0.6"
            animate={{ d: ['M70 50 L71 58', 'M70 50 L71 68', 'M70 50 L71 58'] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: 1 }}
          />
        </>
      )}

      {/* 脸颊红晕（excited / smile） */}
      {(expression === 'excited' || expression === 'smile') && (
        <>
          <circle cx="44" cy="56" r="4" fill="#FFB6C1" opacity="0.3" />
          <circle cx="72" cy="56" r="4" fill="#FFB6C1" opacity="0.3" />
        </>
      )}
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   身体部件：不同姿态的腿
   ═══════════════════════════════════════════════════════ */

function LegsSitting({ color = '#4A6741' }: { color?: string }) {
  return (
    <>
      <rect x="38" y="130" width="13" height="38" fill={color} stroke="#8B7355" strokeWidth="1.5" rx="2" />
      <rect x="61" y="130" width="13" height="38" fill={color} stroke="#8B7355" strokeWidth="1.5" rx="2" />
    </>
  );
}

function LegsStanding({ color = '#4A6741' }: { color?: string }) {
  return (
    <>
      <rect x="40" y="140" width="14" height="38" fill={color} stroke="#8B7355" strokeWidth="1.5" rx="2" />
      <rect x="60" y="140" width="14" height="38" fill={color} stroke="#8B7355" strokeWidth="1.5" rx="2" />
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   主组件
   ═══════════════════════════════════════════════════════ */

export default function CharacterYuanan({
  className = '',
  pose = 'standing',
  expression = 'smile',
}: CharacterYuananProps) {
  const bodyColor = '#FDF6E3';
  const bodyStroke = '#8B7355';

  return (
    <motion.svg
      viewBox="0 0 116 200"
      className={className}
      animate={{ y: [0, -1.5, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* 阴影 */}
      <ellipse cx="58" cy="195" rx="40" ry="7" fill="#8B7355" opacity="0.2" />

      {/* ═══ 坐姿 — 单手托腮（苦恼） ═══ */}
      {pose === 'sitting-pensive' && (
        <>
          <LegsSitting />
          {/* 身体 */}
          <path d="M30 78 Q26 138 36 145 L80 145 Q90 138 86 78 Q58 68 30 78Z" fill={bodyColor} stroke={bodyStroke} strokeWidth="2.5" />
          {/* 领口 */}
          <path d="M48 78 Q58 90 68 78" stroke={bodyStroke} strokeWidth="1.5" fill="none" />
          {/* 手臂：右手托腮 */}
          <path d="M30 88 Q20 100 28 110" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <path d="M84 88 Q94 100 72 108 Q62 100 60 90" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <circle cx="28" cy="112" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          <circle cx="58" cy="92" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          <YuananHead expression={expression} />
        </>
      )}

      {/* ═══ 坐姿 — 握笔学习 ═══ */}
      {pose === 'sitting-studying' && (
        <>
          <LegsSitting color="#3D5A47" />
          {/* 身体 */}
          <path d="M30 78 Q26 138 36 145 L80 145 Q90 138 86 78 Q58 68 30 78Z" fill="#E0F7FA" stroke={bodyStroke} strokeWidth="2.5" />
          {/* 领口 */}
          <path d="M48 78 Q58 90 68 78" stroke={bodyStroke} strokeWidth="1.5" fill="none" />
          {/* 条纹 */}
          <path d="M34 95 Q58 101 82 95" stroke={bodyStroke} strokeWidth="1" fill="none" opacity="0.4" />
          {/* 手臂：握笔写字 */}
          <path d="M30 88 Q18 110 38 122" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <path d="M84 88 Q96 110 76 120" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <circle cx="40" cy="124" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          <circle cx="74" cy="122" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          {/* 笔 */}
          <rect x="38" y="118" width="3" height="12" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="0.8" transform="rotate(-20, 40, 124)" />
          <YuananHead expression={expression} />
        </>
      )}

      {/* ═══ 趴姿 — 哭泣 ═══ */}
      {pose === 'lying-crying' && (
        <>
          <LegsSitting color="#5D4E37" />
          {/* 身体前倾 */}
          <path d="M32 82 Q24 120 34 128 L78 128 Q88 120 84 82 Q58 72 32 82Z" fill={bodyColor} stroke={bodyStroke} strokeWidth="2.5" />
          {/* 手臂交叉趴在桌上 */}
          <path d="M32 92 Q18 108 36 115" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <path d="M84 92 Q98 108 80 115" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <rect x="28" y="112" width="58" height="8" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" rx="3" />
          {/* 头趴在手臂上 */}
          <motion.g
            animate={{ y: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ellipse cx="58" cy="108" rx="20" ry="14" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="2" />
            {/* 长发覆盖 */}
            <path d="M36 100 Q32 82 44 76 Q58 72 72 78 Q82 88 78 102 Q82 118 72 128 Q58 134 44 128 Q34 118 36 100" fill="#6B5B4F" stroke="#4A4035" strokeWidth="1.5" />
            {/* 露出的一只眼睛（闭着流泪） */}
            <path d="M48 105 Q52 103 56 105" stroke="#5D4037" strokeWidth="1.5" fill="none" />
            {/* 眼泪滴落 */}
            <motion.ellipse
              cx="52" cy="108"
              rx="2" ry="3"
              fill="#87CEEB"
              opacity="0.6"
              animate={{ cy: [108, 140, 108], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeIn' }}
            />
          </motion.g>
        </>
      )}

      {/* ═══ 抬头 — 擦眼泪 ═══ */}
      {pose === 'looking-up' && (
        <>
          <LegsSitting color="#5D4E37" />
          {/* 身体 */}
          <path d="M30 78 Q26 138 36 145 L80 145 Q90 138 86 78 Q58 68 30 78Z" fill={bodyColor} stroke={bodyStroke} strokeWidth="2.5" />
          {/* 右手擦眼泪 */}
          <path d="M84 88 Q98 100 82 108 Q70 102 68 92" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <circle cx="80" cy="106" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          {/* 左手垂下 */}
          <path d="M30 88 Q18 110 34 125" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <circle cx="36" cy="127" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          <YuananHead expression={expression} />
        </>
      )}

      {/* ═══ 站姿 — 兴奋举卷子 ═══ */}
      {pose === 'standing-excited' && (
        <>
          <LegsStanding color="#4A5568" />
          {/* 身体 */}
          <path d="M28 80 Q24 148 36 158 L80 158 Q92 148 88 80 Q58 70 28 80Z" fill="#E0F7FA" stroke={bodyStroke} strokeWidth="2.5" />
          {/* 领口 */}
          <path d="M48 80 Q58 92 68 80" stroke={bodyStroke} strokeWidth="1.5" fill="none" />
          {/* 双手举卷子 */}
          <path d="M28 92 Q15 70 22 55" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <path d="M88 92 Q101 70 94 55" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <circle cx="22" cy="52" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          <circle cx="94" cy="52" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          {/* 卷子 */}
          <rect x="18" y="22" width="80" height="35" fill="#FDF6E3" stroke={bodyStroke} strokeWidth="1.5" rx="2" />
          <line x1="26" y1="30" x2="90" y2="30" stroke={bodyStroke} strokeWidth="0.5" opacity="0.3" />
          <line x1="26" y1="36" x2="85" y2="36" stroke={bodyStroke} strokeWidth="0.5" opacity="0.3" />
          <line x1="26" y1="42" x2="88" y2="42" stroke={bodyStroke} strokeWidth="0.5" opacity="0.3" />
          {/* 及格线 */}
          <line x1="18" y1="50" x2="98" y2="50" stroke="#4A6741" strokeWidth="1.5" opacity="0.5" />
          {/* 蝴蝶 */}
          <g transform="translate(60, 32)">
            <motion.ellipse
              cx="0" cy="0" rx="6" ry="4"
              fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1"
              animate={{ scaleY: [1, 0.7, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
            <motion.ellipse
              cx="-4" cy="-2" rx="5" ry="3"
              fill="#E0F7FA" stroke={bodyStroke} strokeWidth="0.8"
              animate={{ scaleY: [1, 0.8, 1], rotate: [0, -5, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
            <motion.ellipse
              cx="4" cy="-2" rx="5" ry="3"
              fill="#E0F7FA" stroke={bodyStroke} strokeWidth="0.8"
              animate={{ scaleY: [1, 0.8, 1], rotate: [0, 5, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
            <path d="M0 0 L0 6" stroke={bodyStroke} strokeWidth="1" />
          </g>
          <YuananHead expression={expression} />
        </>
      )}

      {/* ═══ 站姿（通用） ═══ */}
      {pose === 'standing' && (
        <>
          <LegsStanding color="#4A5568" />
          {/* 身体 */}
          <path d="M28 80 Q24 148 36 158 L80 158 Q92 148 88 80 Q58 70 28 80Z" fill={bodyColor} stroke={bodyStroke} strokeWidth="2.5" />
          {/* 领口 */}
          <path d="M48 80 Q58 92 68 80" stroke={bodyStroke} strokeWidth="1.5" fill="none" />
          {/* 手臂自然下垂 */}
          <path d="M28 92 Q20 120 28 140" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <path d="M88 92 Q96 120 88 140" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <circle cx="28" cy="143" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          <circle cx="88" cy="143" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          <YuananHead expression={expression} />
        </>
      )}

      {/* ═══ 画画 ═══ */}
      {pose === 'painting' && (
        <>
          <LegsStanding color="#5D4E37" />
          {/* 身体 */}
          <path d="M28 80 Q24 148 36 158 L80 158 Q92 148 88 80 Q58 70 28 80Z" fill="#FDF6E3" stroke={bodyStroke} strokeWidth="2.5" />
          {/* 围裙 */}
          <path d="M32 90 L30 150 L86 150 L84 90" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1" opacity="0.5" />
          {/* 右手画笔 */}
          <path d="M88 92 Q100 100 90 75" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <circle cx="90" cy="72" r="4" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          {/* 画笔 */}
          <rect x="88" y="60" width="3" height="14" fill="#C4A77D" stroke={bodyStroke} strokeWidth="0.8" transform="rotate(-10, 90, 72)" />
          <circle cx="89" cy="58" r="2" fill="#FF69B4" />
          {/* 左手拿调色板 */}
          <path d="M28 92 Q18 110 35 108" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <ellipse cx="36" cy="108" rx="8" ry="5" fill="#C4A77D" stroke={bodyStroke} strokeWidth="1" />
          <circle cx="34" cy="107" r="2" fill="#87CEEB" />
          <circle cx="38" cy="107" r="2" fill="#FFD700" />
          <circle cx="36" cy="110" r="1.5" fill="#FF69B4" />
          <YuananHead expression={expression} />
        </>
      )}

      {/* ═══ 长椅 — 膝盖上放画本 ═══ */}
      {pose === 'bench' && (
        <>
          <LegsSitting color="#4A5568" />
          {/* 身体 */}
          <path d="M30 78 Q26 138 36 145 L80 145 Q90 138 86 78 Q58 68 30 78Z" fill="#E0F7FA" stroke={bodyStroke} strokeWidth="2.5" />
          {/* 画本放在膝盖上 */}
          <rect x="30" y="130" width="50" height="30" fill="#FDF6E3" stroke={bodyStroke} strokeWidth="1" rx="2" transform="rotate(-5, 55, 145)" />
          <path d="M38 135 Q50 132 62 134" stroke="#8B7355" strokeWidth="0.5" fill="none" opacity="0.4" />
          <path d="M40 142 Q52 139 64 141" stroke="#8B7355" strokeWidth="0.5" fill="none" opacity="0.4" />
          {/* 左手扶画本 */}
          <path d="M28 88 Q18 110 34 130" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <circle cx="34" cy="132" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          {/* 右手拿笔 */}
          <path d="M84 88 Q94 110 68 128" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <circle cx="66" cy="130" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          <rect x="64" y="122" width="3" height="10" fill="#C4A77D" stroke={bodyStroke} strokeWidth="0.6" transform="rotate(30, 66, 130)" />
          <YuananHead expression={expression} />
        </>
      )}

      {/* ═══ 窗前 — 感受阳光 ═══ */}
      {pose === 'window' && (
        <>
          <LegsStanding color="#4A5568" />
          {/* 身体 */}
          <path d="M28 80 Q24 148 36 158 L80 158 Q92 148 88 80 Q58 70 28 80Z" fill="#E0F7FA" stroke={bodyStroke} strokeWidth="2.5" />
          {/* 双手自然垂下 */}
          <path d="M28 92 Q20 120 28 142" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <path d="M88 92 Q96 120 88 142" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <circle cx="28" cy="145" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          <circle cx="88" cy="145" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          <YuananHead expression={expression} extraOffset={-2} />
        </>
      )}

      {/* ═══ 许愿 — 双手合十 ═══ */}
      {pose === 'wishing' && (
        <>
          <LegsStanding color="#4A5568" />
          {/* 身体 */}
          <path d="M28 80 Q24 148 36 158 L80 158 Q92 148 88 80 Q58 70 28 80Z" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="2.5" />
          {/* 双手合十 */}
          <path d="M50 92 Q55 105 52 112" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <path d="M66 92 Q61 105 64 112" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <path d="M52 112 Q58 115 64 112" stroke={bodyStroke} strokeWidth="1.5" fill="none" />
          <circle cx="52" cy="108" r="4" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.2" />
          <circle cx="64" cy="108" r="4" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.2" />
          {/* 闭眼（许愿时） */}
          <path d="M48 46 Q52 48 56 46" stroke="#5D4037" strokeWidth="1.5" fill="none" />
          <path d="M60 46 Q64 48 68 46" stroke="#5D4037" strokeWidth="1.5" fill="none" />
          {/* 嘴巴微笑 */}
          <path d="M54 60 Q58 64 62 60" stroke="#8B7355" strokeWidth="1.5" fill="none" />
        </>
      )}

      {/* ═══ 吹蜡烛 ═══ */}
      {pose === 'blowing' && (
        <>
          <LegsStanding color="#4A5568" />
          {/* 身体 */}
          <path d="M28 80 Q24 148 36 158 L80 158 Q92 148 88 80 Q58 70 28 80Z" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="2.5" />
          {/* 鼓起腮帮 */}
          <ellipse cx="58" cy="54" rx="12" ry="10" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="2" />
          {/* 鼓起的脸颊 */}
          <ellipse cx="48" cy="58" rx="6" ry="5" fill="#FFE4E1" stroke="#FFB6C1" strokeWidth="0.5" opacity="0.3" />
          <ellipse cx="68" cy="58" rx="6" ry="5" fill="#FFE4E1" stroke="#FFB6C1" strokeWidth="0.5" opacity="0.3" />
          {/* 闭紧的眼睛 */}
          <path d="M48 50 Q52 52 56 50" stroke="#5D4037" strokeWidth="1.5" fill="none" />
          <path d="M60 50 Q64 52 68 50" stroke="#5D4037" strokeWidth="1.5" fill="none" />
          {/* 吹气的嘴巴（O形） */}
          <ellipse cx="58" cy="64" rx="4" ry="3" fill="#8B7355" opacity="0.3" />
          {/* 吹出的气流 */}
          <motion.path
            d="M58 68 Q58 80 56 90"
            stroke="#E0F7FA"
            strokeWidth="1.5"
            fill="none"
            opacity="0.4"
            animate={{ d: ['M58 68 Q58 80 56 90', 'M58 68 Q60 82 62 92', 'M58 68 Q58 80 56 90'] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          {/* 长发 */}
          <path d="M44 44 Q40 28 52 24 Q58 20 68 26 Q76 36 72 46 Q76 60 70 74 Q62 78 54 74 Q46 78 42 74 Q38 60 44 44" fill="#6B5B4F" stroke="#4A4035" strokeWidth="1.2" />
          <path d="M50 28 Q54 24 58 26" stroke="#4A4035" strokeWidth="0.8" fill="none" />
          <path d="M58 24 Q64 26 66 32" stroke="#4A4035" strokeWidth="0.8" fill="none" />
          <path d="M42 44 Q38 58 42 72" stroke="#4A4035" strokeWidth="1" fill="none" />
          <path d="M74 44 Q78 58 74 72" stroke="#4A4035" strokeWidth="1" fill="none" />
          {/* 双手放在身侧 */}
          <path d="M28 92 Q20 120 28 142" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <path d="M88 92 Q96 120 88 142" stroke={bodyStroke} strokeWidth="2" fill="none" />
          <circle cx="28" cy="145" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
          <circle cx="88" cy="145" r="5" fill="#FFE4E1" stroke={bodyStroke} strokeWidth="1.5" />
        </>
      )}
    </motion.svg>
  );
}
