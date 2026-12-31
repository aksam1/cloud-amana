// Shared small shapes: the 8-point star (khatam), a field of stars, a divider, badges and icons.

export function starPath(r = 30, inner = 0.76) {
  // Two overlapping squares = the classic eight-pointed khatam outline.
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const a = (Math.PI / 8) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * inner;
    pts.push(`${(Math.cos(a) * rad).toFixed(2)},${(Math.sin(a) * rad).toFixed(2)}`);
  }
  return `M${pts.join(' L')} Z`;
}

// where the stars stand: fixed, so a page never shifts between two drawings of it
const scatter = (n) => Math.abs(Math.sin(n) * 43758.5453) % 1;
const FIELD = Array.from({ length: 54 }, (_, i) => ({ x: scatter(i * 12.9898 + 1) * 100, y: scatter(i * 78.233 + 2) * 100, r: i % 9 === 0 ? 5 : i % 3 === 0 ? 3.4 : 2.2, c: ['#fff9ee', '#ffd968', '#b9a2ff'][i % 3], o: 0.35 + ((i * 13) % 50) / 100 }));

/** A few round stars over a dark page. A star is a zero-length stroke, so it stays round on any shape of screen. */
export function GeoField({ opacity = 1, className = 'absolute inset-0 h-full w-full' }) {
  return (
    <svg className={`pointer-events-none ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" opacity={opacity}>
      {FIELD.map((f, i) => (
        <path key={i} d={`M${f.x.toFixed(2)} ${f.y.toFixed(2)}h0`} stroke={f.c} strokeWidth={f.r} strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity={f.o} />
      ))}
    </svg>
  );
}

/** A small break between two parts of a page: three round dots. */
export function Rule({ className = '' }) {
  return (
    <svg viewBox="0 0 60 14" className={className} aria-hidden="true">
      <circle cx="14" cy="7" r="4" fill="#ff6d6a" />
      <circle cx="30" cy="7" r="4" fill="#ffc53d" />
      <circle cx="46" cy="7" r="4" fill="#1fc7b6" />
    </svg>
  );
}

const SOURCE = {
  quran: { label: 'Quran', tone: 'bg-gold text-ink' },
  tradition: { label: 'Tradition', tone: 'bg-[#ffb59c] text-ink' },
  mixed: { label: 'Quran + tradition', tone: 'bg-[#8fe3d9] text-ink' },
  hadith: { label: 'Quran + sahih hadith', tone: 'bg-[#8fe3d9] text-ink' },
};

export function SourceBadge({ source = 'quran', className = '' }) {
  const s = SOURCE[source] || SOURCE.quran;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-body text-[0.9rem] font-bold leading-tight ${s.tone} ${className}`}>
      <svg viewBox="-8 -8 16 16" className="h-2.5 w-2.5" aria-hidden="true">
        <path d={starPath(7.5, 0.62)} fill="currentColor" />
      </svg>
      {s.label}
    </span>
  );
}

const ICONS = {
  home: 'M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5',
  pyramid: 'M12 3.5L3 19.5h18zM7 12.5h10M5 16h14',
  bars: 'M5 20v-7M12 20V5M19 20v-10',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  play: 'M7 4.5v15l12-7.5z',
  pause: 'M7 4h3.5v16H7zM13.5 4H17v16h-3.5z',
  next: 'M5 4.5v15l10-7.5zM17 4.5h2.5v15H17z',
  prev: 'M19 4.5v15L9 12zM4.5 4.5H7v15H4.5z',
  soundOn: 'M4 9h4l5-4v14l-5-4H4zM16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12',
  soundOff: 'M4 9h4l5-4v14l-5-4H4zM16.5 9.5l5 5M21.5 9.5l-5 5',
  auto: 'M4 12a8 8 0 0113.6-5.7M20 12a8 8 0 01-13.6 5.7M17.5 3v4h-4M6.5 21v-4h4',
  help: 'M9.2 9a2.9 2.9 0 115.1 1.9c-.9.9-2.3 1.5-2.3 3.1M12 17.6v.4',
  close: 'M6 6l12 12M18 6L6 18',
  chevron: 'M6 9l6 6 6-6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  target: 'M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 110 8 4 4 0 010-8z',
  list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  book: 'M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 004 21.5zM4 5.5v16M8 7h8',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
};

export function Icon({ name, className = 'h-5 w-5', filled = false }) {
  const solid = filled || name === 'play' || name === 'pause' || name === 'next' || name === 'prev';
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill={solid ? 'currentColor' : 'none'} stroke={solid ? 'none' : 'currentColor'} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d={ICONS[name]} />
    </svg>
  );
}
