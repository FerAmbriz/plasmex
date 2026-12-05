import React from 'react';
import { QUALITY_ROWS } from '../data/services';

const TIERS = [
  {
    code: 'R',
    name: 'Research',
    note: 'Expresión estándar',
    accent: 'bone',
  },
  {
    code: 'T',
    name: 'Transfection',
    note: 'Cultivo celular',
    accent: 'cyan',
  },
  {
    code: 'P',
    name: 'Pre-clínico',
    note: 'GMP-like',
    accent: 'gold',
  },
];

export default function SpecMatrix() {
  return (
    <div className="spec-matrix-wrap">
      <div className="spec-matrix-head">
        <div className="spec-matrix-corner">
          <span className="mono">Especificación</span>
          <span className="spec-matrix-corner-note">Control analítico por destino</span>
        </div>
        {TIERS.map((tier) => (
          <div key={tier.code} className={`spec-tier spec-tier--${tier.accent}`}>
            <span className="spec-tier-code">{tier.code}</span>
            <span className="spec-tier-name">{tier.name}</span>
            <span className="spec-tier-note">{tier.note}</span>
          </div>
        ))}
      </div>

      <div className="spec-matrix-body">
        {QUALITY_ROWS.map((row) => (
          <div className="spec-row" key={row.label}>
            <div className="spec-label">{row.label}</div>
            {row.values.map((value, index) => (
              <div className="spec-cell" key={`${row.label}-${index}`}>
                {value}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="spec-matrix-foot">
        <span className="status-dot" />
        <span className="mono">
          Cada lote se libera con COA, cromatograma y trazabilidad de secuencia.
        </span>
      </div>
    </div>
  );
}
