export default function Floor() {
  return (
    <svg viewBox="0 0 800 80" className="w-full h-full" preserveAspectRatio="none">
      <rect x="0" y="0" width="800" height="80" fill="#F0E0CC" opacity="0.4" />
      {[0, 100, 200, 300, 400, 500, 600, 700, 800].map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="80" stroke="#8B7355" strokeWidth="0.6" opacity="0.12" />
      ))}
      <line x1="0" y1="25" x2="800" y2="25" stroke="#8B7355" strokeWidth="0.5" opacity="0.08" />
      <line x1="0" y1="50" x2="800" y2="50" stroke="#8B7355" strokeWidth="0.5" opacity="0.08" />
    </svg>
  );
}
