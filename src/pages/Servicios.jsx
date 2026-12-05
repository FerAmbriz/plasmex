import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ServiceDiagram from '../components/ServiceDiagram';
import SpecMatrix from '../components/SpecMatrix';
import { SERVICES } from '../data/services';

function Arrow() {
  return (
    <svg
      className="arrow"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </svg>
  );
}

export default function Servicios() {
  const navigate = useNavigate();

  const handleServiceAction = (service) => {
    if (service.action === 'workbench') {
      navigate('/');
      window.setTimeout(() => {
        const element = document.getElementById('workbench');
        if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 140);
      return;
    }
    navigate('/contacto');
  };

  return (
    <div className="page page--services">
      <section className="page-hero">
        <div className="hero-backdrop" aria-hidden="true">
          <div className="hero-grid-lines" />
        </div>

        <div className="page-hero-inner">
          <div className="page-hero-copy">
            <div className="eyebrow" data-reveal>
              <span className="status-dot" />
              Servicios / 01—04
              <span className="eyebrow-sep">/</span>
              Punta a punta
            </div>
            <h1 className="display page-hero-title" data-reveal>
              De la idea a la <em>escala industrial.</em>
            </h1>
            <p className="hero-lede" data-reveal>
              Soluciones integrales de ingeniería genética para laboratorios y
              empresas que exigen pureza, trazabilidad y velocidad. Un solo equipo
              cubre el diseño, el ensamble, la purificación y el escalamiento.
            </p>
            <div className="hero-actions" data-reveal>
              <Link to="/contacto" className="btn btn-primary">
                Iniciar cotización
                <Arrow />
              </Link>
              <Link to="/" className="btn btn-ghost">
                Configurar un plásmido
              </Link>
            </div>
          </div>

          <aside className="page-hero-card" data-reveal>
            <div className="page-hero-card-head">
              <span className="mono">Pipeline / 04 etapas</span>
              <span className="status-dot" />
            </div>
            <div className="page-hero-card-rows">
              <div>
                <span className="mono">Diseño</span>
                <strong>In silico</strong>
              </div>
              <div>
                <span className="mono">Ensamble</span>
                <strong>Gibson / Golden Gate</strong>
              </div>
              <div>
                <span className="mono">Verificación</span>
                <strong>Sanger + NGS</strong>
              </div>
              <div>
                <span className="mono">Liberación</span>
                <strong>COA por lote</strong>
              </div>
            </div>
            <div className="page-hero-card-foot">
              <span className="mono">Respuesta técnica</span>
              <strong>&lt;24 h</strong>
            </div>
          </aside>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, loop) => (
            <span key={loop}>
              Diseño molecular <i>·</i> Clonación <i>·</i> Purificación <i>·</i>{' '}
              Escalamiento <i>·</i> Consultoría <i>·</i> Documentación <i>·</i>
            </span>
          ))}
        </div>
      </div>

      <section className="section services-index">
        <div className="section-head" data-reveal>
          <div className="section-index mono">
            <span>01</span>
            <span>Servicios</span>
          </div>
          <h2 className="display">
            Cuatro etapas.
            <br />
            <em>Un solo responsable.</em>
          </h2>
          <p>
            Puedes contratar el pipeline completo o entrar por la etapa que tu
            proyecto necesita. En todos los casos, el mismo equipo técnico responde
            por la secuencia final.
          </p>
        </div>

        <div className="service-stack">
          {SERVICES.map((service, index) => (
            <article
              key={service.number}
              className={`service-block service-block--${service.accent} ${
                index % 2 === 1 ? 'is-reverse' : ''
              }`}
              data-reveal
            >
              <div className="service-block-copy">
                <div className="service-block-head">
                  <span className="service-block-num">{service.number}</span>
                  <span className="mono service-block-tag">{service.tag}</span>
                </div>
                <h3 className="display">{service.title}</h3>
                <p>{service.description}</p>

                <div className="service-block-grid">
                  <div>
                    <span className="mono service-block-label">Capacidades</span>
                    <ul>
                      {service.specs.map((spec) => (
                        <li key={spec}>{spec}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="mono service-block-label">Entregables</span>
                    <ul>
                      {service.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleServiceAction(service)}
                >
                  {service.cta}
                  <Arrow />
                </button>
              </div>

              <div className="service-block-visual">
                <ServiceDiagram variant={service.slug} code={service.number} />
                <div className="service-block-caption mono">
                  <span>{service.tag}</span>
                  <span>Plasmex / {service.number}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section quality-section">
        <div className="section-head" data-reveal>
          <div className="section-index mono">
            <span>02</span>
            <span>Calidad</span>
          </div>
          <h2 className="display">
            Grados de pureza,
            <br />
            <em>sin letras pequeñas.</em>
          </h2>
          <p>
            Cada grado tiene criterios analíticos distintos. Elige según el destino
            final de tu vector, no según el catálogo.
          </p>
        </div>
        <div data-reveal>
          <SpecMatrix />
        </div>
      </section>

      <section className="section cta-section">
        <div className="cta-panel" data-reveal>
          <div className="cta-copy">
            <span className="mono cta-kicker">03 / Siguiente paso</span>
            <h2 className="display">
              ¿Listo para <em>acelerar tu investigación?</em>
            </h2>
            <p>
              Evita retrasos logísticos y aduanas internacionales. Compra directamente
              en México, con soporte experto y documentación completa.
            </p>
            <div className="cta-actions">
              <Link to="/contacto" className="btn btn-primary">
                Solicitar presupuesto
                <Arrow />
              </Link>
              <Link to="/" className="btn btn-ghost">
                Diseñar plásmido
              </Link>
            </div>
          </div>

          <div className="cta-aside" aria-hidden="true">
            <div className="cta-aside-top mono">
              <span className="status-dot" /> channel open
            </div>
            <div className="cta-sequence">
              <span>G</span><span>C</span><span>T</span><span>A</span><span>G</span>
              <span>C</span><span>T</span><span>A</span><span>G</span><span>C</span>
              <span>T</span><span>G</span><span>A</span><span>T</span><span>C</span>
              <span>G</span><span>A</span><span>T</span><span>C</span><span>G</span>
              <span>T</span><span>A</span><span>C</span><span>G</span><span>T</span>
              <span>A</span><span>G</span><span>C</span><span>T</span><span>A</span>
            </div>
            <div className="cta-aside-stats">
              <div>
                <span className="mono">Cobertura</span>
                <strong>México</strong>
              </div>
              <div>
                <span className="mono">Documentación</span>
                <strong>COA + NGS</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
