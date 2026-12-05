import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DnaScene from '../components/DnaScene';
import ScrollDna from '../components/ScrollDna';
import ServiceDiagram from '../components/ServiceDiagram';
import SpecMatrix from '../components/SpecMatrix';
import UseCases from '../components/UseCases';
import TechNotes from '../components/TechNotes';
import FaqSection from '../components/FaqSection';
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

export default function Inicio() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('parts');
  const [openService, setOpenService] = useState(0);

  const [promoter, setPromoter] = useState('CMV');
  const [goi, setGoi] = useState('GFP');
  const [resistance, setResistance] = useState('AmpR');

  const [customGoiName, setCustomGoiName] = useState('MiGen_GOI');
  const [customGoiSeq, setCustomGoiSeq] = useState(
    'ATGGTGAGCAAGGGCGAGGAGCTGTTCACCGGGGTGGTGCCCATCCTGGTCGAGCTGGACGGCGACGTAAACGGCCACAAGTTCAGCGTGTCCGGCGAGGGCGAGGGCGATGCCACCTACGGCAAGCTGACCCTGAAGTTCATCTGCACCACCGGCAAGCTG'
  );
  const [customGoiColor, setCustomGoiColor] = useState('#0e2a47');
  const [isCustomGoiActive, setIsCustomGoiActive] = useState(false);
  const [seqError, setSeqError] = useState('');
  const [selectedEnzyme, setSelectedEnzyme] = useState('None');
  const [copied, setCopied] = useState(false);

  const promotersInfo = {
    CMV: {
      name: 'CMV (Citomegalovirus)',
      type: 'Eucariota fuerte',
      color: '#0e2a47',
      size: 600,
      desc: 'Expresión transitoria masiva en mamíferos.',
    },
    EF1a: {
      name: 'EF1a (Factor de Elongación 1α)',
      type: 'Constitutivo fuerte',
      color: '#1c4063',
      size: 1200,
      desc: 'Expresión constante sin silenciamiento en células madre.',
    },
    T7: {
      name: 'T7 (Bacteriófago T7)',
      type: 'Procariota inducible',
      color: '#3b4a5c',
      size: 150,
      desc: 'Expresión inducible controlada en bacterias (E. coli).',
    },
  };

  const goisInfo = {
    GFP: {
      name: 'GFP (Fluorescente)',
      type: 'Reportero',
      color: '#1c4063',
      size: 720,
      gc: 61,
      desc: 'Proteína reportera verde brillante.',
    },
    Luciferasa: {
      name: 'Luciferasa (Biolum)',
      type: 'Reportero',
      color: '#0e7490',
      size: 1650,
      gc: 47,
      desc: 'Enzima luminiscente de alta sensibilidad.',
    },
    FLAG: {
      name: 'FLAG-Tag (Etiqueta)',
      type: 'Detección',
      color: '#4a5a6b',
      size: 24,
      gc: 55,
      desc: 'Corta etiqueta de purificación.',
    },
    Insulina: {
      name: 'Proinsulina',
      type: 'Terapéutico',
      color: '#3b4a5c',
      size: 330,
      gc: 58,
      desc: 'Secuencia humana optimizada para E. coli.',
    },
  };

  const resistancesInfo = {
    AmpR: {
      name: 'Ampicilina (AmpR)',
      type: 'Selección bacteriana',
      color: '#0e2a47',
      size: 860,
      desc: 'Selección estándar rápida en bacterias.',
    },
    KanR: {
      name: 'Kanamicina (KanR)',
      type: 'Procariota alternativa',
      color: '#3b4a5c',
      size: 800,
      desc: 'Gen de neomicina transferasa. Evita alergias en planta.',
    },
    PuroR: {
      name: 'Puromicina (PuroR)',
      type: 'Selección eucariota',
      color: '#b34040',
      size: 600,
      desc: 'Selección rápida de líneas estables en mamíferos.',
    },
  };

  const promoterSize = promotersInfo[promoter].size;
  const resistanceSize = resistancesInfo[resistance].size;
  const backboneSize = 3000;
  const cleanCustomSeq = customGoiSeq.replace(/[^A-Za-z]/g, '').toUpperCase();
  const goiSize = isCustomGoiActive
    ? Math.max(10, cleanCustomSeq.length)
    : goisInfo[goi].size;
  const totalSize = backboneSize + promoterSize + goiSize + resistanceSize;

  const gcContent = isCustomGoiActive
    ? cleanCustomSeq.length
      ? Math.round(((cleanCustomSeq.match(/[GC]/g) || []).length / cleanCustomSeq.length) * 100)
      : 0
    : goisInfo[goi].gc;

  const enzymesList = {
    None: { name: 'Sin digestión', description: 'Plásmido circular intacto.' },
    EcoRI: {
      name: 'EcoRI',
      description: 'Corta una sola vez en el MCS (sitio de clonación múltiple).',
    },
    HindIII: {
      name: 'HindIII',
      description: 'Corta en dos sitios flanqueando el casete de expresión.',
    },
    BamHI: {
      name: 'BamHI',
      description: 'Corta en tres sitios distribuidos a lo largo del backbone y el gen.',
    },
  };

  const getDigestFragments = () => {
    if (selectedEnzyme === 'None') return [];
    if (selectedEnzyme === 'EcoRI') return [totalSize];
    if (selectedEnzyme === 'HindIII') {
      const insert = promoterSize + goiSize + resistanceSize;
      return [backboneSize, insert].sort((a, b) => b - a);
    }
    if (selectedEnzyme === 'BamHI') {
      const frag1 = 1500;
      const frag2 = Math.round(promoterSize + goiSize / 2);
      const frag3 = totalSize - frag1 - frag2;
      return [frag1, frag2, frag3].sort((a, b) => b - a);
    }
    return [];
  };

  const getMigrationY = (bp) => {
    const minBP = 300;
    const maxBP = 10000;
    const minY = 50;
    const maxY = 210;
    const boundedBP = Math.max(minBP, Math.min(maxBP, bp));
    const logMin = Math.log10(minBP);
    const logMax = Math.log10(maxBP);
    const logVal = Math.log10(boundedBP);
    const pct = (logMax - logVal) / (logMax - logMin);
    return minY + pct * (maxY - minY);
  };

  const handleSeqChange = (event) => {
    const rawVal = event.target.value;
    setCustomGoiSeq(rawVal);
    const cleanSeq = rawVal.replace(/[^A-Za-z]/g, '');
    const illegalChars = cleanSeq.match(/[^atcgnATCGN]/g);
    if (illegalChars) {
      setSeqError(
        `Advertencia: la secuencia contiene caracteres no válidos (${[
          ...new Set(illegalChars),
        ].join(', ')}). Solo se procesan nucleótidos A, T, C, G, N.`
      );
    } else if (cleanSeq.length === 0) {
      setSeqError('La secuencia de nucleótidos está vacía.');
    } else {
      setSeqError('');
    }
  };

  const handleSaveCustomGoi = (event) => {
    event.preventDefault();
    if (seqError || cleanCustomSeq.length === 0) {
      window.alert('Corrige los errores de secuencia antes de guardarla.');
      return;
    }
    setIsCustomGoiActive(true);
    setActiveTab('parts');
  };

  const getFunctionalSummary = () => {
    const p = promotersInfo[promoter];
    const gName = isCustomGoiActive ? customGoiName : goisInfo[goi].name;
    const r = resistancesInfo[resistance];
    return `Este plásmido pPlasmex-${promoter}-${gName}-${resistance} de ${totalSize.toLocaleString()} pb está configurado para la expresión de ${gName} impulsada por el promotor ${p.name}. Su selección se realiza bajo presión selectiva de ${r.name}. Esta combinación es ideal para: ${
      promoter === 'T7'
        ? 'bioproducción rápida y expresión controlada en sistemas bacterianos.'
        : 'estudios avanzados de transfección y modelaje celular en eucariotas.'
    }`;
  };

  const exportarConfiguracion = () => {
    const config = {
      promoter,
      promoterDesc: promotersInfo[promoter].name,
      goi: isCustomGoiActive ? `Custom (${customGoiName})` : goisInfo[goi].name,
      goiDesc: isCustomGoiActive
        ? `${cleanCustomSeq.length} bp sequence`
        : goisInfo[goi].desc,
      resistance,
      resistanceDesc: resistancesInfo[resistance].name,
      totalSize,
      functionalDesc: getFunctionalSummary(),
    };

    sessionStorage.setItem('plasmidConfig', JSON.stringify(config));
    navigate('/contacto');
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(getFunctionalSummary());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      setCopied(false);
    }
  };

  const scrollToId = (id) => {
    const element = document.getElementById(id);
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const handleServiceAction = (service) => {
    if (service.action === 'workbench') {
      scrollToId('workbench');
      return;
    }
    navigate('/contacto');
  };

  const ladderSizes = [10000, 8000, 6000, 5000, 4000, 3000, 2000, 1000, 500, 300];

  const promoterColor = promotersInfo[promoter].color;
  const goiColor = isCustomGoiActive ? customGoiColor : goisInfo[goi].color;
  const resistanceColor = resistancesInfo[resistance].color;
  const plasmidName = isCustomGoiActive ? customGoiName : goi;

  return (
    <div className="page page--home">
      {/* ============================== HERO ============================== */}
      <section className="hero-home">
        <div className="hero-backdrop" aria-hidden="true">
          <div className="hero-grid-lines" />
        </div>

        <div className="hero-home-inner">
          <div className="hero-copy">
            <div className="eyebrow" data-reveal>
              <span className="status-dot" />
              Síntesis génica · Clonación · Purificación
              <span className="eyebrow-sep">/</span>
              CDMX · MX
            </div>

            <h1 className="display hero-title" data-reveal>
              Tu próxima hipótesis empieza con un <em>plásmido perfecto.</em>
            </h1>

            <p className="hero-lede" data-reveal>
              Diseñamos, ensamblamos y purificamos ADN de precisión para laboratorios
              que no pueden esperar a la aduana. Secuenciación NGS, pureza certificada
              y entrega local.
            </p>

            <div className="hero-actions" data-reveal>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollToId('workbench')}
              >
                Diseñar mi plásmido
                <Arrow />
              </button>
              <Link to="/servicios" className="btn btn-ghost">
                Ver servicios
              </Link>
              <Link to="/contacto?source=ready" className="link-quiet">
                Ya tengo mi secuencia
                <Arrow />
              </Link>
            </div>

            <dl className="hero-stats" data-reveal>
              <div>
                <dt>Respuesta técnica</dt>
                <dd>
                  &lt;24<span>h</span>
                </dd>
              </div>
              <div>
                <dt>Superenrollado</dt>
                <dd>
                  &gt;95<span>%</span>
                </dd>
              </div>
              <div>
                <dt>Endotoxinas</dt>
                <dd>
                  &lt;0.05<span>EU/µg</span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual" data-reveal>
            <div className="hero-visual-frame">
              <div className="hero-visual-meta hero-visual-meta--tl">
                <span className="mono">Fig. 01</span>
                <span className="mono">Doble hélice</span>
              </div>
              <div className="hero-visual-meta hero-visual-meta--tr">
                <span className="status-dot" />
                <span className="mono">WebGL / live</span>
              </div>

              <DnaScene className="hero-dna" label="Modelo 3D de una doble hélice de ADN" />

              <div className="hero-visual-meta hero-visual-meta--bl">
                <span className="mono">pPLASMEX · 4,320 bp</span>
              </div>
              <div className="hero-visual-meta hero-visual-meta--br">
                <span className="mono">Scroll ↓</span>
              </div>

              <div className="hero-sequence" aria-hidden="true">
                <span>A</span><span>C</span><span>G</span><span>T</span>
                <span>A</span><span>T</span><span>G</span><span>C</span>
                <span>G</span><span>T</span><span>A</span><span>C</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-foot">
          <button type="button" className="scroll-cue" onClick={() => scrollToId('manifiesto')}>
            <span className="scroll-cue-line" aria-hidden="true" />
            Descubre cómo se despliega
          </button>
          <span className="mono hero-foot-note">Síntesis local · Trazabilidad global</span>
        </div>
      </section>

      {/* ============================== MARQUEE ============================== */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, loop) => (
            <span key={loop}>
              Diseño in silico <i>·</i> Ensamble Gibson <i>·</i> Golden Gate <i>·</i>{' '}
              Secuenciación NGS <i>·</i> Purificación <i>·</i> Escalamiento <i>·</i>
            </span>
          ))}
        </div>
      </div>

      {/* ============================== MANIFESTO ============================== */}
      <section className="section manifesto" id="manifiesto">
        <div className="manifesto-grid">
          <div className="manifesto-index mono" data-reveal>
            <span>01</span>
            <span>Manifiesto</span>
          </div>
          <div className="manifesto-body" data-reveal>
            <h2 className="display">
              No importamos tu ciencia.
              <br />
              <em>La fabricamos aquí.</em>
            </h2>
            <p className="manifesto-lede">
              Cada semana que un plásmido espera en la aduana es una semana que tu
              experimento no avanza. En Plasmex diseñamos, ensamblamos y purificamos
              localmente, con la trazabilidad de un proveedor global y la velocidad de
              un laboratorio que está a un mensaje de distancia.
            </p>
            <div className="manifesto-notes">
              <div>
                <span className="mono">01 / Diseño</span>
                <strong>In silico, antes de gastar un peso en síntesis.</strong>
              </div>
              <div>
                <span className="mono">02 / Verificación</span>
                <strong>Secuenciación NGS en cada lote, no en un muestreo.</strong>
              </div>
              <div>
                <span className="mono">03 / Acompañamiento</span>
                <strong>Un PhD revisa tu construcción contigo.</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="trust-strip" data-reveal>
          <span className="trust-label mono">Colaboramos con</span>
          <div className="trust-logos">
            <div className="trust-logo trust-logo--unam">
              <img
                src={`${process.env.PUBLIC_URL}/unam.svg`}
                alt="Universidad Nacional Autónoma de México"
              />
              <span>UNAM</span>
            </div>
            <div className="trust-logo trust-logo--fesi">
              <img
                src={`${process.env.PUBLIC_URL}/LN_FESI.jpg`}
                alt="Laboratorio Nacional FES Iztacala, UNAM"
              />
              <span>L.N. FES Iztacala</span>
            </div>
          </div>
          <span className="trust-note mono">Investigación compartida, resultados reproducibles.</span>
        </div>
      </section>

      {/* ============================== SCROLL DNA ============================== */}
      <ScrollDna />

      {/* ============================== CAPABILITIES ============================== */}
      <section className="section capabilities" id="capacidades">
        <div className="section-head" data-reveal>
          <div className="section-index mono">
            <span>02</span>
            <span>Capacidades</span>
          </div>
          <h2 className="display">
            Un pipeline completo,
            <br />
            <em>bajo un mismo techo.</em>
          </h2>
          <p>
            Cuatro etapas, un solo equipo. Diseñamos contigo, ensamblamos con
            verificación y liberamos el lote con la documentación que tu comité
            espera.
          </p>
        </div>

        <div className="cap-list">
          {SERVICES.map((service, index) => {
            const isOpen = openService === index;
            return (
              <article
                key={service.number}
                className={`cap-row ${isOpen ? 'is-open' : ''} cap-row--${service.accent}`}
                data-reveal
              >
                <button
                  type="button"
                  className="cap-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`cap-panel-${service.slug}`}
                  onClick={() => setOpenService(isOpen ? -1 : index)}
                >
                  <span className="cap-num mono">{service.number}</span>
                  <span className="cap-title">{service.title}</span>
                  <span className="cap-tag mono">{service.tag}</span>
                  <span className="cap-toggle" aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </button>

                <div
                  id={`cap-panel-${service.slug}`}
                  className="cap-panel"
                  aria-hidden={!isOpen}
                  inert={isOpen ? undefined : true}
                >
                  <div className="cap-panel-inner">
                    <div className="cap-panel-copy">
                      <p>{service.description}</p>
                      <div className="cap-panel-grid">
                        <div>
                          <span className="mono cap-panel-label">Incluye</span>
                          <ul>
                            {service.specs.map((spec) => (
                              <li key={spec}>{spec}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <span className="mono cap-panel-label">Entregables</span>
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
                    <ServiceDiagram variant={service.slug} code={service.number} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ============================== CASOS DE USO ============================== */}
      <UseCases />

      {/* ============================== WORKBENCH ============================== */}
      <section className="section workbench-section" id="workbench">
        <div className="section-head" data-reveal>
          <div className="section-index mono">
            <span>03</span>
            <span>Workbench</span>
          </div>
          <h2 className="display">
            Constructor de
            <br />
            <em>plásmidos.</em>
          </h2>
          <p>
            Selecciona partes moleculares, pega una secuencia propia o simula una
            digestión enzimática. El mapa y el peso molecular se recalculan en vivo.
          </p>
        </div>

        <div className="workbench" data-reveal>
          <div className="wb-main">
            <div className="wb-bar">
              <div className="wb-tabs" role="tablist" aria-label="Secciones del constructor">
                {[
                  { id: 'parts', label: 'Partes' },
                  { id: 'sequence', label: 'Secuencia' },
                  { id: 'gel', label: 'Digestión' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`wb-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <span className="wb-status mono">
                <span className="status-dot" /> live
              </span>
            </div>

            <div className="wb-body">
              {activeTab === 'parts' && (
                <div className="wb-panel" role="tabpanel">
                  <div className="wb-group">
                    <div className="wb-group-head">
                      <span className="mono">01 / Promotor</span>
                      <span className="mono wb-group-size">
                        {promoterSize.toLocaleString()} bp
                      </span>
                    </div>
                    <div className="opt-grid">
                      {Object.keys(promotersInfo).map((key) => (
                        <button
                          key={key}
                          type="button"
                          className={`opt-card ${promoter === key ? 'is-active' : ''}`}
                          onClick={() => setPromoter(key)}
                        >
                          <span
                            className="opt-chip"
                            style={{ background: promotersInfo[key].color }}
                          />
                          <span className="opt-title">{key}</span>
                          <span className="opt-sub">{promotersInfo[key].type}</span>
                        </button>
                      ))}
                    </div>
                    <p className="wb-hint">{promotersInfo[promoter].desc}</p>
                  </div>

                  <div className="wb-group">
                    <div className="wb-group-head">
                      <span className="mono">02 / Gen de interés</span>
                      <span className="mono wb-group-size">{goiSize.toLocaleString()} bp</span>
                    </div>

                    {isCustomGoiActive ? (
                      <div className="custom-part">
                        <div className="custom-part-head">
                          <span className="custom-part-name">
                            <span
                              className="opt-chip"
                              style={{ background: customGoiColor }}
                            />
                            {customGoiName}
                          </span>
                          <button
                            type="button"
                            className="text-btn"
                            onClick={() => setIsCustomGoiActive(false)}
                          >
                            Restaurar estándar
                          </button>
                        </div>
                        <p>
                          Secuencia personalizada cargada desde el editor. Los tamaños y
                          digestiones se calculan sobre este inserto.
                        </p>
                      </div>
                    ) : (
                      <div className="opt-grid opt-grid--four">
                        {Object.keys(goisInfo).map((key) => (
                          <button
                            key={key}
                            type="button"
                            className={`opt-card ${goi === key ? 'is-active' : ''}`}
                            onClick={() => setGoi(key)}
                          >
                            <span
                              className="opt-chip"
                              style={{ background: goisInfo[key].color }}
                            />
                            <span className="opt-title">{key}</span>
                            <span className="opt-sub">{goisInfo[key].type}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {!isCustomGoiActive && <p className="wb-hint">{goisInfo[goi].desc}</p>}
                  </div>

                  <div className="wb-group">
                    <div className="wb-group-head">
                      <span className="mono">03 / Marcador de selección</span>
                      <span className="mono wb-group-size">
                        {resistanceSize.toLocaleString()} bp
                      </span>
                    </div>
                    <div className="opt-grid">
                      {Object.keys(resistancesInfo).map((key) => (
                        <button
                          key={key}
                          type="button"
                          className={`opt-card ${resistance === key ? 'is-active' : ''}`}
                          onClick={() => setResistance(key)}
                        >
                          <span
                            className="opt-chip"
                            style={{ background: resistancesInfo[key].color }}
                          />
                          <span className="opt-title">{key}</span>
                          <span className="opt-sub">{resistancesInfo[key].type}</span>
                        </button>
                      ))}
                    </div>
                    <p className="wb-hint">{resistancesInfo[resistance].desc}</p>
                  </div>
                </div>
              )}

              {activeTab === 'sequence' && (
                <form className="wb-panel" role="tabpanel" onSubmit={handleSaveCustomGoi}>
                  <div className="wb-group">
                    <div className="wb-group-head">
                      <span className="mono">Editor de secuencia</span>
                      <span className="mono wb-group-size">{cleanCustomSeq.length} bp</span>
                    </div>

                    <label className="field">
                      <span className="field-label">Nombre de la parte genética</span>
                      <input
                        type="text"
                        className="input"
                        value={customGoiName}
                        onChange={(event) =>
                          setCustomGoiName(
                            event.target.value.replace(/[^A-Za-z0-9_-]/g, '')
                          )
                        }
                        placeholder="Ej. MiGen_GOI"
                        required
                      />
                    </label>

                    <label className="field">
                      <span className="field-label">Secuencia nucleotídica 5′ → 3′</span>
                      <textarea
                        className={`input textarea sequence-input ${
                          seqError ? 'has-error' : ''
                        }`}
                        value={customGoiSeq}
                        onChange={handleSeqChange}
                        placeholder="Escribe o pega nucleótidos ATCG..."
                        required
                      />
                    </label>

                    {seqError && <p className="field-error">{seqError}</p>}

                    <div className="seq-meta">
                      <span>
                        Longitud <strong>{cleanCustomSeq.length.toLocaleString()} bp</strong>
                      </span>
                      <span>
                        GC <strong>{gcContent}%</strong>
                      </span>
                      <span>
                        Huésped <strong>optimización disponible</strong>
                      </span>
                    </div>

                    <div className="field-row">
                      <label className="field">
                        <span className="field-label">Color de anotación</span>
                        <select
                          className="input"
                          value={customGoiColor}
                          onChange={(event) => setCustomGoiColor(event.target.value)}
                        >
                          <option value="#0e2a47">Azul marino</option>
                          <option value="#1c4063">Marino medio</option>
                          <option value="#3b4a5c">Pizarra azul</option>
                          <option value="#0e7490">Acento azul</option>
                          <option value="#4a5a6b">Gris azulado</option>
                        </select>
                      </label>
                      <button type="submit" className="btn btn-primary btn-sm">
                        Cargar secuencia
                        <Arrow />
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {activeTab === 'gel' && (
                <div className="wb-panel" role="tabpanel">
                  <div className="wb-group">
                    <div className="wb-group-head">
                      <span className="mono">Digestión enzimática virtual</span>
                      <span className="mono wb-group-size">1% agarosa</span>
                    </div>
                    <p className="wb-hint">
                      Simula la digestión por restricción y visualiza las bandas en un
                      gel de agarosa al 1% teórico.
                    </p>

                    <label className="field">
                      <span className="field-label">Enzima de restricción</span>
                      <select
                        className="input"
                        value={selectedEnzyme}
                        onChange={(event) => setSelectedEnzyme(event.target.value)}
                      >
                        {Object.keys(enzymesList).map((key) => (
                          <option key={key} value={key}>
                            {enzymesList[key].name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <div className="enzyme-card">
                      <div className="enzyme-card-head">
                        <span className="mono">Perfil</span>
                        <strong>{enzymesList[selectedEnzyme].name}</strong>
                      </div>
                      <p>{enzymesList[selectedEnzyme].description}</p>
                      {selectedEnzyme !== 'None' && (
                        <div className="band-list">
                          {getDigestFragments().map((fragment, index) => (
                            <span key={index} className="band-pill mono">
                              {fragment.toLocaleString()} bp
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <p className="wb-footnote">
                      El peso molecular se calcula sumando promotor, resistencia,
                      backbone y la secuencia cargada.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <aside className="wb-preview">
            <div className="wb-preview-bar">
              <span className="mono">Preview</span>
              <span className="mono wb-preview-name">pPLASMEX</span>
            </div>

            <div className="wb-preview-canvas">
              {activeTab === 'gel' && selectedEnzyme !== 'None' ? (
                <div className="gel-wrap">
                  <div className="gel-tray">
                    <svg viewBox="0 0 200 240" role="img" aria-label="Gel de agarosa virtual">
                      <line x1="0" y1="35" x2="200" y2="35" className="gel-well-line" />
                      <rect x="25" y="28" width="20" height="6" rx="1" className="gel-well" />
                      <text x="35" y="23" textAnchor="middle" className="gel-label">
                        MW
                      </text>
                      <rect x="85" y="28" width="20" height="6" rx="1" className="gel-well" />
                      <text x="95" y="23" textAnchor="middle" className="gel-label">
                        Intacto
                      </text>
                      <rect x="145" y="28" width="20" height="6" rx="1" className="gel-well" />
                      <text x="155" y="23" textAnchor="middle" className="gel-label gel-label--accent">
                        {selectedEnzyme}
                      </text>

                      {ladderSizes.map((size, index) => {
                        const y = getMigrationY(size);
                        return (
                          <g key={size}>
                            <line
                              x1="26"
                              y1={y}
                              x2="44"
                              y2={y}
                              className="gel-band gel-band--ladder"
                            />
                            {index % 2 === 0 && (
                              <text x="15" y={y + 2.5} className="gel-size" textAnchor="end">
                                {size >= 1000 ? `${size / 1000}k` : size}
                              </text>
                            )}
                          </g>
                        );
                      })}

                      <line
                        x1="86"
                        y1={getMigrationY(9500)}
                        x2="104"
                        y2={getMigrationY(9500)}
                        className="gel-band gel-band--uncut"
                      />
                      <line
                        x1="86"
                        y1={getMigrationY(3500)}
                        x2="104"
                        y2={getMigrationY(3500)}
                        className="gel-band gel-band--uncut gel-band--faint"
                      />

                      {getDigestFragments().map((fragment, index) => {
                        const y = getMigrationY(fragment);
                        return (
                          <g key={index}>
                            <line
                              x1="146"
                              y1={y}
                              x2="164"
                              y2={y}
                              className="gel-band gel-band--digest"
                            />
                            <text x="170" y={y + 3.5} className="gel-size gel-size--accent">
                              {fragment.toLocaleString()} bp
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                  <div className="gel-legend mono">
                    <span>MW · 1 kb ladder</span>
                    <span>Agarosa 1%</span>
                  </div>
                </div>
              ) : (
                <div className="plasmid-wrap">
                  <svg
                    viewBox="0 0 200 200"
                    className="plasmid-svg"
                    role="img"
                    aria-label={`Mapa del plásmido ${promoter}-${plasmidName}-${resistance}`}
                  >
                    <g className="plasmid-ticks">
                      {Array.from({ length: 48 }).map((_, index) => {
                        const angle = (index / 48) * Math.PI * 2;
                        const inner = index % 4 === 0 ? 76 : 79;
                        const outer = 82;
                        return (
                          <line
                            key={index}
                            x1={100 + Math.cos(angle) * inner}
                            y1={100 + Math.sin(angle) * inner}
                            x2={100 + Math.cos(angle) * outer}
                            y2={100 + Math.sin(angle) * outer}
                          />
                        );
                      })}
                    </g>

                    <circle cx="100" cy="100" r="72" className="plasmid-track" />
                    <circle
                      cx="100"
                      cy="100"
                      r="72"
                      className="plasmid-arc"
                      stroke={resistanceColor}
                      strokeDasharray="103 453"
                      strokeDashoffset="-278"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="72"
                      className="plasmid-arc"
                      stroke={promoterColor}
                      strokeDasharray="113 453"
                      strokeDashoffset="0"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="72"
                      className="plasmid-arc"
                      stroke={goiColor}
                      strokeDasharray="165 453"
                      strokeDashoffset="-113"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="72"
                      className="plasmid-arc plasmid-arc--backbone"
                      strokeDasharray="72 453"
                      strokeDashoffset="-381"
                    />
                    <circle cx="100" cy="100" r="58" className="plasmid-dash" />

                    <text x="100" y="90" textAnchor="middle" className="plasmid-center-label">
                      pPLASMEX
                    </text>
                    <text x="100" y="106" textAnchor="middle" className="plasmid-center-name">
                      {promoter}-{plasmidName}
                    </text>
                    <text x="100" y="120" textAnchor="middle" className="plasmid-center-meta">
                      {resistance} · {totalSize.toLocaleString()} bp
                    </text>
                  </svg>

                  <div className="plasmid-legend">
                    <span>
                      <i style={{ background: promoterColor }} /> Promotor
                    </span>
                    <span>
                      <i style={{ background: goiColor }} /> GOI
                    </span>
                    <span>
                      <i style={{ background: resistanceColor }} /> Marcador
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="wb-readout">
              <div>
                <span className="mono">Total</span>
                <strong>{totalSize.toLocaleString()} bp</strong>
              </div>
              <div>
                <span className="mono">GC objetivo</span>
                <strong>{gcContent}%</strong>
              </div>
              <div>
                <span className="mono">Pureza</span>
                <strong>≥95%</strong>
              </div>
            </div>

            <p className="wb-summary">{getFunctionalSummary()}</p>

            <div className="wb-actions">
              <button type="button" className="btn btn-primary" onClick={exportarConfiguracion}>
                Generar pedido
                <Arrow />
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={copySummary}>
                {copied ? 'Resumen copiado' : 'Copiar resumen'}
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* ============================== QUALITY ============================== */}
      <section className="section quality-section" id="calidad">
        <div className="section-head" data-reveal>
          <div className="section-index mono">
            <span>04</span>
            <span>Especificaciones</span>
          </div>
          <h2 className="display">
            La pureza no se promete.
            <br />
            <em>Se mide.</em>
          </h2>
          <p>
            Ajustamos el control analítico al destino final de tus vectores. Estos son
            los mínimos que liberamos por grado.
          </p>
        </div>
        <div data-reveal>
          <SpecMatrix />
        </div>
      </section>

      {/* ============================== NOTAS TÉCNICAS ============================== */}
      <TechNotes />

      {/* ============================== FAQ ============================== */}
      <FaqSection />

      {/* ============================== CTA ============================== */}
      <section className="section cta-section">
        <div className="cta-panel" data-reveal>
          <div className="cta-copy">
            <span className="mono cta-kicker">05 / Siguiente paso</span>
            <h2 className="display">
              Tu próximo lote empieza con <em>una conversación.</em>
            </h2>
            <p>
              Cuéntanos qué necesitas sintetizar, clonar o escalar. Un especialista
              revisa tu secuencia y te devuelve una propuesta técnica en menos de 24
              horas.
            </p>
            <div className="cta-actions">
              <Link to="/contacto" className="btn btn-primary">
                Solicitar cotización
                <Arrow />
              </Link>
              <Link to="/servicios" className="btn btn-ghost">
                Explorar servicios
              </Link>
            </div>
          </div>

          <div className="cta-aside" aria-hidden="true">
            <div className="cta-aside-top mono">
              <span className="status-dot" /> channel open
            </div>
            <div className="cta-sequence">
              <span>A</span><span>T</span><span>G</span><span>C</span><span>G</span>
              <span>T</span><span>A</span><span>C</span><span>G</span><span>A</span>
              <span>T</span><span>T</span><span>G</span><span>C</span><span>A</span>
              <span>G</span><span>C</span><span>T</span><span>A</span><span>G</span>
              <span>T</span><span>G</span><span>A</span><span>C</span><span>T</span>
              <span>G</span><span>C</span><span>A</span><span>G</span><span>T</span>
            </div>
            <div className="cta-aside-stats">
              <div>
                <span className="mono">Respuesta</span>
                <strong>&lt;24 h</strong>
              </div>
              <div>
                <span className="mono">Cobertura</span>
                <strong>México</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
