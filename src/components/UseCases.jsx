import React from 'react';
import { Link } from 'react-router-dom';
import Arrow from './Arrow';

const CASES = [
  {
    number: '01',
    icon: 'TG',
    title: 'Terapia génica y vectores virales',
    tag: 'AAV · Lentivirus',
    body: 'Plásmidos de alto grado para producción de vectores virales. Superenrollado >95 % y endotoxinas indetectables para ensayos clínicos tempranos.',
    cta: 'Ver caso',
  },
  {
    number: '02',
    icon: 'VD',
    title: 'Vacunas de ADN',
    tag: 'Inmunización',
    body: 'Constructos de ADN plasmídico optimizados para expresión de antígenos. Diseño in silico de codones y verificación NGS por lote.',
    cta: 'Ver caso',
  },
  {
    number: '03',
    icon: 'CS',
    title: 'CRISPR / Cas9',
    tag: 'Edición génica',
    body: 'Vectores de expresión de Cas9 yARN guía clonados y purificados. Validación de cortes por electroforesis y secuenciación capilar.',
    cta: 'Ver caso',
  },
  {
    number: '04',
    icon: 'BS',
    title: 'Biología sintética',
    tag: 'Enzimas industriales',
    body: 'Montaje de circuitos génicos y vías metabólicas. Ensamble modular con Gibson y Golden Gate, listo para fermentación.',
    cta: 'Ver caso',
  },
  {
    number: '05',
    icon: 'AG',
    title: 'Agritech y cultivos',
    tag: 'Editado de plantas',
    body: 'Constructos para edición de cultivos y marcadores de selección. Libre de alérgenos vegetales y con trazabilidad completa.',
    cta: 'Ver caso',
  },
  {
    number: '06',
    icon: 'DX',
    title: 'Diagnóstico molecular',
    tag: 'PCR · qPCR',
    body: 'Plásmidos de control positivo y estándares sintéticos para ensayos diagnósticos. Pureza certificada y COA por lote.',
    cta: 'Ver caso',
  },
];

export default function UseCases() {
  return (
    <section className="section use-cases" id="casos">
      <div className="use-cases-head" data-reveal>
        <div className="section-index mono">
          <span>03</span>
          <span>Casos de uso</span>
        </div>
        <div>
          <h2 className="display">
            Donde se aplica la <br />
            <em>precisión molecular.</em>
          </h2>
          <p>
            Desde terapia génica hasta diagnóstico. Cada caso lleva el mismo nivel
            de control analítico, independientemente de la escala.
          </p>
        </div>
      </div>

      <div className="use-cases-grid">
        {CASES.map((c) => (
          <article
            key={c.number}
            className="use-case-card"
            data-reveal
          >
            <div className="use-case-icon" aria-hidden="true">
              {c.icon}
            </div>
            <span className="use-case-tag mono">{c.tag}</span>
            <h3 className="use-case-title">{c.title}</h3>
            <p className="use-case-body">{c.body}</p>
            <div className="use-case-footer">
              <Link to="/contacto?servicio=Consultoría" className="link-quiet">
                {c.cta}
                <Arrow />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
