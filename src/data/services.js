export const SERVICES = [
  {
    number: '01',
    slug: 'diseno',
    tag: 'In silico',
    title: 'Diseño y optimización molecular',
    short:
      'Arquitectura genética antes de sintetizar: promotores, ORFs, terminadores y marcadores en un solo mapa coherente.',
    description:
      'Todo comienza con la arquitectura genética adecuada. Estructuramos mapas de plásmidos, seleccionamos y optimizamos ORFs —ajustando codones al organismo huésped—, promotores, terminadores y marcadores de selección para asegurar una expresión estable y de alto rendimiento. Un buen diseño puede incrementar tu producción hasta un 1000%.',
    specs: [
      'Optimización de codones',
      'Diseño in silico de mapas',
      'Tags y proteínas reporteras',
      'Predicción estructural',
    ],
    deliverables: [
      'Archivo GenBank (.gb) optimizado',
      'Reporte de compatibilidad in silico',
      'Mapa anotado del plásmido',
    ],
    cta: 'Configurar mi vector',
    action: 'workbench',
    accent: 'gold',
  },
  {
    number: '02',
    slug: 'clonacion',
    tag: 'Ensamble',
    title: 'Clonación y ensamble de ADN',
    short:
      'Gibson Assembly, Golden Gate y ligación tradicional, verificados por secuenciación capilar y NGS.',
    description:
      'Materializamos tus diseños virtuales con tecnologías de ensamblaje molecular avanzadas: Gibson Assembly, Golden Gate y ligación tradicional. Integramos tus genes de interés en el vector elegido y verificamos cada unión mediante secuenciación capilar Sanger para garantizar precisión del 100% libre de mutaciones.',
    specs: [
      'Ensamble de fragmentos',
      'Ligasas y restricción',
      'Secuenciación Sanger / NGS',
      'Validación de juntas',
    ],
    deliverables: [
      'Secuenciación capilar completa',
      'Glicerol stock del clon validado',
      'Cromatograma de lectura (.ab1)',
    ],
    cta: 'Iniciar clonación',
    action: 'contacto',
    accent: 'cyan',
  },
  {
    number: '03',
    slug: 'produccion',
    tag: 'Escala',
    title: 'Producción y purificación',
    short:
      'De microgramos a gramos, con porcentajes de superenrollado y endotoxinas bajo control analítico.',
    description:
      'Escalamos la producción a la medida de tu proyecto. Propagamos en biorreactores controlados y purificamos los plásmidos mediante columnas de intercambio aniónico, asegurando un porcentaje de ADN superenrollado excepcional y niveles de endotoxinas prácticamente indetectables mediante ensayo LAL cromogénico.',
    specs: [
      'Rendimientos de µg a gramos',
      'Pureza >90% superenrollado',
      'Endotoxinas <0.05 EU/µg',
      'Cromatografía de columna',
    ],
    deliverables: [
      'Plásmido purificado (liofilizado)',
      'Certificado de análisis (COA)',
      'Ensayo LAL de endotoxinas',
    ],
    cta: 'Solicitar producción',
    action: 'contacto',
    accent: 'gold',
  },
  {
    number: '04',
    slug: 'consultoria',
    tag: 'Escalamiento',
    title: 'Integración industrial y consultoría',
    short:
      'Del banco de laboratorio al lote piloto: bioseguridad, bioprocesos reproducibles y transferencia de tecnología.',
    description:
      'Llevamos tus desarrollos de laboratorio a una escala productiva real. Te asesoramos en el cumplimiento de normativas de bioseguridad, el diseño de bioprocesos reproducibles, la transferencia de tecnología y la optimización de lotes piloto para ensayos preclínicos preliminares.',
    specs: [
      'Diseño de bioprocesos piloto',
      'Protocolos e insumos',
      'Estudios de estabilidad',
      'Cumplimiento normativo',
    ],
    deliverables: [
      'Protocolo de escalamiento personalizado',
      'Análisis de costes operacionales',
      'Soporte regulatorio incluido',
    ],
    cta: 'Agendar consultoría',
    action: 'contacto',
    accent: 'cyan',
  },
];

export const QUALITY_ROWS = [
  {
    label: 'Porcentaje superenrollado',
    values: ['>85% · verificado en gel', '>90% · HPLC / capilar', '>95% · HPLC capilar validado'],
  },
  {
    label: 'Límite de endotoxinas',
    values: ['No controlado · típico <0.1 EU/µg', '<0.05 EU/µg · LAL', '<0.01 EU/µg o indetectable'],
  },
  {
    label: 'ARN residual',
    values: ['Trazas leves permitidas', 'Ausente · fluorometría', 'Ausente · método validado'],
  },
  {
    label: 'Proteína / genómico',
    values: ['No determinado', '<1% residual · Qubit', '<0.5% · cumplimiento de pureza'],
  },
  {
    label: 'Disolventes / sales',
    values: ['Trazas estándar', 'Mínimas · lavado exhaustivo', 'Límites validados de control'],
  },
  {
    label: 'Trazabilidad',
    values: ['Reporte básico Sanger', 'COA + Sanger / NGS', 'Trazabilidad completa de lote + COA + NGS'],
  },
  {
    label: 'Aplicación recomendada',
    values: [
      'PCR, secuenciación, clonado, expresión bacteriana.',
      'Transfección en mamíferos, CRISPR/Cas9, producción viral AAV/lentivirus.',
      'Terapia génica preclínica in vivo, prototipado de vacunas de ADN.',
    ],
  },
];
