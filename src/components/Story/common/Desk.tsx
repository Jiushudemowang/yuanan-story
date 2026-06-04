interface DeskProps {
  variant?: 'default' | 'with-math' | 'with-painting' | 'with-exam';
}

export default function Desk({ variant = 'default' }: DeskProps) {
  return (
    <svg viewBox="0 0 360 130" className="w-full h-full">
      {/* 桌面 */}
      <rect x="12" y="22" width="336" height="14" fill="#C4A77D" stroke="#8B7355" strokeWidth="2.5" rx="2" />
      {/* 桌腿 */}
      <rect x="28" y="36" width="12" height="88" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" />
      <rect x="320" y="36" width="12" height="88" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" />
      {/* 桌腿阴影 */}
      <rect x="22" y="122" width="24" height="6" fill="#8B7355" opacity="0.2" rx="3" />
      <rect x="314" y="122" width="24" height="6" fill="#8B7355" opacity="0.2" rx="3" />

      {/* 书本（打开的书） */}
      <g transform="translate(45, 8)">
        <path d="M0 14 Q28 6 55 14 L55 22 Q28 14 0 22Z" fill="#FDF6E3" stroke="#8B7355" strokeWidth="1.5" />
        <path d="M55 14 Q82 6 110 14 L110 22 Q82 14 55 22Z" fill="#FDF6E3" stroke="#8B7355" strokeWidth="1.5" />
        <line x1="12" y1="16" x2="44" y2="16" stroke="#8B7355" strokeWidth="0.8" opacity="0.4" />
        <line x1="12" y1="19" x2="38" y2="19" stroke="#8B7355" strokeWidth="0.8" opacity="0.4" />
        <line x1="66" y1="16" x2="98" y2="16" stroke="#8B7355" strokeWidth="0.8" opacity="0.4" />
        <line x1="66" y1="19" x2="92" y2="19" stroke="#8B7355" strokeWidth="0.8" opacity="0.4" />

        {variant === 'with-math' && (
          <text x="18" y="17" fontSize="5" fill="#8B7355" opacity="0.6">y = ax² + bx</text>
        )}
        {variant === 'with-exam' && (
          <>
            <line x1="20" y1="12" x2="90" y2="12" stroke="#8B7355" strokeWidth="0.5" opacity="0.3" />
            <line x1="20" y1="15" x2="85" y2="15" stroke="#8B7355" strokeWidth="0.5" opacity="0.3" />
          </>
        )}
      </g>

      {/* 手机 */}
      <g transform="translate(170, 6)">
        <rect x="0" y="0" width="20" height="14" rx="3" fill="#5D4E37" stroke="#8B7355" strokeWidth="1.2" />
        <rect x="2" y="2" width="16" height="10" fill="#E0F7FA" opacity="0.5" />
        <circle cx="10" cy="14.5" r="1.2" fill="#8B7355" />
      </g>

      {/* 铅笔 */}
      <g transform="translate(230, 10)">
        <rect x="0" y="0" width="32" height="5" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1" rx="1" />
        <path d="M32 0 L38 2.5 L32 5Z" fill="#8B7355" />
        <rect x="-4" y="0" width="4" height="5" fill="#FFE4E1" stroke="#8B7355" strokeWidth="0.8" />
      </g>

      {/* 水杯 */}
      <g transform="translate(295, 4)">
        <path d="M2 0 L5 16 L17 16 L20 0Z" fill="#E0F7FA" stroke="#8B7355" strokeWidth="1.5" opacity="0.5" />
        <ellipse cx="11" cy="0" rx="9" ry="2.5" fill="none" stroke="#8B7355" strokeWidth="1" />
        <path d="M4 6 L6 14 L16 14 L18 6Z" fill="#87CEEB" opacity="0.35" />
        <ellipse cx="11" cy="6" rx="7" ry="1.5" fill="#87CEEB" opacity="0.3" />
      </g>

      {/* 草稿纸（数学场景特有） */}
      {variant === 'with-math' && (
        <g transform="translate(120, 4)">
          <rect x="0" y="0" width="40" height="16" fill="#FDF6E3" stroke="#8B7355" strokeWidth="0.8" opacity="0.8" rx="1" />
          {/* 抛物线草图 */}
          <path d="M5 12 Q20 2 35 12" stroke="#8B7355" strokeWidth="0.6" fill="none" opacity="0.4" />
          {/* 远山轮廓叠加 */}
          <path d="M8 10 L15 5 L22 8 L30 4 L35 10" stroke="#D4A574" strokeWidth="0.5" fill="none" opacity="0.3" />
        </g>
      )}

      {/* 颜料盘（画室场景特有） */}
      {variant === 'with-painting' && (
        <g transform="translate(120, 2)">
          <ellipse cx="20" cy="10" rx="18" ry="10" fill="#FDF6E3" stroke="#8B7355" strokeWidth="1" />
          <circle cx="10" cy="8" r="4" fill="#FFB6C1" stroke="#8B7355" strokeWidth="0.5" />
          <circle cx="18" cy="6" r="4" fill="#87CEEB" stroke="#8B7355" strokeWidth="0.5" />
          <circle cx="26" cy="8" r="4" fill="#FFD700" stroke="#8B7355" strokeWidth="0.5" />
          <circle cx="14" cy="13" r="4" fill="#98FB98" stroke="#8B7355" strokeWidth="0.5" />
          <circle cx="24" cy="13" r="4" fill="#E6E6FA" stroke="#8B7355" strokeWidth="0.5" />
        </g>
      )}

      {/* 准考证（高考场景特有） */}
      {variant === 'with-exam' && (
        <g transform="translate(120, 4)">
          <rect x="0" y="0" width="30" height="18" fill="#FDF6E3" stroke="#8B7355" strokeWidth="1" rx="1" />
          <line x1="4" y1="5" x2="26" y2="5" stroke="#8B7355" strokeWidth="0.5" opacity="0.4" />
          <line x1="4" y1="9" x2="20" y2="9" stroke="#8B7355" strokeWidth="0.5" opacity="0.4" />
          <line x1="4" y1="13" x2="22" y2="13" stroke="#8B7355" strokeWidth="0.5" opacity="0.4" />
          <text x="6" y="16" fontSize="3" fill="#8B7355" opacity="0.5">准考证</text>
        </g>
      )}
    </svg>
  );
}
