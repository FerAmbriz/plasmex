import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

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

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    institucion: '',
    servicio: 'Síntesis y Clonación',
    pureza: 'Transfection Grade',
    cantidad: '100 µg',
    mensaje: '',
  });

  const [plasmidConfig, setPlasmidConfig] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [fastaFileName, setFastaFileName] = useState('');
  const [isDirectOrder, setIsDirectOrder] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const sourceParam = params.get('source');
    if (sourceParam === 'ready') {
      setIsDirectOrder(true);
      setFormData((prev) => ({
        ...prev,
        mensaje:
          'Hola, ya cuento con la secuencia específica para mi plásmido. [Adjunto mi archivo FASTA abajo o copio la secuencia nucleotídica directamente en este campo]',
      }));
    }

    const savedConfig = sessionStorage.getItem('plasmidConfig');
    if (savedConfig && sourceParam !== 'ready') {
      const config = JSON.parse(savedConfig);
      setPlasmidConfig(config);

      setFormData((prev) => ({
        ...prev,
        mensaje: `Hola, me interesa recibir una cotización detallada para un vector personalizado con la siguiente especificación:

- Promotor: ${config.promoter} (${config.promoterDesc})
- Gen de interés (GOI): ${config.goi} (${config.goiDesc})
- Marcador de selección: ${config.resistance} (${config.resistanceDesc})

[Por favor, detallen costos y tiempos de entrega estimados en base a estas características]`,
      }));
    }

    const serviceParam = params.get('servicio');
    if (serviceParam) {
      let mappedService = 'Síntesis y Clonación';
      if (serviceParam === 'Clonación') mappedService = 'Clonación en Vector de Destino';
      else if (serviceParam === 'Purificación')
        mappedService = 'Purificación a Escala (Maxi/Giga)';
      else if (serviceParam === 'Consultoría') mappedService = 'Consultoría e Integración';

      setFormData((prev) => ({
        ...prev,
        servicio: mappedService,
      }));
    }
  }, []);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleClearConfig = () => {
    sessionStorage.removeItem('plasmidConfig');
    setPlasmidConfig(null);
    setFormData((prev) => ({
      ...prev,
      mensaje: '',
    }));
  };

  const handleFastaUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setFastaFileName(file.name);
    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      const text = loadEvent.target.result;
      const cleanText = text.trim();

      if (cleanText.startsWith('>')) {
        setFormData((prev) => {
          const cleanPrevMessage = prev.mensaje.replace(
            /\n\n\[Archivo FASTA cargado:[\s\S]*$/,
            ''
          );
          return {
            ...prev,
            mensaje: `${cleanPrevMessage}\n\n[Archivo FASTA cargado: "${file.name}"]:\n${cleanText}`,
          };
        });
      } else {
        window.alert(
          "El archivo no tiene un formato FASTA válido. Debe iniciar con el carácter '>' seguido del identificador de la secuencia."
        );
        setFastaFileName('');
      }
    };
    reader.readAsText(file);
  };

  const enviarCorreo = (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    const finalMessage = `
--- SOLICITUD DE COTIZACIÓN PLASMEX ---

INFORMACIÓN DE CONTACTO:
- Nombre: ${formData.nombre}
- Email: ${formData.email}
- Institución/Empresa: ${formData.institucion || 'No especificada'}

DETALLES DEL SERVICIO:
- Servicio solicitado: ${formData.servicio}
- Grado de pureza: ${formData.pureza}
- Cantidad deseada: ${formData.cantidad}
- Archivo FASTA adjunto: ${fastaFileName ? `Sí (${fastaFileName})` : 'No'}

DETALLES ADICIONALES Y CONFIGURACIÓN:
${formData.mensaje}
    `;

    emailjs
      .send(
        'service_my2xicp',
        'template_60zc3pf',
        {
          title: 'Solicitud de cotización estructurada',
          name: formData.nombre,
          email: formData.email,
          message: finalMessage,
        },
        'WJsJ9u1DmjeEHuzFL'
      )
      .then(() => {
        setSubmitStatus('success');
        setIsSubmitting(false);
        setFormData({
          nombre: '',
          email: '',
          institucion: '',
          servicio: 'Síntesis y Clonación',
          pureza: 'Transfection Grade',
          cantidad: '100 µg',
          mensaje: '',
        });
        sessionStorage.removeItem('plasmidConfig');
        setPlasmidConfig(null);
        setFastaFileName('');
      })
      .catch((error) => {
        console.error('EmailJS Error: ', error);
        setSubmitStatus('error');
        setIsSubmitting(false);
      });
  };

  return (
    <div className="page page--contact">
      <section className="page-hero page-hero--compact">
        <div className="hero-backdrop" aria-hidden="true">
          <div className="hero-grid-lines" />
        </div>

        <div className="page-hero-inner page-hero-inner--contact">
          <div className="page-hero-copy">
            <div className="eyebrow" data-reveal>
              <span className="status-dot" />
              Contacto / Solicitud
              <span className="eyebrow-sep">/</span>
              Respuesta &lt;24 h
            </div>
            <h1 className="display page-hero-title" data-reveal>
              Cuéntanos qué quieres <em>construir.</em>
            </h1>
            <p className="hero-lede" data-reveal>
              Completa el formulario técnico. Un doctor en biología molecular revisa
              tu secuencia y te envía una propuesta formal con tiempos y costos.
            </p>
          </div>
        </div>
      </section>

      <section className="section contact-section">
        <div className="contact-layout">
          <aside className="contact-aside" data-reveal>
            <div className="contact-aside-block">
              <span className="mono contact-aside-label">Cómo funciona</span>
              <ol className="contact-steps">
                <li>
                  <span className="contact-step-num mono">01</span>
                  <div>
                    <strong>Envías tu diseño</strong>
                    <p>Secuencia, mapa o simplemente la idea que quieres construir.</p>
                  </div>
                </li>
                <li>
                  <span className="contact-step-num mono">02</span>
                  <div>
                    <strong>Revisión técnica</strong>
                    <p>Un PhD valida viabilidad, promotor, codones y marcadores.</p>
                  </div>
                </li>
                <li>
                  <span className="contact-step-num mono">03</span>
                  <div>
                    <strong>Propuesta y síntesis</strong>
                    <p>Recibes costos, tiempos y el plan de entrega por escrito.</p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="contact-aside-block contact-aside-meta">
              <div>
                <span className="mono">Respuesta</span>
                <strong>&lt;24 h</strong>
              </div>
              <div>
                <span className="mono">Laboratorio</span>
                <strong>CDMX, México</strong>
              </div>
              <div>
                <span className="mono">Confidencialidad</span>
                <strong>NDA disponible</strong>
              </div>
            </div>

            <div className="contact-aside-note">
              <span className="status-dot" />
              <p>
                ¿Ya tienes un archivo FASTA? Cárgalo en el formulario y lo revisamos
                directamente sobre tu secuencia.
              </p>
            </div>
          </aside>

          <div className="contact-panel" data-reveal>
            <div className="contact-panel-bar">
              <span className="mono">Formulario / 01</span>
              <span className="mono contact-panel-status">
                <span className="status-dot" /> secure
              </span>
            </div>

            {submitStatus === 'success' ? (
              <div className="success-screen">
                <div className="success-icon-wrapper">
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <span className="mono success-kicker">Transmisión completa</span>
                <h2 className="display">Solicitud enviada.</h2>
                <p>
                  Recibimos tu configuración molecular. Un especialista de Plasmex se
                  pondrá en contacto contigo para coordinar el mapa final y la
                  cotización de laboratorio.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setSubmitStatus('');
                    setIsDirectOrder(false);
                  }}
                >
                  Enviar otra solicitud
                  <Arrow />
                </button>
              </div>
            ) : (
              <form onSubmit={enviarCorreo} className="contact-form">
                {isDirectOrder && (
                  <div className="config-alert config-alert--cyan">
                    <div className="config-alert-head">
                      <span className="mono config-alert-title">Orden directa de secuencia</span>
                      <button
                        type="button"
                        className="text-btn"
                        onClick={() => setIsDirectOrder(false)}
                      >
                        Regresar a cotización general
                      </button>
                    </div>
                    <p>
                      Carga tu secuencia en formato FASTA o pégala en el campo de
                      detalles. Diseñamos directamente sobre tu secuencia verificada.
                    </p>
                  </div>
                )}

                {plasmidConfig && !isDirectOrder && (
                  <div className="config-alert">
                    <div className="config-alert-head">
                      <span className="mono config-alert-title">
                        ADN recombinante configurado
                      </span>
                      <button type="button" className="text-btn" onClick={handleClearConfig}>
                        Remover
                      </button>
                    </div>
                    <div className="config-tags">
                      <span className="config-tag mono">Promotor · {plasmidConfig.promoter}</span>
                      <span className="config-tag mono">Gen · {plasmidConfig.goi}</span>
                      <span className="config-tag mono">
                        Resistencia · {plasmidConfig.resistance}
                      </span>
                    </div>
                  </div>
                )}

                <div className="form-grid">
                  <label className="field">
                    <span className="field-label">Nombre completo *</span>
                    <input
                      type="text"
                      name="nombre"
                      className="input"
                      placeholder="Dr(a). Nombre Apellido"
                      value={formData.nombre}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                    />
                  </label>

                  <label className="field">
                    <span className="field-label">Correo institucional *</span>
                    <input
                      type="email"
                      name="email"
                      className="input"
                      placeholder="nombre@universidad.edu.mx"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                    />
                  </label>

                  <label className="field">
                    <span className="field-label">Institución o empresa</span>
                    <input
                      type="text"
                      name="institucion"
                      className="input"
                      placeholder="Ej. UNAM — FES Iztacala"
                      value={formData.institucion}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </label>

                  <label className="field">
                    <span className="field-label">Tipo de servicio *</span>
                    <select
                      name="servicio"
                      className="input"
                      value={formData.servicio}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                    >
                      <option value="Síntesis y Clonación">
                        Síntesis + clonación en vector
                      </option>
                      <option value="Clonación en Vector de Destino">
                        Clonación en vector Plasmex / cliente
                      </option>
                      <option value="Purificación a Escala (Maxi/Giga)">
                        Purificación de ADN a gran escala
                      </option>
                      <option value="Consultoría e Integración">
                        Consultoría de bioprocesos y escalamiento
                      </option>
                    </select>
                  </label>

                  <label className="field">
                    <span className="field-label">Grado de pureza *</span>
                    <select
                      name="pureza"
                      className="input"
                      value={formData.pureza}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                    >
                      <option value="Research Grade">
                        Research Grade — expresión estándar
                      </option>
                      <option value="Transfection Grade">
                        Transfection — bajo endotoxinas
                      </option>
                      <option value="Pre-clinical / GMP-like">
                        Pre-clínico — máxima pureza in vivo
                      </option>
                    </select>
                  </label>

                  <label className="field">
                    <span className="field-label">Cantidad estimada *</span>
                    <select
                      name="cantidad"
                      className="input"
                      value={formData.cantidad}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                    >
                      <option value="100 µg">100 µg — lote estándar</option>
                      <option value="1 mg">1 mg — escalamiento mediano</option>
                      <option value="10 mg">10 mg — producción piloto</option>
                      <option value="100 mg+">100 mg o más — escala pre-clínica</option>
                      <option value="No estoy seguro">Por determinar con asesoría</option>
                    </select>
                  </label>
                </div>

                <label className="upload-zone">
                  <input
                    type="file"
                    accept=".fasta,.fa,.txt"
                    onChange={handleFastaUpload}
                    disabled={isSubmitting}
                  />
                  <span className="upload-icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </span>
                  <span className="upload-text">
                    {fastaFileName ? fastaFileName : 'Cargar archivo FASTA'}
                    <small>.fasta · .fa · .txt · se adjunta al mensaje</small>
                  </span>
                  <span className="mono upload-action">Seleccionar</span>
                </label>

                <label className="field">
                  <span className="field-label">Detalles del proyecto y especificaciones *</span>
                  <textarea
                    name="mensaje"
                    className="input textarea"
                    placeholder="Describe los mapas plasmídicos, insertos, tamaños en pares de bases (bp) y cualquier requerimiento biológico especial..."
                    value={formData.mensaje}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                  />
                </label>

                <button
                  type="submit"
                  className="btn btn-primary btn-block"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner" />
                      Procesando solicitud...
                    </>
                  ) : (
                    <>
                      Enviar solicitud de cotización
                      <Arrow />
                    </>
                  )}
                </button>

                {submitStatus === 'error' && (
                  <p className="form-status">
                    Hubo un problema de conexión al enviar el formulario. Reintenta o
                    escríbenos directamente para completar tu solicitud.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
