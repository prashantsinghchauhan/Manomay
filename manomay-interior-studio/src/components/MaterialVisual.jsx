import React from 'react';

/**
 * Editorial architectural material swatch visuals.
 * Used as honest, fast-loading visual concepts (never claiming to be actual completed client photos).
 */
export default function MaterialVisual({ type = 'wallpaper', className = 'h-48 w-full', label }) {
  const configs = {
    wallpaper: {
      bg: '#E9DFD3',
      svg: (
        <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="260" fill="#EAE1D5" />
          <defs>
            <pattern id="wp-linen" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M0 8h16M8 0v16" stroke="#DFD3C3" strokeWidth="0.6" opacity="0.6" />
            </pattern>
          </defs>
          <rect width="400" height="260" fill="url(#wp-linen)" />
          <path d="M60 260 C90 180, 140 130, 170 40" stroke="#6E7F6B" strokeWidth="2.5" fill="none" opacity="0.7" />
          <ellipse cx="122" cy="145" rx="28" ry="12" transform="rotate(-32 122 145)" fill="#8B9D87" opacity="0.55" />
          <ellipse cx="152" cy="105" rx="26" ry="11" transform="rotate(22 152 105)" fill="#6E7F6B" opacity="0.45" />
          <ellipse cx="105" cy="195" rx="30" ry="13" transform="rotate(18 105 195)" fill="#A3B09E" opacity="0.5" />
          <path d="M250 260 C270 190, 310 140, 340 60" stroke="#B66346" strokeWidth="2" fill="none" opacity="0.55" />
          <ellipse cx="295" cy="160" rx="26" ry="11" transform="rotate(-28 295 160)" fill="#C98A72" opacity="0.45" />
          <ellipse cx="322" cy="115" rx="24" ry="10" transform="rotate(24 322 115)" fill="#B66346" opacity="0.35" />
          <rect x="24" y="24" width="352" height="212" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.6" />
        </svg>
      ),
    },
    fabric: {
      bg: '#E6DDD2',
      svg: (
        <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="260" fill="#E8DFD5" />
          {[0, 44, 88, 132, 176, 220, 264, 308, 352].map((x, idx) => (
            <rect
              key={x}
              x={x}
              y="0"
              width="44"
              height="260"
              fill={idx % 2 === 0 ? '#DFD3C5' : '#EFE8DF'}
              opacity="0.85"
            />
          ))}
          <rect x="240" y="0" width="160" height="260" fill="#B66346" opacity="0.18" />
          <path d="M0 190 Q100 175 200 190 T400 185 L400 260 L0 260 Z" fill="#C7B6A2" opacity="0.4" />
        </svg>
      ),
    },
    blinds: {
      bg: '#EFE9E1',
      svg: (
        <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="260" fill="#F4EFE8" />
          {[20, 50, 80, 110, 140, 170, 200].map((y) => (
            <g key={y}>
              <rect x="30" y={y} width="340" height="20" rx="2" fill="#D9CEC0" />
              <rect x="30" y={y + 20} width="340" height="10" fill="#FAF7F2" opacity="0.9" />
            </g>
          ))}
          <line x1="350" y1="20" x2="350" y2="235" stroke="#5E5952" strokeWidth="2" />
          <circle cx="350" cy="238" r="5" fill="#B66346" />
        </svg>
      ),
    },
    louvers: {
      bg: '#C8A98E',
      svg: (
        <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="260" fill="#3B312B" />
          {Array.from({ length: 16 }).map((_, i) => (
            <g key={i}>
              <rect x={14 + i * 24} y="0" width="16" height="260" fill="#B88962" />
              <rect x={14 + i * 24} y="0" width="4" height="260" fill="#CFA47E" opacity="0.7" />
              <rect x={26 + i * 24} y="0" width="4" height="260" fill="#8C6241" opacity="0.7" />
            </g>
          ))}
        </svg>
      ),
    },
    greenery: {
      bg: '#556B52',
      svg: (
        <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="260" fill="#4E644B" />
          {[
            [60, 55, 42, '#6E856A'],
            [140, 80, 48, '#5E765A'],
            [230, 50, 46, '#7C9477'],
            [325, 75, 50, '#5B7257'],
            [90, 165, 52, '#789073'],
            [195, 175, 56, '#627A5E'],
            [305, 185, 52, '#728B6E'],
            [45, 225, 40, '#5A7056'],
            [360, 225, 44, '#6A8366'],
          ].map(([cx, cy, r, fill], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} fill={fill} opacity="0.88" />
          ))}
          <circle cx="170" cy="120" r="24" fill="#90A88A" opacity="0.45" />
          <circle cx="270" cy="135" r="28" fill="#8BA485" opacity="0.4" />
        </svg>
      ),
    },
    vinyl: {
      bg: '#DDD5CA',
      svg: (
        <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="260" fill="#DCD4C9" />
          <rect x="0" y="0" width="200" height="130" fill="#CFC6BA" />
          <rect x="200" y="0" width="200" height="130" fill="#E3DCD2" />
          <rect x="0" y="130" width="200" height="130" fill="#E5DFD6" />
          <rect x="200" y="130" width="200" height="130" fill="#C9C0B4" />
          <line x1="200" y1="0" x2="200" y2="260" stroke="#FAF7F2" strokeWidth="2" />
          <line x1="0" y1="130" x2="400" y2="130" stroke="#FAF7F2" strokeWidth="2" />
          <path d="M20 20h160M20 45h160M20 70h160M20 95h160" stroke="#BDB3A6" strokeWidth="1" opacity="0.6" />
          <path d="M220 155h160M220 180h160M220 205h160M220 230h160" stroke="#B6ACA0" strokeWidth="1" opacity="0.6" />
        </svg>
      ),
    },
    pvc: {
      bg: '#ECE7E0',
      svg: (
        <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="260" fill="#F1ECE4" />
          {[0, 80, 160, 240, 320].map((x) => (
            <g key={x}>
              <rect x={x} y="0" width="76" height="260" fill="#E8E1D7" />
              <line x1={x + 76} y1="0" x2={x + 76} y2="260" stroke="#CFC5B8" strokeWidth="2" />
            </g>
          ))}
          <path d="M20 210 Q140 165 250 190 T390 120" stroke="#C8B9A6" strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M10 110 Q130 85 260 115 T395 65" stroke="#D5C8B8" strokeWidth="1.5" fill="none" opacity="0.8" />
        </svg>
      ),
    },
    spc: {
      bg: '#C7A98B',
      svg: (
        <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="260" fill="#C9AD8E" />
          {[0, 52, 104, 156, 208].map((y, idx) => (
            <g key={y}>
              <rect x="0" y={y} width="400" height="50" fill={idx % 2 === 0 ? '#CCAFA0' : '#C3A280'} opacity="0.55" />
              <line x1="0" y1={y + 50} x2="400" y2={y + 50} stroke="#9E7E5D" strokeWidth="1.5" />
              <line x1={idx % 2 === 0 ? 150 : 260} y1={y} x2={idx % 2 === 0 ? 150 : 260} y2={y + 50} stroke="#9E7E5D" strokeWidth="1.5" />
            </g>
          ))}
        </svg>
      ),
    },
  };

  const visual = configs[type] || configs.wallpaper;

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: visual.bg }}>
      {visual.svg}
      {label && (
        <span className="absolute bottom-3 left-3 rounded-full bg-ink/75 px-3 py-1 text-xs font-medium tracking-wide text-sandstone backdrop-blur-sm">
          {label}
        </span>
      )}
    </div>
  );
}
