import React from 'react';
import { Link } from 'react-router-dom';
import Arrow from './Arrow';

const NOTES = [
  {
    date: '05 Dic 2026',
    title: 'Optimización de codones para E. coli',
    body: 'Ajustar el uso de codones al huésped puede duplicar la expresión proteica sin cambiar la secuencia de aminoácidos.',
    read: 'Leer nota técnica',
  },
  {
    date: '28 Nov 2026',
    title: 'Superenrollado y endotoxinas',
    body: 'Por qué el porcentaje de ADN superenrollado y el ensayo LAL son determinantes para transfección en mamíferos.',
    read: 'Leer nota técnica',
  },
  {
    date: '14 Nov 2026',
    title: 'Gibson Assembly vs Golden Gate',
    body: 'Cuándo usar cada método de ensamble según el número de fragmentos y la presencia de sitios de restricción.',
    read: 'Leer nota técnica',
  },
];

export default function TechNotes() {
  return (
    <section className="section tech-notes" id="tecnica">
      <div className="section-head" data-reveal>
        <div className="section-index mono">
          <span>05</span>
          <span>Notas técnicas</span>
        </div>
        <div>
          <h2 className="display">
            Documentación <br />
            <em>abierta y rigurosa.</em>
          </h2>
          <p>
            Publicamos notas breves sobre decisiones de diseño, métodos de ensamble
            y control analítico para que tu equipo pueda replicar y auditar.
          </p>
        </div>
      </div>

      <div className="tech-grid">
        {NOTES.map((n) => (
          <article key={n.date} className="tech-card" data-reveal>
            <div className="tech-meta">
              <span>{n.date}</span>
              <span className="dot" aria-hidden="true" />
            </div>
            <h3 className="tech-title">{n.title}</h3>
            <p className="tech-body">{n.body}</p>
            <Link to="/contacto" className="tech-read">
              {n.read}
              <Arrow />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
