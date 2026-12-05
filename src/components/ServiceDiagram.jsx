import React from 'react';

const Frame = ({ children, code }) => (
  <div className="service-diagram">
    <div className="service-diagram-top">
      <span className="mono">Fig. {code}</span>
      <span className="mono service-diagram-status">
        <span className="status-dot" /> en vivo
      </span>
    </div>
    <svg viewBox="0 0 340 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <pattern id={`grid-${code}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" stroke="rgba(14, 42, 71, 0.08)" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="340" height="240" fill={`url(#grid-${code})`} />
      {children}
    </svg>
    <span className="service-diagram-corner service-diagram-corner--tl" />
    <span className="service-diagram-corner service-diagram-corner--br" />
  </div>
);

export default function ServiceDiagram({ variant = 'diseno', code = '01' }) {
  if (variant === 'clonacion') {
    return (
      <Frame code={code}>
        <g stroke="var(--navy-soft)" strokeWidth="1.4" strokeLinecap="round">
          <path d="M38 92h58M38 100h58M38 108h58" opacity="0.75" />
          <path d="M38 132h44" opacity="0.35" />
        </g>
        <g stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round">
          <path d="M120 88h26M120 96h20" />
          <path d="M112 150h34M112 158h26" />
        </g>
        <path
          d="M168 118h24M204 118h14"
          stroke="var(--muted)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          opacity="0.6"
        />
        <path d="M214 110l10 8-10 8" stroke="var(--navy-soft)" strokeWidth="1.4" />
        <circle cx="264" cy="120" r="44" stroke="var(--navy-soft)" strokeWidth="1.6" opacity="0.9" />
        <path
          d="M264 76a44 44 0 0 1 38 22"
          stroke="var(--accent)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M302 98a44 44 0 0 1-14 54"
          stroke="var(--navy-soft)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M288 152a44 44 0 0 1-48 0"
          stroke="var(--muted)"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.65"
        />
        <circle cx="264" cy="120" r="3" fill="var(--muted)" />
        <g className="diagram-label" fill="var(--muted)">
          <text x="38" y="76">FRAGMENTO A</text>
          <text x="112" y="140">FRAGMENTO B</text>
          <text x="234" y="196">VECTOR</text>
        </g>
        <g stroke="var(--accent)" strokeWidth="1" opacity="0.5">
          <circle cx="264" cy="120" r="54" strokeDasharray="2 6" />
        </g>
      </Frame>
    );
  }

  if (variant === 'produccion') {
    return (
      <Frame code={code}>
        <g stroke="var(--line-strong)" strokeWidth="1">
          <rect x="58" y="52" width="64" height="136" rx="6" />
          <rect x="70" y="64" width="40" height="112" rx="3" />
        </g>
        <g stroke="var(--navy-soft)" strokeWidth="1.2" opacity="0.8">
          <path d="M70 88h40M70 112h40M70 136h40M70 160h40" />
        </g>
        <path
          d="M90 188v14c0 6 4 10 10 10h0"
          stroke="var(--accent)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="104" cy="212" r="3" fill="var(--accent)" />
        <g stroke="var(--navy-soft)" strokeWidth="1.4" strokeLinecap="round">
          <path d="M160 168v-26M182 168v-42M204 168v-58M226 168v-80M248 168v-100" />
        </g>
        <g fill="var(--accent)">
          <circle cx="160" cy="136" r="3.2" />
          <circle cx="182" cy="120" r="3.2" />
          <circle cx="204" cy="104" r="3.2" />
          <circle cx="226" cy="82" r="3.2" />
          <circle cx="248" cy="62" r="3.2" />
        </g>
        <path d="M150 180h110" stroke="var(--line-strong)" strokeWidth="1" />
        <path
          d="M150 62l14 0M150 62l0 14"
          stroke="var(--accent)"
          strokeWidth="1"
          opacity="0.5"
        />
        <g className="diagram-label" fill="var(--muted)">
          <text x="58" y="34">COLUMNA</text>
          <text x="160" y="204">RENDIMIENTO</text>
          <text x="282" y="62">10 g</text>
        </g>
      </Frame>
    );
  }

  if (variant === 'consultoria') {
    return (
      <Frame code={code}>
        <g stroke="var(--line-strong)" strokeWidth="1">
          <path d="M52 190h236" />
          <path d="M52 190V48" />
        </g>
        <g stroke="var(--navy-soft)" strokeWidth="1.6" strokeLinecap="round">
          <path d="M76 172h48v-30h48v-30h48v-30h48" />
        </g>
        <g fill="var(--navy)" stroke="var(--accent)" strokeWidth="2">
          <circle cx="100" cy="157" r="5" />
          <circle cx="148" cy="142" r="5" />
          <circle cx="196" cy="112" r="5" />
          <circle cx="244" cy="82" r="5" />
        </g>
        <g stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 5" opacity="0.7">
          <path d="M100 152V96h48v-8h48v-6h48" />
        </g>
        <g className="diagram-label" fill="var(--muted)">
          <text x="76" y="206">LAB</text>
          <text x="180" y="206">PILOTO</text>
          <text x="248" y="206">ESCALA</text>
          <text x="76" y="40">MADUREZ</text>
        </g>
        <circle cx="244" cy="82" r="11" stroke="var(--navy-soft)" strokeWidth="0.8" opacity="0.5" />
      </Frame>
    );
  }

  return (
    <Frame code={code}>
      <circle cx="170" cy="118" r="58" stroke="var(--line-strong)" strokeWidth="1.2" />
      <path
        d="M170 60a58 58 0 0 1 50 29"
        stroke="var(--navy-soft)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M220 89a58 58 0 0 1-20 72"
        stroke="var(--accent)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M200 161a58 58 0 0 1-60-1"
        stroke="var(--muted)"
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M140 160a58 58 0 0 1-20-72"
        stroke="var(--navy-soft)"
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.5"
      />
      <g stroke="var(--muted)" strokeWidth="0.8" opacity="0.55">
        <path d="M170 118L246 70M170 118L96 70M170 118L246 166M170 118L96 166" strokeDasharray="2 5" />
      </g>
      <g className="diagram-label" fill="var(--muted)">
        <text x="252" y="66">PROMOTOR</text>
        <text x="52" y="66">ORF</text>
        <text x="252" y="174">MARCADOR</text>
        <text x="44" y="174">ORIGEN</text>
      </g>
      <circle cx="170" cy="118" r="4" fill="var(--muted)" />
      <circle cx="170" cy="118" r="14" stroke="var(--navy-soft)" strokeWidth="0.8" opacity="0.5" />
    </Frame>
  );
}
