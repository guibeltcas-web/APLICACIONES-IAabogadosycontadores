import { LawCode, LawDocument, LegalCitation } from '../types/fiscal';

export const OFFICIAL_LAW_URLS: Record<LawCode, string> = {
  LISR: 'https://www.diputados.gob.mx/LeyesBiblio/ref/lisr.htm',
  CFF: 'https://www.diputados.gob.mx/LeyesBiblio/ref/cff.htm',
  LIVA: 'https://www.diputados.gob.mx/LeyesBiblio/ref/liva.htm',
  LIF2027: 'https://www.diputados.gob.mx/LeyesBiblio/index.htm',
  RMF2027: 'https://www.sat.gob.mx/normatividad',
  LSS: 'https://www.diputados.gob.mx/LeyesBiblio/ref/lss.htm',
  SAT: 'https://www.sat.gob.mx/',
};

export function cite(lawCode: LawCode, articles: string, customUrl?: string): LegalCitation {
  const names: Record<LawCode, string> = {
    LISR: 'LISR',
    CFF: 'CFF',
    LIVA: 'LIVA',
    LIF2027: 'LIF 2027',
    RMF2027: 'RMF 2027',
    LSS: 'LSS / LFT',
    SAT: 'Portal SAT',
  };
  return {
    lawCode,
    articles,
    label: `${names[lawCode]} · ${articles}`,
    url: customUrl || OFFICIAL_LAW_URLS[lawCode],
  };
}

