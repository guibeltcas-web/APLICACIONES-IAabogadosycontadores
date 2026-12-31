import { ChecklistItem } from '../types/fiscal';
import { cite } from './laws2027';

export const CHECKLIST_TITULO_II: ChecklistItem[] = [
  // 1. Cruces automáticos
  {
    id: 't2-1',
    regime: 'titulo-ii',
    numero: 1,
    seccion: '1. Cruces automáticos',
    punto:
      'CFDI emitidos vs ISR/IVA: ingresos timbrados menos notas de crédito y cancelados contra lo declarado; toda diferencia explicada (anticipo, PPD no cobrado, ingreso en otro mes)',
    periodicidad: 'Mensual',
    evidencia: 'Conciliación CFDI-declaración firmada',
    explicacion:
      'El SAT prellena los pagos provisionales de ISR y las declaraciones definitivas de IVA directamente con los CFDI vigentes en su repositorio. Cualquier discrepancia sin papel de trabajo explicativo detona cartas invitación o restricción temporal del Certificado de Sello Digital (CSD).',
    pasos: [
      'Descarga el total de XML emitidos (tipo I ingreso y tipo E egreso/notas de crédito) del mes y compáralo contra el Visor de Facturas del SAT.',
      'Separa ingresos con método PUE, PPD cobrados con REP y anticipos recibidos; verifica que las notas de crédito cuenten con justificación real (devolución, descuento o bonificación).',
      'Concilia el subtotal gravado contra los ingresos nominales de ISR (devengados) y el IVA trasladado efectivamente cobrado.',
      'Documenta en cédula firmada cualquier partida en conciliación (facturas canceladas fuera de mes, diferimiento de IVA en PPD no cobrado o ingresos acumulados en otro periodo).',
    ],
    riesgoSAT: 'Carta invitación por diferencias de ingresos o restricción temporal del CSD (Art. 17-H Bis frac. VII CFF).',
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Arts. 14, 16 y 17'),
      cite('LIVA', 'Arts. 1-B y 5-D'),
      cite('CFF', 'Arts. 17-H Bis y 29-A'),
    ],
    fechaLimiteRelacionada: 'Día 17 del mes siguiente',
  },
  {
    id: 't2-2',
    regime: 'titulo-ii',
    numero: 2,
    seccion: '1. Cruces automáticos',
    punto:
      'CFDI recibidos vs deducciones e IVA acreditable: no acreditar IVA de PPD no pagado ni deducir lo no pagado cuando aplique',
    periodicidad: 'Mensual',
    evidencia: 'Conciliación CFDI recibidos-contabilidad',
    explicacion:
      'El IVA únicamente es acreditable en el mes en que efectivamente se paga la contraprestación. Además, en ISR Título II, los pagos a personas físicas, sociedades civiles, RESICO y donativos solo se deducen cuando están efectivamente pagados.',
    pasos: [
      'Extrae todos los CFDI recibidos del mes y clasifícalos por método de pago (PUE vs PPD) y régimen fiscal del proveedor.',
      'Verifica que todo CFDI PPD acreditado en IVA cuente con transferencia bancaria realizada en el mes y su Complemento de Pago (REP) emitido.',
      'Confirma que gastos mayores a $2,000 MXN (y combustibles de cualquier monto) se hayan pagado mediante cheque nominativo, transferencia o tarjeta empresarial.',
      'Concilia el saldo de IVA acreditable de la póliza contable contra la declaración mensual antes de enviarla.',
    ],
    riesgoSAT: 'Rechazo de IVA acreditable, determinación de diferencias con actualización y recargos, y no deducibilidad en ISR.',
    alerta2027: 'En 2027 se reforzó la revisión sobre oportunidad y materialidad en la deducción de anticipos a proveedores de fin de año.',
    prioridad: 'Alta',
    fundamentos: [
      cite('LIVA', 'Arts. 1-B y 5 frac. III'),
      cite('LISR', 'Art. 27 fracs. III y VIII'),
      cite('CFF', 'Art. 29-A'),
    ],
    fechaLimiteRelacionada: 'Día 17 del mes siguiente',
  },
  {
    id: 't2-3',
    regime: 'titulo-ii',
    numero: 3,
    seccion: '1. Cruces automáticos',
    punto: 'PPD sin REP: cada CFDI PPD cobrado con su complemento de pago emitido en tiempo',
    periodicidad: 'Mensual',
    evidencia: 'Reporte PPD vs REP',
    explicacion:
      'Cuando emites o recibes una factura con método PPD (Pago en Parcialidades o Diferido), el pago solo queda fiscalmente acreditado para el SAT mediante el CFDI tipo P (Complemento de Recepción de Pagos / REP).',
    pasos: [
      'Genera un reporte mensual de todas las facturas PPD cobradas a clientes y verifica que cada abono tenga su REP timbrado a más tardar el día 5 natural del mes siguiente.',
      'Revisa las cuentas por pagar liquidadas a proveedores con factura PPD y exige el REP correspondiente antes del cierre del cálculo de IVA.',
      'Valida que el UUID relacionado, forma de pago, moneda, tipo de cambio e impuestos desglosados en el REP coincidan con el estado de cuenta.',
    ],
    riesgoSAT: 'Multas por no expedir o expedir extemporáneamente CFDI (Art. 83 y 84 CFF) e inconsistencias en el prellenado de IVA.',
    prioridad: 'Alta',
    fundamentos: [
      cite('RMF2027', 'Reglas 2.7.1.32 y 2.7.1.35'),
      cite('CFF', 'Arts. 29 y 83 frac. VII'),
    ],
    fechaLimiteRelacionada: 'Día 5 natural del mes siguiente',
  },
  {
    id: 't2-4',
    regime: 'titulo-ii',
    numero: 4,
    seccion: '1. Cruces automáticos',
    punto: 'DIOT vs IVA acreditable vs contabilidad: mismo proveedor, monto y mes de pago',
    periodicidad: 'Mensual',
    evidencia: 'DIOT presentada y conciliación',
    explicacion:
      'La Declaración Informativa de Operaciones con Terceros (DIOT) es la fuente directa con la que el SAT cruza tu IVA acreditable contra el IVA trasladado que declararon tus proveedores.',
    pasos: [
      'Alimenta la DIOT exclusivamente desde pólizas de egresos efectivamente pagados en el mes (no por fecha de factura).',
      'Verifica que el total de actos a tasa 16%, 0%, exentos y retenciones coincida al centavo con el pago definitivo de IVA y la balanza.',
      'Asegura que los RFC de proveedores estén vigentes y sin errores de captura; presenta y resguarda el acuse antes de concluir el mes siguiente.',
    ],
    riesgoSAT: 'Multas por omisión o errores en DIOT y bloqueo en trámites de devolución de saldos a favor de IVA.',
    prioridad: 'Alta',
    fundamentos: [
      cite('LIVA', 'Art. 32 frac. VIII'),
      cite('CFF', 'Arts. 81 frac. XXVI y 82 frac. XXVI'),
    ],
    fechaLimiteRelacionada: 'Último día del mes siguiente',
  },
  {
    id: 't2-5',
    regime: 'titulo-ii',
    numero: 5,
    seccion: '1. Cruces automáticos',
    punto:
      'Bancos vs ingresos: depósitos identificados uno por uno; préstamos con contrato de fecha cierta y traspasos entre cuentas propias identificados',
    periodicidad: 'Mensual',
    evidencia: 'Conciliación bancaria e identificación de depósitos',
    explicacion:
      'Conforme al artículo 59 del CFF, todo depósito bancario no registrado en contabilidad o sin soporte documental se presume ingreso acumulable y valor de actos gravados para IVA.',
    pasos: [
      'Concilia todas las cuentas bancarias empresariales (en MXN y moneda extranjera) depósito por depósito contra cobranza facturada.',
      'Identifica traspasos entre cuentas propias con póliza contable y estados de cuenta origen-destino del mismo monto y fecha.',
      'Para préstamos recibidos o aportaciones para futuros aumentos de capital, formaliza contrato o acta de asamblea protocolizada ante fedatario público (fecha cierta) y presenta informativa si superan $600,000 MXN en efectivo.',
    ],
    riesgoSAT: 'Determinación presuntiva de ingresos por depósitos no aclarados (Art. 59 frac. III CFF) y créditos fiscales por ISR e IVA.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Art. 59 frac. III'),
      cite('LISR', 'Art. 18 frac. XI y Art. 76 frac. XVI'),
    ],
    fechaLimiteRelacionada: 'Cierre mensual',
  },
  {
    id: 't2-6',
    regime: 'titulo-ii',
    numero: 6,
    seccion: '1. Cruces automáticos',
    punto: 'Cancelaciones de CFDI: motivo correcto y CFDI sustituto relacionado cuando aplique',
    periodicidad: 'Mensual',
    evidencia: 'Reporte de CFDI cancelados',
    explicacion:
      'Cancelar facturas sin soporte documental o fuera del plazo legal (mes de la declaración anual) genera multas del 5% al 10% del monto de cada comprobante y alertas automáticas de subdeclaración.',
    pasos: [
      'Usa la clave de motivo correcta: "01" (con relación a sustituto), "02" (sin relación), "03" (no se llevó a cabo la operación) o "04" (factura global).',
      'Conserva el soporte documental que justifique por qué se canceló el comprobante (correo del cliente, error en RFC/monto, cancelación de pedido).',
      'Verifica el estatus final ("Cancelado con/sin aceptación") y asegúrate de no dejar cancelaciones pendientes después del 31 de marzo del año siguiente.',
    ],
    riesgoSAT: 'Multa del 5% al 10% por cancelación extemporánea (Art. 81 frac. XLVI CFF) y diferencias en ingresos prellenados.',
    prioridad: 'Media',
    fundamentos: [
      cite('CFF', 'Arts. 29-A cuarto párrafo y 81 frac. XLVI'),
      cite('RMF2027', 'Regla 2.7.1.47'),
    ],
    fechaLimiteRelacionada: 'Mensual · Cierre anual 31 de marzo',
  },
  {
    id: 't2-7',
    regime: 'titulo-ii',
    numero: 7,
    seccion: '1. Cruces automáticos',
    punto: 'Contabilidad electrónica: balanza y catálogo enviados, saldos cuadrados con declaraciones',
    periodicidad: 'Mensual',
    evidencia: 'Acuses de envío de contabilidad electrónica',
    explicacion:
      'El SAT utiliza los archivos XML de la balanza de comprobación para ejecutar revisiones electrónicas (Art. 53-B CFF) comparando cuentas de ingresos, deducciones, impuestos por pagar y bancos contra lo declarado.',
    pasos: [
      'Genera la balanza de comprobación en formato XML con el código agrupador correcto del SAT (Anexo 24).',
      'Valida antes de enviar que las cuentas de ingresos, IVA trasladado/acreditable, retenciones y pérdidas cuadren con las declaraciones presentadas.',
      'Envía dentro de los primeros 3 días hábiles del segundo mes posterior (y balanza 13 a más tardar el 20 de abril) y guarda los acuses de recepción.',
    ],
    riesgoSAT: 'Multas por omisión de envío y detonación de revisión electrónica directa por saldos inconsistentes.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 28 fracs. III y IV, 53-B'),
      cite('RMF2027', 'Regla 2.8.1.6'),
    ],
    fechaLimiteRelacionada: '3 primeros días hábiles del 2° mes posterior',
  },

  // 2. Proveedores y materialidad
  {
    id: 't2-8',
    regime: 'titulo-ii',
    numero: 8,
    seccion: '2. Proveedores y materialidad',
    punto: 'Listas 69-B y 69: revisar RFC de proveedores antes de pagar y guardar consulta con fecha',
    periodicidad: 'Por pago / Mensual',
    evidencia: 'Consulta 69-B y 69 archivada con fecha',
    explicacion:
      'Realizar operaciones con un proveedor publicado como EFOS definitivo (Art. 69-B CFF) deja sin efectos fiscales los CFDI recibidos, obligando a acreditar materialidad en 30 días o corregir declaraciones.',
    pasos: [
      'Consulta el RFC de cada proveedor nuevo y antes de liberar pagos relevantes en el listado oficial 69-B (presuntos y definitivos) y Art. 69 (no localizados/incumplidos) del SAT.',
      'Ejecuta una validación masiva mensual de todos los RFC de tu padrón de proveedores activos de los últimos 5 años.',
      'Guarda evidencia fechada (PDF o reporte del validador) dentro de la carpeta mensual y detén pagos si detectas un proveedor en listado presunto o definitivo.',
    ],
    riesgoSAT: 'Pérdida total de deducción ISR y acreditamiento IVA, restricción del CSD (Art. 17-H Bis frac. V) y posible responsabilidad penal.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 69, 69-B y 17-H Bis frac. V'),
      cite('SAT', 'Consulta Lista 69-B', 'http://omawww.sat.gob.mx/cifras_sat/Paginas/datos/vinculo.html?page=ListCompleta69B.html'),
    ],
    fechaLimiteRelacionada: 'Previo a cada pago / Revisión mensual',
  },
  {
    id: 't2-9',
    regime: 'titulo-ii',
    numero: 9,
    seccion: '2. Proveedores y materialidad',
    punto:
      'Capacidad del proveedor: CSF, opinión de cumplimiento positiva, domicilio real, personal/activos; REPSE vigente si es servicio especializado',
    periodicidad: 'Alta y anual',
    evidencia: 'Expediente de proveedor',
    explicacion:
      'No basta con tener un CFDI timbrado: debes demostrar debida diligencia verificando que tu proveedor existe operativamente, cuenta con capacidad técnica/humana y, tratándose de servicios especializados, mantiene REPSE activo.',
    pasos: [
      'Al dar de alta a un proveedor solicita: Constancia de Situación Fiscal (CSF) reciente, Opinión de Cumplimiento 32-D positiva, acta constitutiva/poder e identificación y comprobante de domicilio.',
      'Verifica que la actividad económica registrada en la CSF coincida con los bienes o servicios que te factura.',
      'Si contratas servicios u obras especializadas (Art. 15-D CFF / 15 LFT), verifica vigencia en el padrón público REPSE de la STPS y recaba mensualmente copia de CFDI de nómina, pagos de IMSS/Infonavit y declaración de IVA del contratista.',
    ],
    riesgoSAT: 'No deducibilidad absoluta y no acreditamiento de IVA en servicios especializados sin REPSE (Art. 27 frac. V LISR y 5 frac. II LIVA).',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 15-D y 32-D'),
      cite('LISR', 'Art. 27 frac. V'),
      cite('LSS', 'Art. 15 LFT · Padrón REPSE', 'https://repse.stps.gob.mx/'),
    ],
    fechaLimiteRelacionada: 'Alta de proveedor y actualización anual',
  },
  {
    id: 't2-10',
    regime: 'titulo-ii',
    numero: 10,
    seccion: '2. Proveedores y materialidad',
    punto:
      'Expediente por operación relevante: solicitud interna, cotización, orden de compra, contrato, CFDI, pago bancarizado y evidencia de recepción (entregables, bitácoras, fotos, correos, almacén, carta porte)',
    periodicidad: 'Por operación',
    evidencia: 'Expediente de materialidad',
    explicacion:
      'En auditorías fiscales 2027, el SAT exige demostrar la "materialidad" (que el servicio realmente se prestó o el bien efectivamente se recibió). Sin entregables tangibles, la autoridad rechaza la deducción aunque exista factura y transferencia.',
    pasos: [
      'Define un umbral interno de operaciones relevantes (servicios intangibles, consultorías, mantenimiento, fletes, compras importantes y anticipos).',
      'Integra en una carpeta digital el ciclo completo: requisición interna, cotizaciones comparativas, orden de compra, contrato firmado, CFDI y comprobante bancario.',
      'Anexa evidencia operativa real: informes/entregables firmados, minutas, bitácoras, fotografías fechadas, correos de coordinación, entradas de almacén o CFDI con Complemento Carta Porte.',
    ],
    riesgoSAT: 'Rechazo de deducciones en facultades de comprobación por falta de materialidad (jurisprudencia SCJN y criterios SAT).',
    alerta2027: 'Reforzar expedientes de materialidad especialmente en anticipos a proveedores y servicios intangibles.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 5-A, 28 y 69-B'),
      cite('LISR', 'Art. 27 frac. I'),
    ],
    fechaLimiteRelacionada: 'Al cierre de cada operación relevante',
  },
  {
    id: 't2-11',
    regime: 'titulo-ii',
    numero: 11,
    seccion: '2. Proveedores y materialidad',
    punto: 'Razón de negocios (art. 5-A CFF): nota de por qué el gasto es estrictamente indispensable y beneficio económico esperado',
    periodicidad: 'Por operación relevante',
    evidencia: 'Nota de razón de negocios',
    explicacion:
      'El artículo 5-A del CFF faculta al SAT a recaracterizar actos jurídicos que carezcan de razón de negocios cuando el beneficio fiscal sea mayor al beneficio económico razonablemente esperado.',
    pasos: [
      'Para operaciones extraordinarias, reestructuras, regalías, consultorías o financiamientos, redacta una nota ejecutiva de razón de negocios previa o simultánea al acto.',
      'Explica concretamente cómo el gasto contribuye a generar ingresos, reducir costos, mitigar riesgos operativos o cumplir normativa.',
      'Cuantifica el beneficio económico esperado y vincúlalo con el plan de negocio o actas del consejo/dirección.',
    ],
    riesgoSAT: 'Recaracterización fiscal del acto jurídico por el Comité del Art. 5-A CFF y desconocimiento de efectos fiscales.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Art. 5-A'),
      cite('LISR', 'Art. 27 frac. I'),
    ],
    fechaLimiteRelacionada: 'Antes o al ejecutar operaciones relevantes',
  },
  {
    id: 't2-12',
    regime: 'titulo-ii',
    numero: 12,
    seccion: '2. Proveedores y materialidad',
    punto:
      'Precios y partes relacionadas: precios de mercado documentados en honorarios, regalías, intereses y servicios de administración',
    periodicidad: 'Anual / Por operación',
    evidencia: 'Estudio o soporte de precios de transferencia',
    explicacion:
      'Todas las operaciones celebradas con partes relacionadas nacionales o extranjeras (incluidos socios, filiales o empresas con administración común) deben pactarse a valores de mercado (principio Arm’s Length).',
    pasos: [
      'Mapea todas las operaciones intercompañía o con socios: préstamos, arrendamientos, honorarios, regalías, servicios administrativos o compraventa.',
      'Obtén y conserva la documentación comprobatoria / estudio de precios de transferencia antes de la fecha límite de la declaración anual o dictamen (Anexo 9 DIM al 15 de mayo).',
      'Verifica además que exista materialidad y beneficio real (test de beneficio en servicios intragrupo).',
    ],
    riesgoSAT: 'Ajustes de precios de transferencia, dividendos fictos (Art. 140 LISR) y multas por no presentar Anexo 9.',
    prioridad: 'Media',
    fundamentos: [
      cite('LISR', 'Arts. 76 fracs. IX, X y XII, 179 y 180'),
    ],
    fechaLimiteRelacionada: '31 de marzo / 15 de mayo (Anexo 9)',
  },

  // 3. Nómina y retenciones
  {
    id: 't2-13',
    regime: 'titulo-ii',
    numero: 13,
    seccion: '3. Nómina y retenciones',
    punto: 'CFDI de nómina vs ISR retenido vs declaración vs pago: cadena completa cuadrada',
    periodicidad: 'Mensual',
    evidencia: 'Conciliación nómina-ISR',
    explicacion:
      'El SAT prellena la deducción de nómina y las retenciones de ISR por salarios directamente desde los CFDI de nómina timbrados con fecha de pago en el mes. Errores en claves de percepciones/deducciones o timbrado extemporáneo bloquean la deducción.',
    pasos: [
      'Descarga mensualmente el Visor de Comprobantes de Nómina para el Patrón del portal del SAT.',
      'Concilia las 4 puntas: nómina calculada en sistema = CFDI timbrados vigentes = ISR retenido declarado = pago bancario realizado.',
      'Corrige de inmediato cualquier CFDI duplicado o con fecha de pago incorrecta antes del entero mensual del día 17.',
    ],
    riesgoSAT: 'Restricción de CSD por retenciones declaradas y no enteradas (Art. 17-H Bis frac. VII) o rechazo de deducción de sueldos en la anual.',
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Arts. 27 frac. V, 96 y 99 frac. III'),
      cite('CFF', 'Art. 17-H Bis'),
    ],
    fechaLimiteRelacionada: 'Día 17 del mes siguiente',
  },
  {
    id: 't2-14',
    regime: 'titulo-ii',
    numero: 14,
    seccion: '3. Nómina y retenciones',
    punto: 'Nómina vs IMSS/SUA e Infonavit: sueldos, días y SBC congruentes',
    periodicidad: 'Mensual',
    evidencia: 'Conciliación nómina-SUA',
    explicacion:
      'El SAT, el IMSS y el Infonavit mantienen convenios de intercambio electrónico de información. Diferencias entre percepciones timbradas en CFDI de nómina y el Salario Base de Cotización (SBC) en el SUA detonan auditorías de seguridad social.',
    pasos: [
      'Coteja la plantilla activa, días trabajados, faltas, incapacidades y percepciones fijas/variables de tus CFDI de nómina contra la emisión mensual EMA y bimestral EBA del IMSS.',
      'Verifica la correcta integración de prestaciones al SBC (Art. 27 LSS), considerando los valores vigentes de salario mínimo y UMA 2027.',
      'Asegura que los avisos afiliatorios (altas, bajas y modificaciones salariales) se hayan enviado en plazo de 5 días hábiles.',
    ],
    riesgoSAT: 'Cédulas de liquidación de diferencias, capitales constitutivos IMSS y multas de 40% a 100% sobre cuotas omitidas.',
    prioridad: 'Alta',
    fundamentos: [
      cite('LSS', 'Arts. 15, 27, 30 y 39'),
      cite('LISR', 'Art. 27 frac. V'),
    ],
    fechaLimiteRelacionada: 'Día 17 del mes siguiente',
  },
  {
    id: 't2-15',
    regime: 'titulo-ii',
    numero: 15,
    seccion: '3. Nómina y retenciones',
    punto: 'Retenciones a terceros: honorarios, arrendamiento, fletes e intereses retenidos, enterados y con CFDI correcto',
    periodicidad: 'Mensual',
    evidencia: 'Papeles de trabajo de retenciones',
    explicacion:
      'Cuando pagas a personas físicas por honorarios, arrendamiento o RESICO (1.25% ISR), o contratas fletes terrestres (4% IVA), estás obligado a retener y enterar el impuesto; si omites la retención, el gasto se vuelve no deducible y eres responsable solidario.',
    pasos: [
      'Identifica todos los CFDI recibidos de personas físicas (honorarios 10% ISR / 2/3 IVA, arrendamiento 10% ISR / 2/3 IVA, RESICO PF 1.25% ISR) y autotransporte de bienes (4% IVA).',
      'Verifica que el proveedor desglosó correctamente la retención en el XML antes de autorizar el pago.',
      'Amarra el total retenido en contabilidad contra las líneas de captura pagadas en la declaración del día 17 (el entero debe hacerse en el mes de pago efectivo).',
    ],
    riesgoSAT: 'Responsabilidad solidaria por el impuesto no retenido (Art. 26 frac. I CFF) y no deducibilidad del gasto completo.',
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Arts. 27 frac. V, 106, 113-J y 116'),
      cite('LIVA', 'Art. 1-A'),
      cite('CFF', 'Art. 26 frac. I'),
    ],
    fechaLimiteRelacionada: 'Día 17 del mes siguiente',
  },
  {
    id: 't2-16',
    regime: 'titulo-ii',
    numero: 16,
    seccion: '3. Nómina y retenciones',
    punto:
      'Asimilados y honorarios recurrentes: revisar subordinación, horario y exclusividad (riesgo fiscal, laboral y de seguridad social)',
    periodicidad: 'Trimestral',
    evidencia: 'Análisis de relación laboral',
    explicacion:
      'El uso indebido de asimilados a salarios o pagos recurrentes por honorarios para encubrir una relación laboral subordinada es uno de los focos prioritarios de vigilancia conjunta SAT–IMSS–STPS.',
    pasos: [
      'Revisa cada trimestre la lista de prestadores bajo asimilados a salarios (Art. 94 LISR) y honorarios recurrentes con facturación mensual fija.',
      'Evalúa los 3 elementos críticos de relación laboral: subordinación jurídica, horario fijo y exclusividad/herramientas de la empresa.',
      'Para verdaderos servicios independientes, conserva contrato civil/mercantil y entregables; si existe subordinación real, regulariza su incorporación a nómina e IMSS.',
    ],
    riesgoSAT: 'Recaracterización laboral por IMSS/STPS con cobro retroactivo de cuotas hasta 5 años y multas por simulación.',
    prioridad: 'Media',
    fundamentos: [
      cite('LISR', 'Art. 94 fracs. IV, V y VI'),
      cite('LSS', 'Art. 12 frac. I y Art. 20 LFT'),
    ],
    fechaLimiteRelacionada: 'Revisión trimestral (mar, jun, sep, dic)',
  },

  // 4. Perfil de riesgo anual
  {
    id: 't2-17',
    regime: 'titulo-ii',
    numero: 17,
    seccion: '4. Perfil de riesgo anual',
    punto: 'Tasa efectiva vs sector: calcularla, compararla con parámetros del SAT y documentar explicación si está muy abajo',
    periodicidad: 'Anual',
    evidencia: 'Cálculo de tasa efectiva y nota explicativa',
    explicacion:
      'El SAT publica periódicamente los parámetros de Tasa Efectiva de ISR por actividad económica (ISR causado ÷ ingresos acumulables). Operar por debajo del parámetro coloca a la empresa en la lista de riesgo alto para revisiones profundas.',
    pasos: [
      'Calcula tu tasa efectiva de ISR proyectada en precierre y al cierre anual: ISR causado dividido entre ingresos acumulables totales.',
      'Compárala con las tablas oficiales de Tasas Efectivas de Grandes Contribuyentes / Sectores Económicos publicadas por el SAT.',
      'Si tu tasa resulta inferior por razones legítimas (inversiones nuevas, margen estrecho, amortización de pérdidas), prepara una nota técnica con soporte financiero para responder cualquier carta invitación.',
    ],
    riesgoSAT: 'Cartas invitación para corrección voluntaria y programación prioritaria de auditoría profunda.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Art. 33 frac. I inciso i)'),
      cite('LISR', 'Art. 9'),
    ],
    fechaLimiteRelacionada: 'Precierre anual y 31 de marzo',
  },
  {
    id: 't2-18',
    regime: 'titulo-ii',
    numero: 18,
    seccion: '4. Perfil de riesgo anual',
    punto: 'Pérdidas fiscales recurrentes: documentar financiamiento (aportaciones, préstamos reales con intereses y pagos)',
    periodicidad: 'Anual',
    evidencia: 'Soporte de financiamiento y pérdidas',
    explicacion:
      'Reportar pérdidas fiscales consecutivas mientras la empresa sigue operando despierta sospecha de ingresos omitidos o deducciones simuladas. Además, en 2027 existen nuevos candados para empresas con ingresos superiores a $50M.',
    pasos: [
      'Documenta el origen exacto de los recursos que han financiado la operación (aumentos de capital protocolizados, líneas de crédito bancarias o préstamos con contrato de fecha cierta e intereses de mercado).',
      'Verifica la correcta actualización por inflación (INPC) de las pérdidas fiscales pendientes de amortizar y respeta el plazo máximo de 10 ejercicios.',
      'Si la empresa supera $50 millones de ingresos acumulables en 2027, aplica el nuevo tope del 50% de utilidad fiscal en la amortización (Art. 78-A LISR).',
    ],
    riesgoSAT: 'Revisión de origen de pérdidas (facultad de revisión aun de ejercicios anteriores al amortizarlas) y rechazo de la amortización.',
    alerta2027: 'Art. 78-A LISR 2027 limita la amortización de pérdidas fiscales al 50% de la utilidad fiscal para PM con ingresos > $50M.',
    esNovedad2027: true,
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Arts. 57, 58 y 78-A (2027)'),
      cite('CFF', 'Art. 30 tercer párrafo'),
    ],
    fechaLimiteRelacionada: '31 de marzo (Declaración Anual)',
  },
  {
    id: 't2-19',
    regime: 'titulo-ii',
    numero: 19,
    seccion: '4. Perfil de riesgo anual',
    punto: 'Compras/importaciones vs ventas e inventario: congruencia entre lo comprado, importado, almacenado y vendido',
    periodicidad: 'Trimestral / Anual',
    evidencia: 'Conciliación compras-inventario-ventas',
    explicacion:
      'El SAT cruza automáticamente pedimentos de importación (Anexo 24 / VUCEM), CFDI de compras nacionales, inventarios físicos y costo de lo vendido declarado. Faltantes de inventario se presumen enajenaciones omitidas.',
    pasos: [
      'Concilia cada trimestre: Inventario inicial + Compras nacionales (CFDI) + Importaciones (pedimentos) − Inventario final = Costo de ventas.',
      'Realiza inventario físico anual documentado y controla mermas, obsoletos o destrucción de mercancías presentando aviso previo al SAT (Art. 107 RLISR).',
      'Verifica congruencia de márgenes brutos contra años anteriores y explica variaciones por tipo de cambio o costo de insumos.',
    ],
    riesgoSAT: 'Presunción de ventas omitidas por faltantes de inventario (Art. 59 CFF y Art. 8 LIVA) y rechazo del costo de lo vendido.',
    prioridad: 'Media',
    fundamentos: [
      cite('LISR', 'Arts. 39 al 43 y 76 frac. IV'),
      cite('CFF', 'Arts. 59 y 60'),
    ],
    fechaLimiteRelacionada: 'Trimestral y cierre al 31 de diciembre',
  },
  {
    id: 't2-20',
    regime: 'titulo-ii',
    numero: 20,
    seccion: '4. Perfil de riesgo anual',
    punto: 'Devoluciones de IVA: expediente reforzado antes de presentarla',
    periodicidad: 'Por devolución',
    evidencia: 'Expediente de devolución',
    explicacion:
      'Solicitar saldos a favor de IVA activa de forma casi inmediata requerimientos detallados de información (Art. 22 CFF). Presentar la solicitud sin expediente completo deriva en desistimientos o negativas con riesgo de auditoría.',
    pasos: [
      'Prepara antes de enviar el FED: integración al 100% de proveedores con CFDI, estados de cuenta con flujo del pago, contratos y pruebas de materialidad de los principales proveedores.',
      'Valida que ningún proveedor incluido en el saldo a favor figure en listas 69-B ni tenga inconsistencias entre DIOT y pago definitivo.',
      'Verifica domicilio localizado, Opinión 32-D positiva, Buzón Tributario activo y contabilidad electrónica enviada de todo el periodo.',
    ],
    riesgoSAT: 'Requerimientos extensos en plazos cortos (20 y 10 días), negativa de devolución o inicio de facultades de comprobación (Art. 22-D CFF).',
    prioridad: 'Media',
    fundamentos: [
      cite('CFF', 'Arts. 22 y 22-D'),
      cite('LIVA', 'Arts. 5 y 6'),
    ],
    fechaLimiteRelacionada: 'Previo a cada solicitud FED',
  },
  {
    id: 't2-21',
    regime: 'titulo-ii',
    numero: 21,
    seccion: '4. Perfil de riesgo anual',
    punto: 'Estímulos y regímenes especiales: cumplimiento de requisitos formales y materiales',
    periodicidad: 'Anual',
    evidencia: 'Checklist de requisitos del estímulo',
    explicacion:
      'Aplicar estímulos fiscales (región fronteriza, repatriación de capitales LIF 2027, regularización fiscal Art. Vigésimo Primero Transitorio LIF 2027, diésel/peaje o inversiones) sin avisos en tiempo o sin requisitos materiales ocasiona la pérdida retroactiva del beneficio.',
    pasos: [
      'Identifica todos los estímulos aplicados en el ejercicio 2027 y valida si requieren aviso previo ante el SAT (por ejemplo, en enero o dentro de los plazos transitorios de la LIF 2027).',
      'Verifica que no existan causales de exclusión (créditos firmes, opinión negativa, publicación en Art. 69/69-B).',
      'Si aplicas repatriación de capitales 2027 (tasa 7.5%) o el programa de regularización fiscal LIF 2027, conserva soporte bancario de retorno/inversión y acuses de cumplimiento.',
    ],
    riesgoSAT: 'Revocación del estímulo aplicado más cobro de diferencias, actualización, recargos y multas.',
    alerta2027: 'LIF 2027 incorpora estímulo temporal de regularización fiscal (Art. Vigésimo Primero Transitorio) y esquema de repatriación de capitales al 7.5%.',
    esNovedad2027: true,
    prioridad: 'Media',
    fundamentos: [
      cite('LIF2027', 'Art. 16 y Transitorios 2027 (Regularización y Repatriación)'),
      cite('CFF', 'Art. 25'),
    ],
    fechaLimiteRelacionada: 'Enero 2027 y cierre de ejercicio',
  },
  {
    id: 't2-22',
    regime: 'titulo-ii',
    numero: 22,
    seccion: '4. Perfil de riesgo anual',
    punto: 'CUFIN, CUCA y dividendos: saldos actualizados y actas que respalden cada distribución',
    periodicidad: 'Anual',
    evidencia: 'Papeles de CUFIN/CUCA y actas',
    explicacion:
      'Distribuir dividendos sin saldo suficiente de CUFIN genera un ISR corporativo adicional piramidado (~42.86%). Asimismo, reembolsos de capital sin CUCA actualizada y actas protocolizadas pueden recaracterizarse como utilidades distribuidas.',
    pasos: [
      'Actualiza anualmente la CUFIN (separando saldo hasta 2013 y saldo 2014 en adelante) y la CUCA con factores de INPC exactos y soporte histórico desde la constitución.',
      'Respalda todo decreto de dividendos o reducción de capital con acta de asamblea ordinaria/extraordinaria, estados financieros aprobados y transferencia bancaria.',
      'Emite el CFDI de retenciones e información de pagos por dividendos y entera la retención adicional del 10% sobre dividendos a personas físicas (utilidades 2014+).',
    ],
    riesgoSAT: 'Determinación de ISR corporativo piramidado por dividendos no provenientes de CUFIN y multas por no emitir CFDI de retenciones.',
    prioridad: 'Media',
    fundamentos: [
      cite('LISR', 'Arts. 10, 77, 78 y 140'),
    ],
    fechaLimiteRelacionada: '31 de marzo (cierre anual) y al decretar dividendos',
  },
  {
    id: 't2-27',
    regime: 'titulo-ii',
    numero: 27,
    seccion: '4. Perfil de riesgo anual',
    punto:
      'Control 2027 de deducciones autorizadas y pérdidas fiscales (Art. 78-A LISR): validar umbral de $50 millones de ingresos acumulables',
    periodicidad: 'Trimestral / Anual',
    evidencia: 'Proyección fiscal Art. 78-A LISR 2027',
    explicacion:
      'Novedad vigente a partir del 1 de enero de 2027: las Personas Morales del Título II con ingresos acumulables superiores a $50 millones de pesos quedan sujetas a topes cuantitativos en sus deducciones autorizadas y a un límite del 50% en la amortización de pérdidas fiscales.',
    pasos: [
      'Monitorea trimestralmente los ingresos acumulables proyectados de 2027 para determinar si rebasarán el umbral de $50,000,000 MXN.',
      'Si rebasas $50M: verifica la proporción de deducciones frente a ingresos (si son <= 96.67% de ingresos, tope deducible del 99% de dichas deducciones; si lo superan, tope máximo del 96.67% de ingresos).',
      'Modela el impacto en flujo de efectivo considerando que las pérdidas fiscales de ejercicios anteriores únicamente podrán amortizarse hasta por el 50% de la utilidad fiscal determinada.',
      'Si tus ingresos son <= $50M y socios son personas físicas, evalúa antes del 31 de enero la conveniencia de optar por RESICO PM.',
    ],
    riesgoSAT: 'Subdeterminación de ISR anual 2027, diferencias en coeficiente de utilidad futuro y recargos por cálculo incorrecto.',
    alerta2027: 'Disposición nueva de la Reforma Fiscal 2027 (DOF 13 nov 2026) aplicable a partir del ejercicio 2027.',
    esNovedad2027: true,
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Art. 78-A (Reforma 2027) y Art. 57'),
    ],
    fechaLimiteRelacionada: 'Monitoreo trimestral · Cierre anual 2027',
  },

  // 5. Expediente de defensa
  {
    id: 't2-23',
    regime: 'titulo-ii',
    numero: 23,
    seccion: '5. Expediente de defensa',
    punto: 'Buzón tributario activo y revisado cada semana',
    periodicidad: 'Semanal',
    evidencia: 'Bitácora de revisión de buzón',
    explicacion:
      'El Buzón Tributario es el canal legal oficial del SAT para notificar actos administrativos, cartas invitación, restricciones de CSD y auditorías electrónicas. Si no abres un aviso en 3 días hábiles, se tiene por legalmente notificado al cuarto día.',
    pasos: [
      'Mantén registrados y validados al menos dos medios de contacto activos (correo electrónico institucional y teléfono celular del representante/contralor).',
      'Ingresa directamente al Buzón Tributario cada lunes (sin depender únicamente de alertas de correo) y registra fecha y resultado en una bitácora.',
      'Atiende cualquier carta invitación o requerimiento en los primeros días del plazo otorgado.',
    ],
    riesgoSAT: 'Notificaciones surtiendo efectos sin conocimiento, pérdida de plazos de defensa y multa por no habilitar medios de contacto (Art. 86-C y 86-D CFF).',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 17-K, 86-C, 86-D y 134'),
    ],
    fechaLimiteRelacionada: 'Revisión semanal obligatoria',
  },
  {
    id: 't2-24',
    regime: 'titulo-ii',
    numero: 24,
    seccion: '5. Expediente de defensa',
    punto: 'Domicilio fiscal localizable y actividad económica actualizada en el RFC',
    periodicidad: 'Anual / Por cambio',
    evidencia: 'Constancia de situación fiscal',
    explicacion:
      'Aparecer como "No localizado" en el RFC es causal inmediata de restricción del Certificado de Sello Digital, rechazo de devoluciones y publicación en el listado del artículo 69 del CFF.',
    pasos: [
      'Descarga tu Constancia de Situación Fiscal (CSF) y verifica que la dirección exacta, referencias, régimen y actividades económicas correspondan a la operación actual.',
      'Asegura que el domicilio fiscal cuente con señalización visible y personal instruido para recibir verificaciones de domicilio del SAT.',
      'Presenta aviso de cambio de domicilio dentro de los 10 días siguientes al traslado y mantén actualizado el aviso de socios y accionistas (Art. 27 B frac. VI CFF).',
    ],
    riesgoSAT: 'Restricción temporal del CSD (Art. 17-H Bis frac. IV CFF) y negativa de opinión de cumplimiento.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 10, 17-H Bis frac. IV y 27'),
    ],
    fechaLimiteRelacionada: 'Anual o dentro de 10 días tras cualquier cambio',
  },
  {
    id: 't2-25',
    regime: 'titulo-ii',
    numero: 25,
    seccion: '5. Expediente de defensa',
    punto: 'Opinión de cumplimiento en positivo y sin créditos firmes sin garantizar',
    periodicidad: 'Mensual',
    evidencia: 'Opinión de cumplimiento',
    explicacion:
      'La Opinión de Cumplimiento 32-D es el termómetro instantáneo de tu estatus fiscal ante el SAT. Mantenerla en sentido positivo evita bloqueos con clientes corporativos, licitaciones y trámites fiscales.',
    pasos: [
      'Descarga la Opinión 32-D del SAT después de presentar y pagar las declaraciones mensuales del día 17 y la DIOT.',
      'Si aparece en sentido negativo, identifica de inmediato la obligación omitida o crédito fiscal firme y presenta aclaración o pago.',
      'Archiva el PDF mensual en tu expediente fiscal como constancia histórica de cumplimiento continuo.',
    ],
    riesgoSAT: 'Imposibilidad de contratar con sector público o clientes corporativos y pérdida de estímulos fiscales.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Art. 32-D'),
      cite('RMF2027', 'Regla 2.1.36'),
    ],
    fechaLimiteRelacionada: 'Fin de cada mes',
  },
  {
    id: 't2-26',
    regime: 'titulo-ii',
    numero: 26,
    seccion: '5. Expediente de defensa',
    punto:
      'Carpeta por ejercicio: declaraciones, pagos, balanzas, conciliaciones CFDI-declaración-bancos, consultas 69-B y expedientes de materialidad',
    periodicidad: 'Anual',
    evidencia: 'Carpeta fiscal por ejercicio',
    explicacion:
      'En una revisión de gabinete o visita domiciliaria, la capacidad de respuesta ordenada en los primeros 15 días define el resultado de la auditoría. La contabilidad y soporte documental deben conservarse mínimo 5 años (y de forma indefinida para actas, CUFIN, CUCA y pérdidas).',
    pasos: [
      'Estructura un repositorio digital cifrado con respaldo en la nube organizado por ejercicio (2027) y mes (01–12).',
      'Incluye en cada mes: acuses y líneas de captura pagadas, XML emitidos/recibidos/nómina, DIOT, balanzas electrónicas, estados de cuenta, conciliaciones firmadas, consultas 69-B y Opinión 32-D.',
      'Conserva una subcarpeta permanente de actas de asamblea, contratos relevantes, expedientes de materialidad, estudios de precios de transferencia y cédulas históricas de CUFIN/CUCA/pérdidas.',
    ],
    riesgoSAT: 'Imposibilidad de desvirtuar observaciones en plazo legal (Art. 48 y 53 CFF) y determinación presuntiva de créditos fiscales.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 28, 30 y 48'),
    ],
    fechaLimiteRelacionada: 'Integración mensual y cierre anual',
  },
];
