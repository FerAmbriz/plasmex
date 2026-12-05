import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import DnaScene from './DnaScene';

const STAGES = [
  {
    id: '01',
    kicker: 'Doble hélice',
    title: 'Todo empieza con una hélice.',
    body: 'La naturaleza guarda la información en dos hebras complementarias. Nosotros leemos esa arquitectura antes de tocar un solo nucleótido.',
    meta: ['B-DNA', '10.5 pb / vuelta', '2.0 nm'],
  },
  {
    id: '02',
    kicker: 'Despliegue',
    title: 'Desenrollamos la secuencia.',
    body: 'La hélice se abre y la información queda expuesta. Cada promotor, cada ORF y cada marcador se convierte en una decisión de diseño.',
    meta: ['Optimización de codones', 'Diseño in silico', 'Mapa anotado'],
  },
  {
    id: '03',
    kicker: 'Lectura',
    title: 'Cada par de bases, una decisión.',
    body: 'Separamos las hebras para verificar complementariedad, descartar mutaciones y asegurar que el mensaje se lea exactamente como debe.',
    meta: ['Sanger / NGS', '0 mutaciones', 'Trazabilidad total'],
  },
  {
    id: '04',
    kicker: 'Plásmido',
    title: 'Y lo convertimos en un vector.',
    body: 'Las hebras se cierran sobre sí mismas. El resultado es un plásmido superenrollado, purificado y listo para transfectar.',
    meta: ['>95% superenrollado', '<0.05 EU/µg', 'Listo para transfectar'],
  },
];

const stageFromProgress = (progress) => {
  if (progress < 0.26) return 0;
  if (progress < 0.53) return 1;
  if (progress < 0.8) return 2;
  return 3;
};

export default function ScrollDna() {
  const sectionRef = useRef(null);
  const progressRef = useRef(0);
  const readoutRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    let raf = 0;

    const measure = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      const progress = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;

      progressRef.current = progress;
      section.style.setProperty('--scroll', progress.toFixed(4));

      if (readoutRef.current) {
        readoutRef.current.textContent = `${String(Math.round(progress * 100)).padStart(2, '0')}%`;
      }

      const next = stageFromProgress(progress);
      setActive((current) => (current === next ? current : next));
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    measure();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const stage = STAGES[active];

  return (
    <section
      ref={sectionRef}
      id="despliegue"
      className="dna-scroll"
      aria-label="El ADN se despliega a medida que haces scroll"
    >
      <div className="dna-scroll-sticky">
        <div className="dna-scroll-canvas">
          <DnaScene
            progressRef={progressRef}
            zoom={1.36}
            label="Doble hélice de ADN que se despliega y se convierte en un plásmido"
          />
        </div>

        <div className="dna-scroll-scrim" aria-hidden="true" />

        <div className="dna-scroll-grid">
          <div className="dna-scroll-copy">
            <div className="dna-scroll-eyebrow">
              <span className="status-dot" />
              Secuencia en vivo
              <span className="dna-scroll-eyebrow-sep">/</span>
              <span>04 estados</span>
            </div>

            <div className="dna-stage-stack">
              <AnimatePresence mode="wait">
                <motion.article
                  key={stage.id}
                  className="dna-stage"
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="dna-stage-head">
                    <span className="dna-stage-index">{stage.id}</span>
                    <span className="dna-stage-kicker">{stage.kicker}</span>
                  </div>
                  <h2 className="dna-stage-title">{stage.title}</h2>
                  <p className="dna-stage-body">{stage.body}</p>
                  <ul className="dna-stage-meta">
                    {stage.meta.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </motion.article>
              </AnimatePresence>
            </div>

            <div className="dna-scroll-progress">
              <div className="dna-rail" aria-hidden="true">
                {STAGES.map((item, index) => (
                  <span
                    key={item.id}
                    className={`dna-rail-tick ${index === active ? 'is-active' : ''} ${
                      index < active ? 'is-past' : ''
                    }`}
                  >
                    {item.id}
                  </span>
                ))}
              </div>
              <span className="dna-readout" ref={readoutRef}>
                00%
              </span>
            </div>
          </div>
        </div>

        <div className="dna-scroll-hud" aria-hidden="true">
          <div className="dna-hud-item">
            <span className="dna-hud-label">Hebra 01</span>
            <span className="dna-hud-value">Oro / 5′→3′</span>
          </div>
          <div className="dna-hud-item">
            <span className="dna-hud-label">Hebra 02</span>
            <span className="dna-hud-value">Cian / 3′→5′</span>
          </div>
          <div className="dna-hud-item">
            <span className="dna-hud-label">Enlaces</span>
            <span className="dna-hud-value">056 pares</span>
          </div>
        </div>

        <div className="dna-scroll-vertical" aria-hidden="true">
          Scroll para desplegar
        </div>
      </div>
    </section>
  );
}
