import { motion } from 'framer-motion';

interface CharacterMeProps {
  className?: string;
  variant?: 'sitting' | 'standing' | 'side';
  expression?: 'smile' | 'serious' | 'surprised' | 'thoughtful';
}

export default function CharacterMe({
  className = '',
  variant = 'sitting',
  expression = 'smile',
}: CharacterMeProps) {
  const eyeOffsetY = expression === 'surprised' ? -1 : 0;
  const mouthPath = {
    smile: 'M54 58 Q60 65 66 58',
    serious: 'M56 62 Q60 62 64 62',
    surprised: 'M57 60 Q60 63 63 60 Q60 57 57 60',
    thoughtful: 'M56 62 Q60 64 64 61',
  }[expression];

  return (
    <motion.svg
      viewBox="0 0 120 190"
      className={className}
      animate={{ y: [0, -2.5, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* 阴影 */}
      <ellipse cx="60" cy="182" rx="38" ry="7" fill="#8B7355" opacity="0.2" />

      {variant === 'sitting' && (
        <>
          {/* 椅子背 */}
          <rect x="25" y="75" width="70" height="8" rx="3" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" opacity="0.6" />
          {/* 腿 */}
          <rect x="40" y="135" width="15" height="40" fill="#4A5568" stroke="#8B7355" strokeWidth="1.5" rx="2" />
          <rect x="65" y="135" width="15" height="40" fill="#4A5568" stroke="#8B7355" strokeWidth="1.5" rx="2" />
        </>
      )}

      {variant === 'standing' && (
        <>
          {/* 腿 */}
          <rect x="40" y="140" width="15" height="38" fill="#4A5568" stroke="#8B7355" strokeWidth="1.5" rx="2" />
          <rect x="65" y="140" width="15" height="38" fill="#4A5568" stroke="#8B7355" strokeWidth="1.5" rx="2" />
        </>
      )}

      {variant === 'side' && (
        <>
          {/* 侧身的腿 */}
          <rect x="45" y="140" width="14" height="38" fill="#4A5568" stroke="#8B7355" strokeWidth="1.5" rx="2" />
          <rect x="62" y="140" width="12" height="38" fill="#4A5568" stroke="#8B7355" strokeWidth="1.5" rx="2" />
        </>
      )}

      {/* 身体/T恤 */}
      <path d="M33 78 Q28 138 38 145 L82 145 Q92 138 87 78 Q60 68 33 78Z" fill="#E0F7FA" stroke="#8B7355" strokeWidth="2.5" />
      {/* 领口 */}
      <path d="M50 78 Q60 90 70 78" stroke="#8B7355" strokeWidth="1.5" fill="none" />
      {/* 衣服条纹 */}
      <path d="M36 98 Q60 104 84 98" stroke="#8B7355" strokeWidth="1" fill="none" opacity="0.4" />
      <path d="M38 118 Q60 124 82 118" stroke="#8B7355" strokeWidth="1" fill="none" opacity="0.4" />

      {/* 手臂 */}
      {variant === 'sitting' && (
        <>
          <path d="M33 88 Q18 108 33 120" stroke="#8B7355" strokeWidth="2" fill="none" />
          <path d="M87 88 Q102 108 87 120" stroke="#8B7355" strokeWidth="2" fill="none" />
          <circle cx="33" cy="123" r="5.5" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1.5" />
          <circle cx="87" cy="123" r="5.5" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1.5" />
        </>
      )}
      {variant === 'standing' && (
        <>
          <path d="M33 88 Q20 115 28 135" stroke="#8B7355" strokeWidth="2" fill="none" />
          <path d="M87 88 Q100 115 92 135" stroke="#8B7355" strokeWidth="2" fill="none" />
          <circle cx="28" cy="138" r="5.5" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1.5" />
          <circle cx="92" cy="138" r="5.5" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1.5" />
        </>
      )}

      {/* 脖子 */}
      <rect x="55" y="60" width="10" height="12" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1" />

      {/* 头 */}
      <circle cx="60" cy="48" r="23" fill="#FFE4E1" stroke="#8B7355" strokeWidth="2.5" />

      {/* 头发 */}
      <path d="M37 43 Q34 22 50 18 Q60 14 74 21 Q80 33 78 47" fill="#5D4E37" stroke="#3D3225" strokeWidth="1.5" />
      <path d="M41 26 Q50 16 62 19" stroke="#3D3225" strokeWidth="1" fill="none" opacity="0.6" />
      <path d="M56 20 Q68 16 75 25" stroke="#3D3225" strokeWidth="1" fill="none" opacity="0.6" />
      {/* 翘起的一撮 */}
      <motion.path
        d="M63 18 Q70 6 75 14"
        stroke="#5D4E37"
        strokeWidth="2.5"
        fill="none"
        initial={{ d: 'M63 18 Q70 6 75 14' }}
        animate={{ d: ['M63 18 Q70 6 75 14', 'M63 18 Q72 4 77 12', 'M63 18 Q70 6 75 14'] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* 眼睛（带眨眼） */}
      <motion.g
        animate={{ scaleY: [1, 0.08, 1] }}
        transition={{ duration: 4, repeat: Infinity, repeatDelay: 3 }}
        style={{ transformOrigin: '60px 48px' }}
      >
        <circle cx="51" cy={46 + eyeOffsetY} r="3.5" fill="#5D4037" />
        <circle cx="69" cy={46 + eyeOffsetY} r="3.5" fill="#5D4037" />
      </motion.g>
      {/* 眼神光 */}
      <circle cx="52" cy="45" r="1.2" fill="white" />
      <circle cx="70" cy="45" r="1.2" fill="white" />

      {/* 眉毛 */}
      <path d="M46 38 Q51 35 56 38" stroke="#5D4037" strokeWidth="1.5" fill="none" />
      <path d="M64 38 Q69 35 74 38" stroke="#5D4037" strokeWidth="1.5" fill="none" />

      {/* 嘴巴 */}
      <path d={mouthPath} stroke="#8B7355" strokeWidth="1.8" fill="none" />
    </motion.svg>
  );
}
