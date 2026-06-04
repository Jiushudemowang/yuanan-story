export default function Bookshelf() {
  return (
    <svg viewBox="0 0 90 180" className="w-full h-full"
    >
      <rect x="6" y="6" width="78" height="168" fill="none" stroke="#8B7355" strokeWidth="2.5" rx="2" />
      <line x1="6" y1="62" x2="84" y2="62" stroke="#8B7355" strokeWidth="2" />
      <line x1="6" y1="118" x2="84" y2="118" stroke="#8B7355" strokeWidth="2" />

      {/* 第一层书 */}
      <rect x="14" y="22" width="11" height="38" fill="#E0F7FA" stroke="#8B7355" strokeWidth="1" />
      <rect x="27" y="16" width="9" height="44" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1" />
      <rect x="38" y="24" width="13" height="36" fill="#FDF6E3" stroke="#8B7355" strokeWidth="1" />
      <rect x="53" y="18" width="10" height="42" fill="#E6E6FA" stroke="#8B7355" strokeWidth="1" />
      <rect x="65" y="26" width="12" height="34" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1" />

      {/* 第二层书 */}
      <rect x="18" y="76" width="10" height="38" fill="#FFE4E1" stroke="#8B7355" strokeWidth="1" />
      <rect x="30" y="70" width="12" height="44" fill="#E0F7FA" stroke="#8B7355" strokeWidth="1" />
      <rect x="44" y="78" width="9" height="36" fill="#FDF6E3" stroke="#8B7355" strokeWidth="1" />
      <rect x="56" y="72" width="11" height="42" fill="#E6E6FA" stroke="#8B7355" strokeWidth="1" />

      {/* 第三层 — 小盆栽 */}
      <rect x="24" y="128" width="16" height="16" fill="#C4A77D" stroke="#8B7355" strokeWidth="1.5" rx="2" />
      <path d="M32 128 Q26 112 32 105 Q38 112 32 128" fill="#4A6741" stroke="#8B7355" strokeWidth="1" />
      <path d="M32 128 Q24 118 26 110" fill="#4A6741" stroke="#8B7355" strokeWidth="1" opacity="0.7" />
      <path d="M32 128 Q40 118 38 110" fill="#4A6741" stroke="#8B7355" strokeWidth="1" opacity="0.7" />
    </svg>
  );
}
