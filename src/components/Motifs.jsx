import React from 'react';

export function RibbonBowSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 64"
      width="120"
      height="64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M60 28C43 6 12 6 9 23C6 39 33 43 60 28Z"
        fill="#F7C6D6"
        stroke="#B8295C"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M60 28C77 6 108 6 111 23C114 39 87 43 60 28Z"
        fill="#F7C6D6"
        stroke="#B8295C"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M55 32L37 60L51 54L59 35Z"
        fill="#E76B94"
        stroke="#B8295C"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M65 32L83 60L69 54L61 35Z"
        fill="#E76B94"
        stroke="#B8295C"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="60" cy="29" r="9" fill="#B8295C" />
      <circle cx="57.5" cy="26.5" r="2.2" fill="#FDE2EA" />
    </svg>
  );
}

export function HoneyBeeSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 42"
      width="30"
      height="26"
      fill="none"
      aria-hidden="true"
    >
      {/* Delicate wings */}
      <ellipse cx="20" cy="11" rx="7" ry="9" transform="rotate(-18 20 11)" fill="#FFF8F9" stroke="#E76B94" strokeWidth="2.2" />
      <ellipse cx="29" cy="11" rx="7" ry="9" transform="rotate(18 29 11)" fill="#FFF8F9" stroke="#E76B94" strokeWidth="2.2" />
      {/* Cute round body */}
      <ellipse cx="24" cy="25" rx="14" ry="11" fill="#FCE29C" stroke="#3B232C" strokeWidth="2.4" />
      {/* Stripes */}
      <path d="M18 15.2V34.8" stroke="#3B232C" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M25 14.3V35.7" stroke="#3B232C" strokeWidth="3.2" strokeLinecap="round" />
      {/* Kawaii face & pink blush */}
      <circle cx="32.5" cy="23.5" r="1.7" fill="#3B232C" />
      <ellipse cx="30.5" cy="27.2" rx="2.6" ry="1.5" fill="#E76B94" />
      {/* Little antennae */}
      <path d="M35 17C37.5 13 40 12 42 13" stroke="#3B232C" strokeWidth="2" strokeLinecap="round" />
      <circle cx="42" cy="13" r="1.6" fill="#B8295C" />
    </svg>
  );
}

export function WaxHeartSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      width="34"
      height="34"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 33C20 33 7 24.4 7 15.6C7 11.4 10.3 8 14.4 8C16.9 8 19 9.3 20 11.2C21 9.3 23.1 8 25.6 8C29.7 8 33 11.4 33 15.6C33 24.4 20 33 20 33Z"
        fill="#FFF8F9"
      />
    </svg>
  );
}

