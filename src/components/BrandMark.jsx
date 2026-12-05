import React from 'react';

/**
 * Marca de Plasmex: doble hélice dentro de un anillo de plásmido.
 * Ahora en azul marino sobre tema claro.
 */
export default function BrandMark({ className = '', title = 'Plasmex', decorative = false }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative ? 'true' : undefined}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="24"
        cy="24"
        r="19.5"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="92 30"
        opacity="0.35"
        transform="rotate(-34 24 24)"
      />
      <path
        d="M18 9.5c10.5 5 10.5 11.5 0 16.5s-10.5 11.5 0 16.5"
        stroke="var(--navy-soft)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M30 9.5c-10.5 5-10.5 11.5 0 16.5s10.5 11.5 0 16.5"
        stroke="var(--navy)"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <g stroke="var(--ink-2)" strokeWidth="1" opacity="0.55" strokeLinecap="round">
        <line x1="20.5" y1="13.4" x2="27.5" y2="13.4" />
        <line x1="17.8" y1="19.6" x2="30.2" y2="19.6" />
        <line x1="17.8" y1="30.4" x2="30.2" y2="30.4" />
        <line x1="20.5" y1="36.6" x2="27.5" y2="36.6" />
      </g>
    </svg>
  );
}
