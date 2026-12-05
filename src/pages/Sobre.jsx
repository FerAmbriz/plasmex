import React from 'react';
import { Link } from 'react-router-dom';
import Arrow from '../components/Arrow';

const TEAM = [
  {
    name: 'Dra. Elena Martínez',
    role: 'Directora Científica (CSO)',
    bio: 'PhD en biología molecular por la UNAM. Más de 12 años diseñando vectores para expresión en mamíferos y bacterias.',
  },
  {
    name: 'Dr. Carlos Ruiz',
    role: 'Director de I+D',
    bio: 'Especialista en ensamble Gibson y Golden Gate. Lidera la validación de clones y la optimización de rendimientos.',
  },
  {
    name: 'Dra. Sofía Méndez',
    role: 'Calidad y regulatorio',
    bio: 'Encargada de COA, ensayos LAL y trazabilidad de lotes. Asegura que cada vector cumpla con los grados de pureza.',
  },
  {
    name: 'Ing. Alejandro Vargas',
    role: 'Bioinformática',
    bio: 'Diseña mapas in silico, optimiza codones y construye los flujos de verificación NGS por lote.',
  },
];

const TECH_STACK = [
  { name: 'Secuenciación NGS', detail: 'Verificación de cada lote, no por muestreo.' },
  { name: 'Sanger capilar', detail: 'Validación de juntas y lecturas de inserto.' },
  { name: 'Gibson / Golden Gate', detail: 'Ensamble modular de fragmentos de ADN.' },
  { name: 'HPLC capilar', detail: 'Análisis de superenrollado y pureza.' },
  { name: 'Ensayo LAL', detail: 'Detección de endotoxinas por lote.' },
  { name: 'qPCR', detail: 'Cuantificación y control de calidad.' },
];

export default function Sobre() {
  return (
    <div className="page page--about">
      <section className="page-hero">
        <div className="page-hero-inner page-hero-inner--contact">
          <div className="page-hero-copy" data-reveal>
            <div className="eyebrow" data-reveal>
              <span className="status-dot" />
              Laboratorio · CDMX
              <span className="eyebrow-sep">/</span>
              Plasmex Biotech
            </div>
            <h1 className="display page-hero-title" data-reveal>
              Detrás de cada <em>vector.</em>
            </h1>
            <p className="hero-lede" data-reveal>
              Un equipo de biología molecular, bioinformática y control de calidad
              trabajando desde México para laboratorios que no pueden esperar a la
              aduana.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="mision" style={{ paddingTop: '6rem' }}>
        <div className="section-head" data-reveal>
          <div className="section-index mono">
            <span>01</span>
            <span>Misión</span>
          </div>
          <div>
            <h2 className="display">
              Ciencia hecha <br />
              <em>en México.</em>
            </h2>
            <p>
              Plasmex nace de una necesidad concreta: los investigadores mexicanos
              merecen plásmidos de grado de investigación sin semanas de espera en
              aduana ni precios de importación. Diseñamos, ensamblamos y purificamos
              localmente con la trazabilidad de un proveedor global.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="equipo" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="section-head" data-reveal>
          <div className="section-index mono">
            <span>02</span>
            <span>Equipo</span>
          </div>
          <div>
            <h2 className="display">
              Cuatro perfiles, <br />
              <em>un solo responsable.</em>
            </h2>
            <p>
              Cada proyecto pasa por diseño, ensamble, verificación y liberación.
              El mismo equipo técnico responde por la secuencia final.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem', marginTop: '3rem' }}>
          {TEAM.map((member) => (
            <div key={member.name} className="card" data-reveal style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                  {member.role}
                </span>
                <span className="mono" style={{ color: 'var(--navy-soft)' }}>{member.name}</span>
              </div>
              <p style={{ color: 'var(--bone)', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="tecnologia" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="section-head" data-reveal>
          <div className="section-index mono">
            <span>03</span>
            <span>Tecnología</span>
          </div>
          <div>
            <h2 className="display">
              Métodos <br />
              <em>verificados.</em>
            </h2>
            <p>
              Trabajamos con plataformas de secuenciación, ensamble y purificación
              que cumplen con los estándares de grados de pureza que ofrecemos.
            </p>
          </div>
        </div>

        <div className="opt-grid" style={{ marginTop: '3rem', gap: '1rem' }}>
          {TECH_STACK.map((t) => (
            <div key={t.name} className="opt-card" style={{ padding: '1rem 1.2rem', gap: '0.5rem' }}>
              <span className="opt-chip" style={{ background: 'var(--navy-light)' }} />
              <span className="opt-title">{t.name}</span>
              <span className="opt-sub">{t.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section cta-section" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="cta-panel" data-reveal>
          <div className="cta-copy">
            <span className="mono cta-kicker">06 / Contacto</span>
            <h2 className="display">
              ¿Quieres <em>conocer el laboratorio?</em>
            </h2>
            <p>
              Agenda una visita o una llamada técnica con nuestro equipo en CDMX.
              Revisamos tu diseño sin costo y te devolvemos una propuesta en menos
              de 24 horas.
            </p>
            <div className="cta-actions">
              <Link to="/contacto" className="btn btn-primary">
                Solicitar cotización
                <Arrow />
              </Link>
              <Link to="/" className="btn btn-ghost">
                Diseñar plásmido
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
