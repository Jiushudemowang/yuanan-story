import { motion } from 'framer-motion';

interface WindowProps {
  variant?: 'day' | 'night' | 'dawn' | 'curtains-closed';
}

export default function Window({ variant = 'day' }: WindowProps) {
  const skyColor = {
    day: '#E0F7FA',
    night: '#16213E',
    dawn: '#FFE4B5',
    'curtains-closed': '#8B7355',
  };

  const cloudOpacity = variant === 'night' ? 0.15 : 0.25;

  return (
    <svg viewBox="0 0 200 300" className="w-full h-full">
      {/* 窗外天空 */}
      <rect x="0" y="0" width="200" height="300" fill={skyColor[variant]} opacity={variant === 'curtains-closed' ? 0.1 : 0.35} />

      {variant !== 'curtains-closed' && (
        <>
          {/* 远处的云 */}
          <motion.path
            d="M25 70 Q42 48 65 64 Q82 42 105 58 Q122 46 140 62"
            stroke="#8B7355"
            strokeWidth="1.5"
            fill="none"
            opacity={cloudOpacity}
            animate={{ x: [-6, 6, -6] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M130 100 Q148 78 170 94 Q188 72 200 88"
            stroke="#8B7355"
            strokeWidth="1.5"
            fill="none"
            opacity={cloudOpacity * 0.7}
            animate={{ x: [6, -6, 6] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* 窗外的树 */}
          <path d="M15 300 L20 235 Q5 215 28 205 Q18 182 40 177 Q35 155 58 150" stroke="#8B7355" strokeWidth="2" fill="none" opacity={variant === 'night' ? 0.2 : 0.35} />
          <path d="M175 300 L170 245 Q192 225 182 215 Q198 198 188 188" stroke="#8B7355" strokeWidth="2" fill="none" opacity={variant === 'night' ? 0.15 : 0.25} />

          {variant === 'night' && (
            <>
              {/* 星星 */}
              <circle cx="40" cy="50" r="1.5" fill="#D4AF37" opacity="0.6" />
              <circle cx="80" cy="30" r="1" fill="#D4AF37" opacity="0.4" />
              <circle cx="140" cy="60" r="1.5" fill="#D4AF37" opacity="0.5" />
              <circle cx="170" cy="40" r="1" fill="#D4AF37" opacity="0.3" />
              {/* 弯月 */}
              <path d="M150 45 Q160 35 150 25 Q155 35 150 45" fill="#FFE4B5" stroke="#8B7355" strokeWidth="0.5" opacity="0.5" />
            </>
          )}

          {variant === 'dawn' && (
            <>
              {/* 朝阳 */}
              <motion.circle
                cx="160" cy="80" r="20"
                fill="#FFD700"
                opacity="0.3"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
            </>
          )}
        </>
      )}

      {/* 窗框 */}
      <rect x="8" y="8" width="184" height="284" fill="none" stroke="#8B7355" strokeWidth="4" rx="2" />
      <line x1="100" y1="8" x2="100" y2="292" stroke="#8B7355" strokeWidth="3" />
      <line x1="8" y1="150" x2="192" y2="150" stroke="#8B7355" strokeWidth="3" />

      {/* 窗帘 */}
      {variant !== 'curtains-closed' && (
        <>
          <motion.path
            d="M8 8 Q28 85 12 160 Q24 215 8 292"
            fill="#FFE4E1"
            stroke="#8B7355"
            strokeWidth="1.5"
            opacity="0.55"
            initial={{ d: 'M8 8 Q28 85 12 160 Q24 215 8 292' }}
            animate={{ d: ['M8 8 Q28 85 12 160 Q24 215 8 292', 'M8 8 Q30 87 14 162 Q26 217 8 292', 'M8 8 Q28 85 12 160 Q24 215 8 292'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M192 8 Q172 85 188 160 Q176 215 192 292"
            fill="#FFE4E1"
            stroke="#8B7355"
            strokeWidth="1.5"
            opacity="0.55"
            initial={{ d: 'M192 8 Q172 85 188 160 Q176 215 192 292' }}
            animate={{ d: ['M192 8 Q172 85 188 160 Q176 215 192 292', 'M192 8 Q170 87 186 162 Q174 217 192 292', 'M192 8 Q172 85 188 160 Q176 215 192 292'] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}

      {variant === 'curtains-closed' && (
        <>
          <rect x="8" y="8" width="88" height="284" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1.5" opacity="0.7" />
          <rect x="104" y="8" width="88" height="284" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1.5" opacity="0.7" />
          {/* 窗帘褶皱 */}
          {[20, 40, 60, 80].map((x) => (
            <line key={x} x1={x} y1="8" x2={x} y2="292" stroke="#8B7355" strokeWidth="0.5" opacity="0.3" />
          ))}
          {[120, 140, 160, 180].map((x) => (
            <line key={x} x1={x} y1="8" x2={x} y2="292" stroke="#8B7355" strokeWidth="0.5" opacity="0.3" />
          ))}
        </>
      )}

      {/* 窗台 */}
      <rect x="0" y="285" width="200" height="15" fill="#C4A77D" stroke="#8B7355" strokeWidth="2" rx="2" />
      {/* 窗台上的小盆栽 */}
      <rect x="140" y="270" width="14" height="15" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" rx="2" />
      <path d="M147 270 Q142 255 147 248 Q152 255 147 270" fill="#4A6741" stroke="#8B7355" strokeWidth="1" />
      <path d="M147 270 Q140 260 142 252" fill="#4A6741" stroke="#8B7355" strokeWidth="1" opacity="0.7" />
      <path d="M147 270 Q154 260 152 252" fill="#4A6741" stroke="#8B7355" strokeWidth="1" opacity="0.7" />
    </svg>
  );
}