export function StrawberryMotifSvg({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 36 42"
      width="24"
      height="28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 10C9 10 5 18 8 27C11 35 16 39 18 39C20 39 25 35 28 27C31 18 27 10 18 10Z"
        fill="#E76B94"
        stroke="#B8295C"
        strokeWidth="2.4"
      />
      <path
        d="M10 11C13 5 23 5 26 11L18 15Z"
        fill="#7FA97B"
        stroke="#4D704A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="14.5" cy="22" r="1.4" fill="#FFF8F9" />
      <circle cx="21.5" cy="22" r="1.4" fill="#FFF8F9" />
      <path d="M15.5 26.5C17 28.5 19 28.5 20.5 26.5" stroke="#FFF8F9" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function DockIconSvg({ kind }) {
  if (kind === 'beranda') {
    return (
      <svg className="dock-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
        <path
          d="M12 20.5C12 20.5 4 15.2 4 9.5C4 6.6 6.2 4.5 8.8 4.5C10.5 4.5 11.5 5.4 12 6.5C12.5 5.4 13.5 4.5 15.2 4.5C17.8 4.5 20 6.6 20 9.5C20 15.2 12 20.5 12 20.5Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === 'kenangan') {
    return (
      <svg className="dock-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
        <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="2" />
        <path d="M6.5 15.5L10.2 11.8L13.4 14.8L15.8 12.6L17.8 15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="9" r="1.3" fill="currentColor" />
      </svg>
    );
  }
  if (kind === 'booth') {
    return (
      <svg className="dock-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
        <rect x="3.5" y="6.5" width="17" height="12.5" rx="2.5" stroke="currentColor" strokeWidth="2" />
        <path d="M8.5 6.5L10 4.5H14L15.5 6.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="12" cy="12.8" r="3.2" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === 'surat') {
    return (
      <svg className="dock-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
        <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" stroke="currentColor" strokeWidth="2" />
        <path d="M4.5 7L12 12.8L19.5 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === 'kue') {
    return (
      <svg className="dock-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
        <rect x="4" y="11" width="16" height="8.5" rx="2.5" stroke="currentColor" strokeWidth="2" />
        <path d="M12 11V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 4C12 4 13.8 5.5 13.8 6.8C13.8 7.8 13 8.4 12 8.4C11 8.4 10.2 7.8 10.2 6.8C10.2 5.5 12 4 12 4Z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg className="dock-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M4 7.5C4 6.4 4.9 5.5 6 5.5H18C19.1 5.5 20 6.4 20 7.5V10C18.9 10 18 10.9 18 12C18 13.1 18.9 14 20 14V16.5C20 17.6 19.1 18.5 18 18.5H6C4.9 18.5 4 17.6 4 16.5V14C5.1 14 6 13.1 6 12C6 10.9 5.1 10 4 10V7.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M10 6.5V17.5" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 2.5" />
    </svg>
  );
}

export function BirthdayCakeSvg() {
  return (
    <svg
      className="cake-svg"
      viewBox="0 0 360 220"
      width="360"
      height="220"
      fill="none"
      aria-hidden="true"
    >
      <ellipse cx="180" cy="196" rx="146" ry="16" fill="#FDE2EA" stroke="#E76B94" strokeWidth="3" />
      <path d="M148 196H212L204 214H156L148 196Z" fill="#F7C6D6" stroke="#B8295C" strokeWidth="2.5" strokeLinejoin="round" />

      <rect x="64" y="106" width="232" height="84" rx="18" fill="#FFF8F9" stroke="#B8295C" strokeWidth="3.2" />
      <rect x="66" y="144" width="228" height="14" fill="#FDE2EA" />

      <path
        d="M64 116C64 108 72 106 82 106H278C288 106 296 108 296 116V128C286 138 274 134 268 124C260 138 242 140 232 126C222 142 202 140 194 126C184 142 166 142 156 126C146 140 128 138 118 124C108 138 92 138 84 126C76 134 68 134 64 126V116Z"
        fill="#F7C6D6"
        stroke="#B8295C"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      <rect x="104" y="42" width="152" height="66" rx="16" fill="#FFF8F9" stroke="#B8295C" strokeWidth="3.2" />
      <path
        d="M104 52C104 44 112 42 122 42H238C248 42 256 44 256 52V64C246 74 234 72 226 60C216 74 200 76 190 62C180 76 164 76 154 62C144 74 128 74 120 62C114 70 108 70 104 64V52Z"
        fill="#E76B94"
        stroke="#B8295C"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      <circle cx="152" cy="158" r="4.2" fill="#3B232C" />
      <circle cx="208" cy="158" r="4.2" fill="#3B232C" />
      <ellipse cx="138" cy="166" rx="8" ry="4.5" fill="#F7C6D6" />
      <ellipse cx="222" cy="166" rx="8" ry="4.5" fill="#F7C6D6" />
      <path d="M170 163C175 170 185 170 190 163" stroke="#B8295C" strokeWidth="3" strokeLinecap="round" />

      <g transform="translate(88 158) scale(0.32)">
        <path d="M0 0C-30 -24 -70 -20 -72 2C-74 22 -34 26 0 0Z" fill="#E76B94" stroke="#B8295C" strokeWidth="6" />
        <path d="M0 0C30 -24 70 -20 72 2C74 22 34 26 0 0Z" fill="#E76B94" stroke="#B8295C" strokeWidth="6" />
        <circle cx="0" cy="0" r="11" fill="#B8295C" />
      </g>
      <g transform="translate(272 158) scale(0.32)">
        <path d="M0 0C-30 -24 -70 -20 -72 2C-74 22 -34 26 0 0Z" fill="#E76B94" stroke="#B8295C" strokeWidth="6" />
        <path d="M0 0C30 -24 70 -20 72 2C74 22 34 26 0 0Z" fill="#E76B94" stroke="#B8295C" strokeWidth="6" />
        <circle cx="0" cy="0" r="11" fill="#B8295C" />
      </g>

      {[84, 112, 140, 168, 196, 224, 252, 276].map((cx) => (
        <circle key={cx} cx={cx} cy="190" r="6" fill="#FFFFFF" stroke="#E76B94" strokeWidth="2.2" />
      ))}
    </svg>
  );
}