export const LAWS_DIRECTORY_2027: LawDocument[] = [
  {
    id: 'LISR',
    shortName: 'LISR 2027',
    fullName: 'Ley del Impuesto sobre la Renta',
    vigencia: 'Disposiciones vigentes al 1 de enero de 2027 (Reforma DOF 13 nov 2026)',
    description:
      'Regula la tributación de Personas Morales del Régimen General (Título II), Personas Morales con Fines No Lucrativos y Donatarias (Título III) y el Régimen Simplificado de Confianza para Personas Morales (Título VII, Capítulo XII).',
    officialUrl: 'https://www.diputados.gob.mx/LeyesBiblio/ref/lisr.htm',
    secondaryUrl: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LISR.pdf',
    secondaryLabel: 'Texto vigente en PDF',
    regimes: ['titulo-ii', 'resico', 'titulo-iii'],
    articles: [
      {
        article: 'Art. 9 y 14',
        topic: 'Resultado fiscal, tasa 30%, pagos provisionales y declaración anual',
        summary: 'Determinación de utilidad fiscal, pagos provisionales mensuales con coeficiente de utilidad y plazo anual al 31 de marzo.',
        regimes: ['titulo-ii'],
      },
      {
        article: 'Art. 25 y 27',
        topic: 'Deducciones autorizadas y requisitos de estricta indispensabilidad',
        summary: 'Condiciones de fondo y forma: CFDI, pago bancarizado > $2,000, registro contable, retenciones y materialidad de anticipos.',
        regimes: ['titulo-ii', 'resico'],
        isNew2027: true,
      },
      {
        article: 'Art. 77 y 78',
        topic: 'CUFIN, CUCA y distribución de dividendos o reembolsos de capital',
        summary: 'Control actualizado de la Cuenta de Utilidad Fiscal Neta y Cuenta de Capital de Aportación respaldado con actas de asamblea.',
        regimes: ['titulo-ii', 'resico'],
      },
      {
        article: 'Art. 78-A (Reforma 2027)',
        topic: 'Mecanismo de control de deducciones y límite a pérdidas fiscales (> $50M)',
        summary: 'Para personas morales con ingresos acumulables superiores a $50 millones: límite cuantitativo en deducciones (99% si <= 96.67% de ingresos, tope 96.67%) y amortización de pérdidas fiscales limitada al 50% de la utilidad fiscal.',
        regimes: ['titulo-ii'],
        isNew2027: true,
      },
      {
        article: 'Arts. 79, 80, 82 y 86',
        topic: 'Título III: Fines no lucrativos, remanente distribuible y donatarias',
        summary: 'Catalogación de entidades no lucrativas, supuestos de remanente distribuible ficto, tope de ingresos ajenos (10% / 50%) y declaración anual al 15 de febrero.',
        regimes: ['titulo-iii'],
      },
      {
        article: 'Art. 138 RLISR',
        topic: 'Límite de gastos administrativos (5%) en Donatarias Autorizadas',
        summary: 'Los donativos destinados a cubrir gastos de administración no pueden exceder del 5% del total de donativos y sus rendimientos.',
        regimes: ['titulo-iii'],
      },
      {
        article: 'Arts. 206 al 215 (Reforma 2027)',
        topic: 'RESICO Personas Morales: umbral de $50M, opcionalidad y flujo de efectivo',
        summary: 'Eleva el límite de ingresos anuales de $35M a $50 millones, consolida el carácter opcional y la reincorporación para sociedades de personas físicas, tributando sobre cobros y pagos efectivos.',
        regimes: ['resico'],
        isNew2027: true,
      },
      {
        article: 'Arts. 94, 96, 99 y 106',
        topic: 'Nómina, asimilados a salarios y retenciones a terceros',
        summary: 'Obligación de retener y enterar ISR por salarios, asimilados y servicios profesionales/arrendamiento prestados por personas físicas.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
    ],
  },
  {
    id: 'LIF2027',
    shortName: 'LIF 2027',
    fullName: 'Ley de Ingresos de la Federación para el Ejercicio Fiscal de 2027',
    vigencia: 'Publicada en el DOF el 13 de noviembre de 2026 · Vigente del 1 de enero al 31 de diciembre de 2027',
    description:
      'Establece el Programa de Verificación del SAT para Personas Morales del Título III, reportes obligatorios de Donatarias, la facilidad de IVA del 7% para RESICO, repatriación de capitales y el estímulo temporal de regularización fiscal.',
    officialUrl: 'https://www.diputados.gob.mx/LeyesBiblio/index.htm',
    secondaryUrl: 'https://www.dof.gob.mx/',
    secondaryLabel: 'Diario Oficial de la Federación (DOF)',
    regimes: ['titulo-ii', 'resico', 'titulo-iii'],
    articles: [
      {
        article: 'Art. Trigésimo Transitorio',
        topic: 'Programa de Verificación y Comprobación del SAT para Título III',
        summary: 'Faculta e instruye al SAT a ejecutar un programa focalizado de revisión a personas morales con fines no lucrativos y donatarias autorizadas sobre congruencia del objeto social, trazabilidad y transparencia.',
        regimes: ['titulo-iii'],
        isNew2027: true,
      },
      {
        article: 'Art. 28, Apartados B y C',
        topic: 'Reporte de Donatarias Autorizadas y cruces de transparencia',
        summary: 'Obliga a SHCP y SAT a publicar información clasificada por origen de ingresos (donativos nacionales/extranjeros, cuotas, apoyos, arrendamientos) cruzada con los informes de transparencia.',
        regimes: ['titulo-iii'],
        isNew2027: true,
      },
      {
        article: 'Facilidad IVA 7% (RESICO)',
        topic: 'Alternativa de pago mensual de IVA con tasa efectiva del 7%',
        summary: 'Permite a contribuyentes en RESICO optar por determinar y pagar el IVA mensual aplicando una tasa efectiva del 7% sobre ingresos gravados efectivamente cobrados.',
        regimes: ['resico'],
        isNew2027: true,
      },
      {
        article: 'Art. Vigésimo Primero Transitorio',
        topic: 'Estímulo de Regularización Fiscal 2027',
        summary: 'Permite la reducción de hasta el 100% en multas, recargos y gastos de ejecución al autocorregir o presentar declaraciones omitidas de ejercicios 2025 y anteriores durante 2027.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
        isNew2027: true,
      },
      {
        article: 'Transitorios · Repatriación 7.5%',
        topic: 'Retorno de capitales mantenidos en el extranjero',
        summary: 'Esquema temporal con tasa preferencial del 7.5% de ISR para capitales lícitos retornados e invertidos en el país, sujeto a reglas estrictas de control de CUFIN y permanencia.',
        regimes: ['titulo-ii'],
        isNew2027: true,
      },
    ],
  },
  {
    id: 'CFF',
    shortName: 'CFF 2027',
    fullName: 'Código Fiscal de la Federación',
    vigencia: 'Disposiciones vigentes para el ejercicio fiscal 2027',
    description:
      'Marco sustantivo y procedimental de facultades de comprobación, razón de negocios, contabilidad electrónica, emisión y cancelación de CFDI, listas negras 69 y 69-B, Buzón Tributario y opinión de cumplimiento.',
    officialUrl: 'https://www.diputados.gob.mx/LeyesBiblio/ref/cff.htm',
    secondaryUrl: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/CFF.pdf',
    secondaryLabel: 'Texto vigente en PDF',
    regimes: ['titulo-ii', 'resico', 'titulo-iii'],
    articles: [
      {
        article: 'Art. 5-A',
        topic: 'Razón de negocios y recaracterización de actos jurídicos',
        summary: 'Exige que los actos jurídicos generen un beneficio económico razonablemente esperado superior al beneficio fiscal.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
      {
        article: 'Arts. 17-K y 17-H Bis',
        topic: 'Buzón Tributario y restricción temporal del CSD',
        summary: 'Obligación de mantener habilitado y monitoreado el Buzón Tributario; causales de restricción de sellos digitales por discrepancias CFDI vs declaraciones.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
      {
        article: 'Arts. 28, 29 y 29-A',
        topic: 'Contabilidad electrónica, emisión y cancelación de CFDI 4.0',
        summary: 'Envío mensual de balanzas y catálogo de cuentas, reglas de timbrado, motivos de cancelación y CFDI sustituto.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
      {
        article: 'Art. 32-D',
        topic: 'Opinión del cumplimiento de obligaciones fiscales',
        summary: 'Validación mensual de cumplimiento positivo ante el SAT para contratar con el sector público, mantener estímulos y conservar autorización de donataria.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
      {
        article: 'Art. 33 frac. I inciso i)',
        topic: 'Parámetros de tasa efectiva de ISR por sector económico',
        summary: 'Facultad del SAT para publicar tasas efectivas de referencia y emitir cartas invitación cuando la tasa del contribuyente resulta inferior al parámetro.',
        regimes: ['titulo-ii'],
      },
      {
        article: 'Arts. 69 y 69-B',
        topic: 'Listas de incumplidos y operaciones inexistentes (EFOS / EDOS)',
        summary: 'Presunción de inexistencia de operaciones amparadas en CFDI emitidos sin activos, personal o infraestructura; plazo de 30 días para acreditar materialidad.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
    ],
  },
  {
    id: 'LIVA',
    shortName: 'LIVA 2027',
    fullName: 'Ley del Impuesto al Valor Agregado',
    vigencia: 'Disposiciones vigentes para el ejercicio fiscal 2027',
    description:
      'Regula la causación y acreditamiento del IVA con base en flujo de efectivo efectivamente cobrado y pagado, retenciones de IVA, devoluciones de saldos a favor y presentación de la DIOT.',
    officialUrl: 'https://www.diputados.gob.mx/LeyesBiblio/ref/liva.htm',
    secondaryUrl: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LIVA.pdf',
    secondaryLabel: 'Texto vigente en PDF',
    regimes: ['titulo-ii', 'resico', 'titulo-iii'],
    articles: [
      {
        article: 'Art. 1-A',
        topic: 'Retenciones de IVA a personas físicas y fletes',
        summary: 'Retención obligatoria de dos terceras partes del IVA en servicios profesionales/arrendamiento de personas físicas y 4% en autotransporte terrestre de bienes.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
      {
        article: 'Arts. 1-B y 5',
        topic: 'Momento de causación y requisitos de acreditamiento del IVA',
        summary: 'El IVA únicamente es acreditable cuando la contraprestación ha sido efectivamente pagada y el gasto es estrictamente deducible para ISR.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
      {
        article: 'Art. 32 frac. VIII',
        topic: 'Declaración Informativa de Operaciones con Terceros (DIOT)',
        summary: 'Reporte mensual de proveedores y montos de IVA trasladado/pagado; insumo clave en los cruces automáticos del SAT.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
    ],
  },
  {
    id: 'RMF2027',
    shortName: 'RMF 2027',
    fullName: 'Resolución Miscelánea Fiscal para 2027 y sus Anexos',
    vigencia: 'Normatividad administrativa SAT vigente para 2027',
    description:
      'Reglas de carácter general emitidas por el SAT para la operación de CFDI 4.0, Complemento de Recepción de Pagos (REP), cancelaciones, contabilidad electrónica, RESICO, aviso de opción y lineamientos del programa de verificación Título III.',
    officialUrl: 'https://www.sat.gob.mx/normatividad',
    secondaryUrl: 'https://www.dof.gob.mx/',
    secondaryLabel: 'Publicaciones DOF',
    regimes: ['titulo-ii', 'resico', 'titulo-iii'],
    articles: [
      {
        article: 'Regla 2.7.1.32 y 2.7.1.35',
        topic: 'Emisión de Complemento de Recepción de Pagos (REP / PPD)',
        summary: 'El REP debe emitirse a más tardar al quinto día natural del mes inmediato siguiente al que corresponda el pago recibido.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
      {
        article: 'Regla 2.7.1.47',
        topic: 'Plazos y claves de motivo para cancelación de CFDI',
        summary: 'Cancelación a más tardar en el mes en que se deba presentar la declaración anual del ISR correspondiente al ejercicio en que se expidió.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
      {
        article: 'Regla 2.8.1.6',
        topic: 'Envío de contabilidad electrónica (balanza y catálogo)',
        summary: 'Personas morales envían su balanza de comprobación a más tardar en los primeros 3 días hábiles del segundo mes posterior.',
        regimes: ['titulo-ii', 'titulo-iii'],
      },
      {
        article: 'Cap. 3.10 y Reglas Título III 2027',
        topic: 'Donatarias Autorizadas, Declaración de Transparencia y verificación LIF 2027',
        summary: 'Lineamientos operativos para conservar la autorización de donataria, presentar transparencia en mayo y atender verificaciones del SAT.',
        regimes: ['titulo-iii'],
        isNew2027: true,
      },
    ],
  },
  {
    id: 'LSS',
    shortName: 'LSS / LFT / REPSE',
    fullName: 'Ley del Seguro Social, Infonavit y Subcontratación Especializada (REPSE)',
    vigencia: 'Disposiciones laborales y de seguridad social vigentes 2027',
    description:
      'Control de congruencia entre CFDI de nómina, Salario Base de Cotización (SBC), cuotas IMSS/SUA e Infonavit, así como validación del registro REPSE ante la STPS para deducibilidad y acreditamiento de servicios especializados.',
    officialUrl: 'https://www.diputados.gob.mx/LeyesBiblio/ref/lss.htm',
    secondaryUrl: 'https://repse.stps.gob.mx/',
    secondaryLabel: 'Padrón Público REPSE (STPS)',
    regimes: ['titulo-ii', 'resico', 'titulo-iii'],
    articles: [
      {
        article: 'Arts. 15, 27 y 30 LSS',
        topic: 'Integración del Salario Base de Cotización (SBC) y SUA',
        summary: 'Conciliación mensual obligatoria entre percepciones timbradas en CFDI de nómina y cuotas obrero-patronales determinadas en SUA.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
      {
        article: 'Art. 15 LFT y Art. 15-D CFF',
        topic: 'Servicios especializados y registro REPSE vigente',
        summary: 'Solo son deducibles y acreditables los servicios especializados prestados por contratistas con registro REPSE activo y documentación mensual (CFDI nómina, pagos IMSS/Infonavit e IVA).',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
    ],
  },
  {
    id: 'SAT',
    shortName: 'Consultas SAT',
    fullName: 'Accesos Directos a Herramientas Preventivas del Portal SAT',
    vigencia: 'Servicios digitales oficiales del SAT',
    description:
      'Portales institucionales para validar proveedores en listas 69 y 69-B, consultar el Visor de Facturas y Nómina, obtener la Opinión 32-D y monitorear el Buzón Tributario.',
    officialUrl: 'https://www.sat.gob.mx/',
    secondaryUrl: 'http://omawww.sat.gob.mx/cifras_sat/Paginas/datos/vinculo.html?page=ListCompleta69B.html',
    secondaryLabel: 'Consulta Lista 69-B SAT',
    regimes: ['titulo-ii', 'resico', 'titulo-iii'],
    articles: [
      {
        article: 'Buzón Tributario',
        topic: 'Revisión semanal de comunicados, cartas invitación y actos administrativos',
        summary: 'La notificación surte efectos al cuarto día hábil siguiente a su depósito si no se abre antes; revisar cada semana evita vencimientos inadvertidos.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
      {
        article: 'Visores SAT (Ingresos, Deducciones y Nómina)',
        topic: 'Conciliación previa a la presentación de declaraciones',
        summary: 'Permiten validar exactamente qué CFDI considera prellenados el SAT antes de enviar pagos provisionales y declaración anual.',
        regimes: ['titulo-ii', 'resico', 'titulo-iii'],
      },
    ],
  },
];
