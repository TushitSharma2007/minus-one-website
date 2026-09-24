// Pure SVG neon outline icons matching the reference design exactly

export function IconController({ color = "#00d4ff", size = 60 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="30" cy="30" r="28" stroke={color} strokeWidth="1.5" opacity="0.3"/>
      <path d="M14 28c0-6 4-10 10-10h12c6 0 10 4 10 10v4c0 6-4 8-10 8H24c-6 0-10-2-10-8v-4z" stroke={color} strokeWidth="1.5" fill="none"/>
      <line x1="20" y1="26" x2="20" y2="30" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="18" y1="28" x2="22" y2="28" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="37" cy="27" r="1.5" fill={color}/>
      <circle cx="41" cy="29" r="1.5" fill={color}/>
      <circle cx="33" cy="29" r="1.5" fill={color}/>
      <circle cx="37" cy="31" r="1.5" fill={color}/>
      <path d="M26 34c0 0-2 4-6 4s-4-4-4-4" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M34 34c0 0 2 4 6 4s4-4 4-4" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function IconPool({ color = "#ff2d78", size = 60 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="30" cy="30" r="28" stroke={color} strokeWidth="1.5" opacity="0.3"/>
      <circle cx="30" cy="22" r="10" stroke={color} strokeWidth="1.5" fill="none"/>
      <circle cx="26" cy="26" r="2.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="30" cy="22" r="2.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="34" cy="26" r="2.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="28" cy="30" r="2.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="32" cy="30" r="2.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <line x1="18" y1="38" x2="42" y2="38" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="30" y1="32" x2="30" y2="38" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function IconCafe({ color = "#00d4ff", size = 60 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="30" cy="30" r="28" stroke={color} strokeWidth="1.5" opacity="0.3"/>
      <path d="M22 30h16v8c0 2-1 3-3 3H25c-2 0-3-1-3-3v-8z" stroke={color} strokeWidth="1.5" fill="none"/>
      <path d="M38 31h3c1.5 0 3 1 3 3s-1.5 3-3 3h-3" stroke={color} strokeWidth="1.5" fill="none"/>
      <line x1="20" y1="44" x2="40" y2="44" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M27 27c0 0 0-3 2-3s2-2 2-3" stroke={color} strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      <path d="M31 26c0 0 0-2 1.5-2.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

export function IconGroup({ color = "#ff2d78", size = 60 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="30" cy="30" r="28" stroke={color} strokeWidth="1.5" opacity="0.3"/>
      <circle cx="30" cy="22" r="5" stroke={color} strokeWidth="1.5" fill="none"/>
      <path d="M20 40c0-5.5 4.5-9 10-9s10 3.5 10 9" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <circle cx="20" cy="24" r="4" stroke={color} strokeWidth="1.2" fill="none"/>
      <path d="M13 40c0-4 3-7 7-7" stroke={color} strokeWidth="1.2" strokeLinecap="round" fill="none"/>
      <circle cx="40" cy="24" r="4" stroke={color} strokeWidth="1.2" fill="none"/>
      <path d="M47 40c0-4-3-7-7-7" stroke={color} strokeWidth="1.2" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

export function IconPS5({ color = "#00d4ff", size = 44 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <path d="M6 22c0-8 4-14 12-14h8c8 0 12 6 12 14v3c0 8-4 11-12 11H18c-8 0-12-3-12-11v-3z" stroke={color} strokeWidth="1.5" fill="none"/>
      <line x1="13" y1="20" x2="13" y2="24" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="11" y1="22" x2="15" y2="22" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="30" cy="20" r="1.5" fill={color}/>
      <circle cx="33" cy="22.5" r="1.5" fill={color}/>
      <circle cx="27" cy="22.5" r="1.5" fill={color}/>
      <circle cx="30" cy="25" r="1.5" fill={color}/>
      <rect x="20" y="19" width="4" height="6" rx="1" stroke={color} strokeWidth="1" fill="none"/>
    </svg>
  );
}

export function IconPS4({ color = "#ff2d78", size = 44 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <path d="M6 22c0-8 4-14 12-14h8c8 0 12 6 12 14v3c0 8-4 11-12 11H18c-8 0-12-3-12-11v-3z" stroke={color} strokeWidth="1.5" fill="none"/>
      <line x1="13" y1="20" x2="13" y2="24" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="11" y1="22" x2="15" y2="22" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="30" cy="20" r="1.5" fill={color}/>
      <circle cx="33" cy="22.5" r="1.5" fill={color}/>
      <circle cx="27" cy="22.5" r="1.5" fill={color}/>
      <circle cx="30" cy="25" r="1.5" fill={color}/>
      <circle cx="22" cy="21" r="2" stroke={color} strokeWidth="1" fill="none"/>
    </svg>
  );
}

export function IconPoolBall({ color = "#00d4ff", size = 44 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="16" stroke={color} strokeWidth="1.5" fill="none"/>
      <circle cx="19" cy="20" r="3" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="22" cy="14" r="3" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="25" cy="20" r="3" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="22" cy="26" r="3" stroke={color} strokeWidth="1.2" fill="none"/>
    </svg>
  );
}

export function IconSnooker({ color = "#ff2d78", size = 44 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <circle cx="19" cy="21" r="2.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="25" cy="21" r="2.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="22" cy="16" r="2.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="16" cy="26" r="2.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="22" cy="26" r="2.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <circle cx="28" cy="26" r="2.5" stroke={color} strokeWidth="1.2" fill="none"/>
      <line x1="22" y1="32" x2="22" y2="38" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="14" y1="38" x2="30" y2="38" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function IconPrivate({ color = "#9b59b6", size = 44 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <rect x="10" y="8" width="24" height="32" rx="2" stroke={color} strokeWidth="1.5" fill="none"/>
      <rect x="22" y="8" width="12" height="32" rx="2" stroke={color} strokeWidth="1.5" fill="none"/>
      <circle cx="20" cy="24" r="2" stroke={color} strokeWidth="1.2" fill="none"/>
      <line x1="20" y1="26" x2="20" y2="30" stroke={color} strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  );
}
