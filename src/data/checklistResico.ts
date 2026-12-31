import { ChecklistItem } from '../types/fiscal';
import { cite } from './laws2027';

export const CHECKLIST_RESICO: ChecklistItem[] = [
  // 1. Elegibilidad y Reglas 2027
  {
    id: 'res-1',
    regime: 'resico',
    numero: 1,
    seccion: '1. Elegibilidad y Reglas 2027',
    punto:
      'Validación del nuevo umbral de $50 millones de pesos y requisitos de socios (solo personas físicas sin vinculación prohibida)',
    periodicidad: 'Anual / Mensual',
    evidencia: 'Cédula de ingresos acumulados y verificación de socios',
    explicacion:
      'A partir del 1 de enero de 2027, la reforma a la LISR elevó el límite máximo de ingresos anuales para Personas Morales en RESICO de $35 millones a $50 millones de pesos. Sigue siendo requisito indispensable estar constituida únicamente por personas físicas que no sean socios de otras sociedades con control efectivo.',
    pasos: [
      'Valida que los ingresos totales efectivamente cobrados en el ejercicio inmediato anterior no rebasaron $50,000,000 MXN y monitorea mensualmente el acumulado 2027.',
      'Confirma en el libro de socios y constancias fiscales que el 100% de los accionistas o socios son personas físicas (sin personas morales como socias).',
      'Verifica que ningún socio tenga control o administración sobre otra persona moral en términos del Art. 206 segundo párrafo LISR.',
    ],
    riesgoSAT: 'Expulsión automática al Régimen General del Título II con recálculo retroactivo de impuestos y pérdida de deducción de compras por flujo.',
    alerta2027: 'Novedad 2027: El límite anual de RESICO Personas Morales subió de $35M a $50 millones de pesos (DOF 13 nov 2026).',
    esNovedad2027: true,
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Art. 206 (Reforma 2027)'),
    ],
    fechaLimiteRelacionada: 'Monitoreo mensual · Cierre 31 de enero',
  },
  {
    id: 'res-2',
    regime: 'resico',
    numero: 2,
    seccion: '1. Elegibilidad y Reglas 2027',
    punto:
      'Ejercicio de opcionalidad o reincorporación a RESICO PM 2027: presentar aviso de actualización en tiempo',
    periodicidad: 'Anual (Enero 2027)',
    evidencia: 'Acuse de aviso de actualización de actividades económicas',
    explicacion:
      'La reforma 2027 consolida el carácter opcional del RESICO para Personas Morales elegibles y abre facilidades para la reincorporación de sociedades que previamente habían salido, siempre que estén al corriente y dentro del tope de $50 millones.',
    pasos: [
      'Modela financieramente la conveniencia entre permanecer en RESICO PM (flujo de efectivo) o tributar en Título II (coeficiente de utilidad) antes de finalizar enero 2027.',
      'Si te incorporas o reincorporas a RESICO PM para 2027, presenta el aviso de actualización de actividades económicas y obligaciones ante el SAT a más tardar el 31 de enero de 2027.',
      'Conserva el acuse y verifica que tu Constancia de Situación Fiscal refleje correctamente el régimen 626 (RESICO PM).',
    ],
    riesgoSAT: 'Tributación en un régimen distinto al planeado y discrepancias en formularios prellenados del portal SAT.',
    alerta2027: 'Novedad 2027: Se flexibiliza la opcionalidad y se habilita la reincorporación cumpliendo requisitos de cumplimiento y tope de $50M.',
    esNovedad2027: true,
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Arts. 206 y 214 (Reforma 2027)'),
      cite('CFF', 'Art. 27'),
    ],
    fechaLimiteRelacionada: '31 de enero de 2027',
  },
  {
    id: 'res-3',
    regime: 'resico',
    numero: 3,
    seccion: '1. Elegibilidad y Reglas 2027',
    punto:
      'Evaluación y control de la facilidad de IVA con tasa efectiva del 7% mensual (LIF 2027) vs esquema ordinario',
    periodicidad: 'Anual / Mensual',
    evidencia: 'Cálculo comparativo IVA 7% vs IVA acreditable y acuse de opción',
    explicacion:
      'La Ley de Ingresos de la Federación 2027 ofrece a los contribuyentes en RESICO la alternativa de determinar y pagar el IVA mensual aplicando una tasa efectiva del 7% sobre ingresos gravados efectivamente cobrados, simplificando el cálculo administrativo.',
    pasos: [
      'Compara tu margen real de IVA por pagar (IVA cobrado 16% menos IVA pagado acreditable) frente al 7% directo sobre ingresos gravados cobrados.',
      'Si tu margen de valor agregado hace conveniente la tasa efectiva del 7%, valida las reglas de ejercicio en la LIF 2027 y RMF 2027 y aplícala de forma consistente durante el ejercicio.',
      'Si permaneces en el esquema ordinario de IVA (16% menos acreditable), concilia estrictamente DIOT, REP y flujo bancario mes a mes.',
    ],
    riesgoSAT: 'Aplicación indebida de acreditamiento de IVA simultáneamente con la tasa efectiva del 7% o errores de base gravable.',
    alerta2027: 'Novedad 2027: Alternativa en LIF 2027 para determinar IVA mensual mediante tasa efectiva del 7% sobre ingresos gravados cobrados.',
    esNovedad2027: true,
    prioridad: 'Alta',
    fundamentos: [
      cite('LIF2027', 'Facilidad IVA tasa efectiva 7% RESICO'),
      cite('LIVA', 'Arts. 1-B y 5-D'),
    ],
    fechaLimiteRelacionada: '31 de enero (opción) y día 17 mensual',
  },

  // 2. Flujo de Efectivo, CFDI y Cruces
  {
    id: 'res-4',
    regime: 'resico',
    numero: 4,
    seccion: '2. Flujo de efectivo y cruces CFDI',
    punto:
      'Ingresos efectivamente cobrados (PUE + REP) vs declaración mensual de ISR e IVA: cero diferencias sin conciliar',
    periodicidad: 'Mensual',
    evidencia: 'Conciliación flujo de efectivo CFDI-bancos-declaración',
    explicacion:
      'En RESICO Personas Morales el ISR se causa al momento del cobro efectivo (igual que el IVA). El SAT precarga automáticamente las facturas PUE del mes más los Complementos de Pago (REP) recibidos.',
    pasos: [
      'Concilia todas las facturas PUE emitidas en el mes y confirma que realmente fueron cobradas antes del cierre del mes (si no se cobraron, deben emitirse como PPD).',
      'Suma los cobros de facturas PPD con su REP emitido a más tardar el día 5 del mes siguiente y resta notas de crédito efectivamente aplicadas.',
      'Amarra la suma total cobrada contra los depósitos identificados en estados de cuenta bancarios y el prellenado del SAT.',
    ],
    riesgoSAT: 'Acumulación anticipada de ingresos no cobrados por emitir PUE indebidamente o cartas invitación por diferencias entre bancos y declaraciones.',
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Arts. 207 y 211'),
      cite('RMF2027', 'Regla 2.7.1.32'),
    ],
    fechaLimiteRelacionada: 'Día 5 (REP) y día 17 del mes siguiente',
  },
  {
    id: 'res-5',
    regime: 'resico',
    numero: 5,
    seccion: '2. Flujo de efectivo y cruces CFDI',
    punto:
      'Deducciones efectivamente pagadas y compras (no costo de ventas): validar pago bancarizado, CFDI y REP recibido',
    periodicidad: 'Mensual',
    evidencia: 'Cédula mensual de egresos pagados vs CFDI recibidos',
    explicacion:
      'A diferencia del Título II, en RESICO PM se deducen las adquisiciones de mercancías y gastos estrictamente indispensables en el mes en que efectivamente se pagan, siempre que cuenten con CFDI y medio de pago autorizado.',
    pasos: [
      'Verifica que cada compra o gasto incluido en el pago provisional de ISR tenga salida efectiva de dinero en el estado de cuenta bancario del mes.',
      'Para facturas de proveedores con método PPD, exige el Complemento de Pago (REP) para respaldar tanto la deducción en ISR como el acreditamiento de IVA (si aplica esquema ordinario).',
      'Excluye partidas no deducibles (gastos sin CFDI, pagos en efectivo > $2,000 MXN, multas o gastos personales de socios).',
    ],
    riesgoSAT: 'Rechazo de deducciones en el pago provisional y recálculo de utilidad fiscal a la tasa del 30%.',
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Arts. 208 y 210'),
      cite('LIVA', 'Art. 5 frac. III'),
    ],
    fechaLimiteRelacionada: 'Día 17 del mes siguiente',
  },
  {
    id: 'res-6',
    regime: 'resico',
    numero: 6,
    seccion: '2. Flujo de efectivo y cruces CFDI',
    punto:
      'Deducción acelerada de inversiones (Art. 209 LISR): aplicar porcentajes mayores cuando las inversiones del ejercicio no excedan $3 millones',
    periodicidad: 'Mensual / Anual',
    evidencia: 'Cédula de activos fijos y depreciación fiscal Art. 209',
    explicacion:
      'Uno de los principales beneficios del RESICO PM es aplicar porcentajes máximos de deducción de inversiones más altos (ej. 50% en equipo de cómputo, 25% en mobiliario, 13% en construcciones) siempre que el monto total de inversiones en el ejercicio no exceda de $3,000,000 MXN.',
    pasos: [
      'Lleva un control separado de inversiones adquiridas durante el ejercicio para validar si permanecen dentro del límite de $3 millones de pesos.',
      'Verifica que los bienes se hayan efectivamente pagado y puesto en uso, aplicando los porcentajes exactos del Art. 209 LISR.',
      'Si las inversiones superan $3 millones, aplica los porcentajes ordinarios de la Sección II del Capítulo II del Título II.',
    ],
    riesgoSAT: 'Deducción en exceso de activos fijos y diferencias en la Declaración Anual.',
    prioridad: 'Media',
    fundamentos: [
      cite('LISR', 'Art. 209'),
    ],
    fechaLimiteRelacionada: 'Control mensual y Declaración Anual 31 de marzo',
  },
  {
    id: 'res-7',
    regime: 'resico',
    numero: 7,
    seccion: '2. Flujo de efectivo y cruces CFDI',
    punto:
      'Bancos vs flujo declarado: depósitos identificados uno por uno, préstamos con fecha cierta y traspasos documentados',
    periodicidad: 'Mensual',
    evidencia: 'Conciliación bancaria mensual firmada',
    explicacion:
      'Al tributar sobre flujo de efectivo, el estado de cuenta bancario es la prueba central de tus ingresos y deducciones. Todo depósito sin factura ni contrato de préstamo/aportación se presume ingreso acumulable.',
    pasos: [
      'Concilia el 100% de abonos bancarios contra facturas cobradas (PUE y REP).',
      'Documenta préstamos recibidos y aportaciones de socios mediante contrato/acta con fecha cierta ante notario o corredor.',
      'Identifica claramente traspasos entre cuentas propias para evitar que se dupliquen como ingresos presuntos.',
    ],
    riesgoSAT: 'Determinación presuntiva de ingresos por depósitos no aclarados (Art. 59 frac. III CFF).',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Art. 59 frac. III'),
      cite('LISR', 'Art. 207'),
    ],
    fechaLimiteRelacionada: 'Cierre mensual',
  },
  {
    id: 'res-8',
    regime: 'resico',
    numero: 8,
    seccion: '2. Flujo de efectivo y cruces CFDI',
    punto: 'Cancelaciones de CFDI y DIOT mensual conciliadas antes del cierre de plazo',
    periodicidad: 'Mensual',
    evidencia: 'Reporte de cancelaciones y acuse de DIOT',
    explicacion:
      'Las cancelaciones de CFDI en RESICO alteran directamente los ingresos prellenados del mes. Asimismo, la DIOT debe presentarse mensualmente salvo disposición específica de relevo aplicable por opción.',
    pasos: [
      'Cancela únicamente con motivo correcto ("01"-"04") y documentación soporte antes del 31 de marzo del año siguiente.',
      'Presenta la DIOT mensual conciliada contra el IVA acreditable (cuando tributas en IVA ordinario) o verifica obligaciones informativas aplicables bajo la facilidad de tasa efectiva del 7%.',
    ],
    riesgoSAT: 'Multas por cancelación fuera de plazo (5% a 10%) y omisión de declaraciones informativas.',
    prioridad: 'Media',
    fundamentos: [
      cite('CFF', 'Art. 29-A'),
      cite('LIVA', 'Art. 32 frac. VIII'),
      cite('RMF2027', 'Regla 2.7.1.47'),
    ],
    fechaLimiteRelacionada: 'Fin de mes (DIOT) y 31 de marzo (cancelaciones)',
  },

  // 3. Proveedores y Materialidad
  {
    id: 'res-9',
    regime: 'resico',
    numero: 9,
    seccion: '3. Proveedores y materialidad',
    punto: 'Listas 69-B y 69: validar RFC de proveedores antes de cada pago y archivar consulta fechada',
    periodicidad: 'Por pago / Mensual',
    evidencia: 'Consulta 69-B archivada con fecha',
    explicacion:
      'El régimen simplificado NO exime de las consecuencias del Art. 69-B CFF. Deducir facturas de un EFOS provoca rechazo de la deducción, recálculo del 30% de ISR y posible restricción de sellos digitales.',
    pasos: [
      'Consulta a todo proveedor nuevo y previo a pagos relevantes en los listados oficiales 69-B y 69 del SAT.',
      'Archiva mensualmente la consulta fechada del padrón completo de proveedores.',
    ],
    riesgoSAT: 'Rechazo de deducciones, restricción temporal de CSD y créditos fiscales.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 69, 69-B y 17-H Bis'),
      cite('SAT', 'Consulta Lista 69-B', 'http://omawww.sat.gob.mx/cifras_sat/Paginas/datos/vinculo.html?page=ListCompleta69B.html'),
    ],
    fechaLimiteRelacionada: 'Previo a cada pago / Mensual',
  },
  {
    id: 'res-10',
    regime: 'resico',
    numero: 10,
    seccion: '3. Proveedores y materialidad',
    punto: 'Expediente del proveedor, REPSE vigente en servicios especializados y materialidad de operaciones relevantes',
    periodicidad: 'Por operación / Anual',
    evidencia: 'Expediente de proveedor y carpeta de materialidad',
    explicacion:
      'Para sostener la deducción de servicios, compras relevantes y anticipos efectivamente pagados, necesitas demostrar capacidad del proveedor, registro REPSE (si es especializado) y entregables reales.',
    pasos: [
      'Solicita al alta CSF, Opinión 32-D positiva y registro REPSE vigente en el portal de la STPS cuando aplique.',
      'Integra por cada operación relevante: cotización, contrato, CFDI, transferencia bancaria y evidencia tangible de recepción (entregables, bitácoras, almacén o Carta Porte).',
      'Documenta la razón de negocios (Art. 5-A CFF) en pagos relevantes o con socios/partes relacionadas.',
    ],
    riesgoSAT: 'No deducibilidad de erogaciones por falta de materialidad o incumplimiento de requisitos REPSE.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 5-A y 15-D'),
      cite('LISR', 'Arts. 27 y 210'),
      cite('LSS', 'Padrón REPSE', 'https://repse.stps.gob.mx/'),
    ],
    fechaLimiteRelacionada: 'Al alta y por cada operación relevante',
  },

  // 4. Nómina y Retenciones
  {
    id: 'res-11',
    regime: 'resico',
    numero: 11,
    seccion: '4. Nómina y retenciones',
    punto: 'CFDI de nómina vs ISR retenido vs IMSS/SUA e Infonavit: conciliación completa',
    periodicidad: 'Mensual',
    evidencia: 'Conciliación nómina-ISR-SUA',
    explicacion:
      'Las erogaciones por sueldos y salarios en RESICO PM solo son deducibles si están timbradas en CFDI de nómina, efectivamente pagadas y con retenciones de ISR y cuotas IMSS enteradas en plazo.',
    pasos: [
      'Valida mensualmente en el Visor de Nómina SAT que los CFDI timbrados coincidan con los pagos bancarios y el entero de ISR del día 17.',
      'Coteja percepciones, días y Salario Base de Cotización (SBC) contra el pago mensual del SUA (IMSS e Infonavit).',
      'Supervisa que asimilados u honorarios recurrentes no encubran subordinación laboral.',
    ],
    riesgoSAT: 'No deducibilidad de nómina en Declaración Anual, restricción de CSD por retenciones y diferencias IMSS.',
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Arts. 96, 99 y 210'),
      cite('LSS', 'Arts. 15, 27 y 39'),
    ],
    fechaLimiteRelacionada: 'Día 17 del mes siguiente',
  },
  {
    id: 'res-12',
    regime: 'resico',
    numero: 12,
    seccion: '4. Nómina y retenciones',
    punto: 'Retenciones a terceros (personas físicas, arrendamiento, RESICO PF 1.25% y fletes 4% IVA)',
    periodicidad: 'Mensual',
    evidencia: 'Papeles de trabajo y acuses de pago de retenciones',
    explicacion:
      'Toda Persona Moral en RESICO que realice pagos a personas físicas en RESICO debe retener el 1.25% de ISR (Art. 113-J LISR), así como 10% en honorarios/arrendamiento general y las retenciones de IVA correspondientes.',
    pasos: [
      'Revisa el régimen fiscal del emisor en cada CFDI recibido de persona física antes de programar el pago.',
      'Confirma que la retención esté desglosada en el XML y entérala al SAT a más tardar el día 17 del mes siguiente al pago efectivo.',
    ],
    riesgoSAT: 'Responsabilidad solidaria por retenciones omitidas y rechazo de la deducción.',
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Arts. 106, 113-J y 116'),
      cite('LIVA', 'Art. 1-A'),
    ],
    fechaLimiteRelacionada: 'Día 17 del mes siguiente',
  },

  // 5. Cierre Anual y Expediente de Defensa
  {
    id: 'res-13',
    regime: 'resico',
    numero: 13,
    seccion: '5. Cierre anual y defensa',
    punto: 'Declaración Anual RESICO PM (31 de marzo), PTU, pérdidas fiscales y actualización de CUFIN/CUCA',
    periodicidad: 'Anual',
    evidencia: 'Declaración anual, cédula PTU y saldos CUFIN/CUCA',
    explicacion:
      'Las Personas Morales en RESICO determinan su ISR anual aplicando la tasa del 30% sobre la utilidad fiscal (ingresos cobrados menos deducciones pagadas y PTU pagada), y siguen obligadas a llevar control de CUFIN y CUCA para reparto de dividendos a sus socios.',
    pasos: [
      'Concilia los 12 pagos provisionales de flujo de efectivo contra el precargado de la Declaración Anual antes del 31 de marzo.',
      'Determina la base de PTU (Art. 212 LISR) y prepara el pago a más tardar el 30 de mayo.',
      'Actualiza CUFIN y CUCA anualmente y respalda cualquier reparto de dividendos con acta de asamblea y retención del 10% a socios personas físicas.',
    ],
    riesgoSAT: 'Diferencias en declaración anual, multas por PTU o ISR adicional piramidado en distribución de dividendos.',
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Arts. 77, 78, 212 y 140'),
    ],
    fechaLimiteRelacionada: '31 de marzo (Anual) y 30 de mayo (PTU)',
  },
  {
    id: 'res-14',
    regime: 'resico',
    numero: 14,
    seccion: '5. Cierre anual y defensa',
    punto: 'Buzón Tributario semanal, domicilio localizable, Opinión 32-D positiva y carpeta fiscal por ejercicio',
    periodicidad: 'Semanal / Mensual',
    evidencia: 'Bitácora de buzón, CSF, Opinión 32-D y carpeta 2027',
    explicacion:
      'Estar al corriente en declaraciones y mantener opinión de cumplimiento positiva es condición clave para conservar beneficios, evitar salida del régimen y aprovechar facilidades 2027 como el estímulo de regularización fiscal.',
    pasos: [
      'Revisa el Buzón Tributario cada semana y guarda bitácora de consulta.',
      'Descarga mensualmente la Opinión de Cumplimiento 32-D positiva y verifica que tu domicilio fiscal aparezca como "Localizado".',
      'Respalda mensualmente en carpeta fiscal digital todos los XML, estados de cuenta, conciliaciones de flujo, consultas 69-B y declaraciones.',
    ],
    riesgoSAT: 'Restricción de sellos digitales, pérdida de facilidades 2027 o notificaciones desatendidas.',
    alerta2027: 'Si existen declaraciones omitidas de 2025 y anteriores, evalúa el Estímulo de Regularización Fiscal (Art. Vigésimo Primero Transitorio LIF 2027).',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 17-K, 27, 30 y 32-D'),
      cite('LIF2027', 'Art. Vigésimo Primero Transitorio'),
    ],
    fechaLimiteRelacionada: 'Revisión semanal y cierre mensual',
  },
];
