export function SkyboundLogo({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#3989D9" fillOpacity="0.2" />
      <rect x="2" y="2" width="60" height="60" rx="14" stroke="#3989D9" strokeOpacity="0.45" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="20" stroke="#E9F3FC" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M50 18L13 31.5L26 35.5L30.5 48.5L37.5 39L46 44L50 18Z" fill="#3989D9" />
      <path d="M50 18L26 35.5L37.5 39L50 18Z" fill="#E9F3FC" />
    </svg>
  );
}

export function HeroPlaneIllustration({ className = 'w-48 h-28' }) {
  return (
    <svg viewBox="0 0 280 140" fill="none" className={className} aria-hidden="true">
      {/* Subtle radar / horizon arcs */}
      <circle cx="215" cy="95" r="72" stroke="#E9F3FC" strokeOpacity="0.08" strokeWidth="1.5" />
      <circle cx="215" cy="95" r="50" stroke="#3989D9" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="4 4" />
      {/* Flight contrail */}
      <path
        d="M12 108C75 94 128 74 185 44"
        stroke="url(#contrail)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
      {/* Soft clouds */}
      <path
        d="M150 116C150 108 158 102 167 104C171 96 183 94 191 100C199 98 208 104 209 112C214 113 218 117 218 122H144C144 118 147 116 150 116Z"
        fill="#E9F3FC"
        fillOpacity="0.14"
      />
      <path
        d="M35 125C35 119 41 115 48 117C52 111 61 110 67 115C73 114 79 119 79 125H35Z"
        fill="#E9F3FC"
        fillOpacity="0.1"
      />
      {/* Sleek stylized jet */}
      <g transform="translate(182 26) rotate(-18)">
        <path d="M58 18C62 18 65 20 65 22C65 24 62 26 58 26H12L4 22L12 18H58Z" fill="#E9F3FC" />
        <path d="M36 18L20 2H28L48 18H36Z" fill="#3989D9" />
        <path d="M36 26L20 42H28L48 26H36Z" fill="#7AB8F5" />
        <path d="M12 18L4 10H10L19 18H12Z" fill="#3989D9" />
        <path d="M54 19.5C57.5 19.5 60 20.5 60.5 22C58 22 55 21.5 53 20.5L54 19.5Z" fill="#101D32" fillOpacity="0.65" />
      </g>
      {/* Distant stars */}
      <circle cx="42" cy="28" r="2" fill="#E9F3FC" fillOpacity="0.55" />
      <circle cx="104" cy="18" r="1.5" fill="#E9F3FC" fillOpacity="0.4" />
      <circle cx="138" cy="42" r="2" fill="#7AB8F5" fillOpacity="0.6" />
      <circle cx="246" cy="24" r="1.5" fill="#E9F3FC" fillOpacity="0.5" />
      <defs>
        <linearGradient id="contrail" x1="12" y1="108" x2="185" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E9F3FC" stopOpacity="0" />
          <stop offset="1" stopColor="#7AB8F5" stopOpacity="0.85" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CloudShape({ className = 'w-40 h-16', opacity = 0.16 }) {
  return (
    <svg viewBox="0 0 180 70" fill="none" className={className} aria-hidden="true">
      <path
        d="M22 62C10 62 2 54 2 44C2 34 10 26 20 26C24 13 36 4 50 4C62 4 72 10 78 20C82 17 88 15 94 15C108 15 119 24 123 36C127 33 132 31 138 31C152 31 164 42 164 55C164 57.5 163.5 60 162.5 62H22Z"
        fill="#E9F3FC"
        fillOpacity={opacity}
      />
    </svg>
  );
}

export function GlidingPlane({ className = 'w-16 h-8' }) {
  return (
    <svg viewBox="0 0 120 56" fill="none" className={className} aria-hidden="true">
      <path d="M18 30L0 26L14 23L38 22L28 4L38 4L58 22H92C104 22 114 25 114 28C114 31 104 34 92 34H58L38 52H28L38 34H18Z" fill="#E9F3FC" />
      <path d="M38 22L28 4H38L58 22H38Z" fill="#7AB8F5" />
      <path d="M14 23L4 12H12L24 22.5L14 23Z" fill="#3989D9" />
      <path d="M98 25C103 25 107 26.5 108 28H97V25H98Z" fill="#101D32" fillOpacity="0.6" />
    </svg>
  );
}
