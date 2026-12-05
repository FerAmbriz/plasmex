import React, { useState } from 'react';

const FAQS = [
  {
    q: '¿Cuánto tarda en entregarse un plásmido personalizado?',
    a: 'Depende del grado de pureza y la complejidad del diseño. Research Grade suele estar listo en 7–10 días hábiles; Transfection Grade en 12–18 días; Pre-clínico/GMP-like en 3–6 semanas. Siempre recibes una fecha confirmada en la propuesta técnica.',
  },
  {
    q: '¿Qué pureza garantizan por lote?',
    a: 'Cada grado tiene criterios distintos: Research >85 % superenrollado, Transfection >90 % con endotoxinas <0.05 EU/µg, y Pre-clínico >95 % con endotoxinas <0.01 EU/µg o indetectables. Todo verificado por HPLC capilar y LAL cromogénico.',
  },
  {
    q: '¿Incluyen secuenciación NGS en todos los lotes?',
    a: 'Sí. Verificamos el 100 % de los lotes con NGS o Sanger capilar, no por muestreo. Recibes el cromatograma y el reporte de trazabilidad con tu COA.',
  },
  {
    q: '¿Trabajan con instituciones fuera de México?',
    a: 'Nuestro laboratorio está en CDMX y atendemos principalmente a México para evitar retrasos aduanales. Para proyectos internacionales, contamos con envío bajo acuerdo de transferencia de materiales (MTA) y NDA.',
  },
  {
    q: '¿Firman acuerdos de confidencialidad?',
    a: 'Sí. Podemos firmar un NDA antes de recibir tu secuencia o diseño. Toda la información del proyecto se trata como confidencial y no se comparte con terceros.',
  },
  {
    q: '¿Puedo enviar mi propio archivo FASTA?',
    a: 'Sí. En el formulario de contacto puedes cargar un archivo .fasta, .fa o .txt, o pegar la secuencia directamente. Un PhD la revisa antes de cotizar.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="section faq-section" id="faq">
      <div className="section-head" data-reveal>
        <div className="section-index mono">
          <span>04</span>
          <span>Preguntas</span>
        </div>
        <div>
          <h2 className="display">
            Todo queda claro <br />
            <em>antes de empezar.</em>
          </h2>
          <p>
            Las dudas técnicas las respondemos por escrito. Estas son las más frecuentes
            de nuestros clientes en CDMX y el país.
          </p>
        </div>
      </div>

      <div className="faq-grid">
        {FAQS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <article key={index} className={`faq-item ${isOpen ? 'is-open' : ''}`} data-reveal>
              <button
                type="button"
                className="faq-question"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className="faq-q-number">{String(index + 1).padStart(2, '0')}</span>
                <span>{item.q}</span>
                <span className="faq-q-arrow" aria-hidden="true">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">
                  <p>{item.a}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
