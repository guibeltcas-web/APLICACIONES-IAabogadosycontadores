import { ChecklistItem } from '../types/fiscal';
import { cite } from './laws2027';

export const CHECKLIST_TITULO_III: ChecklistItem[] = [
  // 1. Programa de Revisión LIF 2027 y Objeto Social
  {
    id: 't3-1',
    regime: 'titulo-iii',
    numero: 1,
    seccion: '1. Programa de Revisión LIF 2027 y Objeto Social',
    punto:
      'Diagnóstico preventivo frente al Programa de Verificación SAT (Art. Trigésimo Transitorio LIF 2027): congruencia entre estatutos, objeto social y operación real',
    periodicidad: 'Semestral / Anual',
    evidencia: 'Dictamen interno de congruencia estatutaria y operativa 2027',
    explicacion:
      'El Artículo Trigésimo Transitorio de la Ley de Ingresos de la Federación para 2027 instruye y faculta al SAT a ejecutar un programa específico de verificación y comprobación dirigido a Personas Morales del Título III (incluidas Donatarias Autorizadas). Su eje central es comprobar que las actividades reales coincidan estrictamente con los fines no lucrativos autorizados.',
    pasos: [
      'Coteja el objeto social vigente en tu acta constitutiva y modificaciones estatutarias contra los supuestos permitidos en el Art. 79 (y Art. 82 si eres Donataria Autorizada) de la LISR.',
      'Revisa todas las actividades, programas, convenios y fuentes de ingreso actuales para confirmar que ninguna constituye especulación comercial ajena al objeto.',
      'Para Donatarias Autorizadas, verifica que los estatutos conserven vigentes las cláusulas irrevocables de destino de patrimonio y liquidación (Art. 82 fracs. IV y V LISR).',
      'Documenta evidencia fotográfica, informes de impacto, listas de beneficiarios y actas de patronato/asamblea que acrediten el cumplimiento efectivo del objeto social.',
    ],
    riesgoSAT: 'Revocación de la autorización de Donataria, reclasificación al Título II (pago de ISR al 30% sobre utilidades) y facultades de comprobación focalizadas.',
    alerta2027: 'Programa prioritario 2027: Artículo Trigésimo Transitorio de la LIF 2027 (publicada en el DOF el 13 nov 2026).',
    esNovedad2027: true,
    prioridad: 'Alta',
    fundamentos: [
      cite('LIF2027', 'Art. Trigésimo Transitorio LIF 2027'),
      cite('LISR', 'Arts. 79 y 82'),
    ],
    fechaLimiteRelacionada: 'Vigente todo el ejercicio 2027',
  },
  {
    id: 't3-2',
    regime: 'titulo-iii',
    numero: 2,
    seccion: '1. Programa de Revisión LIF 2027 y Objeto Social',
    punto:
      'Control del límite de ingresos por actividades distintas a los fines autorizados (10% exento; riesgo de revocación si rebasa 50%)',
    periodicidad: 'Trimestral / Anual',
    evidencia: 'Cédula de clasificación y proporción de ingresos',
    explicacion:
      'Las Donatarias Autorizadas y entidades del Título III deben vigilar estrictamente los ingresos no relacionados con su objeto social: si exceden el 10% del total de ingresos se paga ISR sobre el excedente; si superan el 50%, pierden automáticamente la autorización de donataria.',
    pasos: [
      'Clasifica mensualmente en contabilidad los ingresos en dos grandes rubros: (a) ingresos propios/relacionados al objeto social y donativos, y (b) ingresos por actividades distintas (eventos comerciales, venta de bienes no relacionados, arrendamientos, etc.).',
      'Calcula trimestralmente el porcentaje de ingresos distintos sobre el total de ingresos acumulados para evitar rebasar el 10% sin provisión fiscal o acercarte al límite crítico del 50%.',
      'Recuerda que para personas morales no lucrativas que vendan bienes distintos de su activo fijo o presten servicios a personas distintas de sus miembros, el excedente sobre el 5% de ingresos totales causa ISR (Art. 80 sexto párrafo LISR).',
    ],
    riesgoSAT: 'Determinación de ISR omitido sobre excedentes y pérdida de autorización como Donataria Autorizada (Art. 80 último párrafo LISR).',
    alerta2027: 'El SAT cruza esta clasificación directamente con los reportes del Art. 28 Apartados B y C de la LIF 2027.',
    esNovedad2027: true,
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Art. 80 sexto y último párrafos'),
      cite('LIF2027', 'Art. 28 Apartados B y C'),
    ],
    fechaLimiteRelacionada: 'Monitoreo trimestral · Cierre anual',
  },
  {
    id: 't3-3',
    regime: 'titulo-iii',
    numero: 3,
    seccion: '1. Programa de Revisión LIF 2027 y Objeto Social',
    punto:
      'Congruencia con el Reporte de Donatarias Autorizadas (Art. 28 LIF 2027): desglose verificable por origen de ingresos',
    periodicidad: 'Anual / Trimestral',
    evidencia: 'Integración analítica por tipo de ingreso (Art. 28 LIF)',
    explicacion:
      'El Artículo 28, Apartados B y C de la LIF 2027 obliga a la SHCP y al SAT a generar y publicar reportes clasificados por origen de ingresos de las donatarias (donativos nacionales/extranjeros, cuotas de recuperación, arrendamientos, dividendos, apoyos gubernamentales), cruzando la información contra declaraciones y transparencia.',
    pasos: [
      'Adecúa tu catálogo de cuentas contables para separar con exactitud cada origen de ingreso: donativos nacionales en efectivo/especie, donativos extranjeros, subsidios gubernamentales, cuotas de recuperación, rendimientos financieros y otros ingresos.',
      'Valida que las cifras reportadas en la Declaración Anual (15 de febrero), la Balanza Electrónica y la Declaración de Transparencia (mayo) coincidan exactamente.',
    ],
    riesgoSAT: 'Discrepancias visibles en cruces automáticos que detonan verificación inmediata bajo el Art. Trigésimo Transitorio LIF 2027.',
    alerta2027: 'Refrendado y detallado en el Artículo 28, Apartados B y C de la LIF 2027.',
    esNovedad2027: true,
    prioridad: 'Alta',
    fundamentos: [
      cite('LIF2027', 'Art. 28 Apartados B y C'),
      cite('LISR', 'Art. 82 frac. VI y Art. 86'),
    ],
    fechaLimiteRelacionada: '15 de febrero (Anual) y 31 de mayo (Transparencia)',
  },

  // 2. Remanente Distribuible y Gastos Controlados
  {
    id: 't3-4',
    regime: 'titulo-iii',
    numero: 4,
    seccion: '2. Remanente distribuible y gastos controlados',
    punto:
      'Blindaje contra Remanente Distribuible Ficto (Art. 79 LISR): cero gastos sin CFDI, pagos en efectivo no deducibles ni préstamos irregulares a socios',
    periodicidad: 'Mensual',
    evidencia: 'Cédula mensual de erogaciones no deducibles y control de remanente',
    explicacion:
      'Aunque las entidades del Título III son "no contribuyentes" de ISR, cualquier erogación no deducible (sin CFDI, pagada en efectivo > $2,000, sin retenciones o sin estricta indispensabilidad), omisión de ingresos o préstamo a socios/integrantes se considera Remanente Distribuible Ficto gravado a la tasa máxima del 35% de ISR.',
    pasos: [
      'Aplica a TODOS tus egresos los mismos requisitos de deducibilidad del Título IV/II: CFDI 4.0 vigente, transferencia/cheque nominativo/tarjeta > $2,000 MXN y vinculación directa con el objeto social.',
      'Prohíbe préstamos a socios, asociados, patronos o integrantes sin cumplimiento estricto de los supuestos de excepción legal.',
      'Revisa mensualmente las cuentas de gastos no deducibles para corregir cualquier comprobante faltante antes del cierre del ejercicio.',
    ],
    riesgoSAT: 'Cobro de ISR al 35% sobre el total de gastos sin comprobantes o no deducibles (Art. 79 penúltimo párrafo LISR).',
    alerta2027: 'Uno de los focos primarios del Programa de Revisión LIF 2027 para detectar remanentes encubiertos.',
    esNovedad2027: true,
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Art. 79 penúltimo y último párrafos'),
    ],
    fechaLimiteRelacionada: 'Control mensual · Declaración 15 de febrero',
  },
  {
    id: 't3-5',
    regime: 'titulo-iii',
    numero: 5,
    seccion: '2. Remanente distribuible y gastos controlados',
    punto:
      'Control del límite de gastos de administración en Donatarias Autorizadas (máximo 5% de donativos y sus rendimientos)',
    periodicidad: 'Trimestral / Anual',
    evidencia: 'Cédula de prorrateo de gastos operativos vs administrativos (5%)',
    explicacion:
      'Conforme al Art. 138 del RLISR, las Donatarias Autorizadas no pueden destinar más del 5% de los donativos y sus rendimientos a cubrir gastos de administración. El alza en salarios mínimos y costos laborales en 2027 presiona fuertemente este tope.',
    pasos: [
      'Clasifica claramente en tu contabilidad los gastos directamente vinculados a la operación del objeto social (becas, médicos, docentes, insumos asistenciales) frente a los gastos puramente administrativos (remuneración de dirección general, renta administrativa, servicios corporativos).',
      'Calcula cada trimestre el porcentaje de gastos administrativos sobre donativos recibidos más rendimientos para mantenerlo por debajo del 5%.',
      'Documenta en manual contable interno el criterio objetivo de prorrateo cuando existan áreas mixtas.',
    ],
    riesgoSAT: 'Observación directa en el Programa de Verificación 2027 y causal de revocación de autorización de donataria.',
    alerta2027: 'Riesgo elevado en 2027 ante el incremento en costos laborales, salarios mínimos y cargas sociales.',
    esNovedad2027: true,
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Art. 82 frac. I y Art. 138 RLISR'),
      cite('LIF2027', 'Art. Trigésimo Transitorio'),
    ],
    fechaLimiteRelacionada: 'Monitoreo trimestral · Cierre anual',
  },
  {
    id: 't3-6',
    regime: 'titulo-iii',
    numero: 6,
    seccion: '2. Remanente distribuible y gastos controlados',
    punto:
      'Trazabilidad bancaria de ingresos y egresos: donativos en efectivo/especie, cuotas, subsidios y apoyos gubernamentales',
    periodicidad: 'Mensual',
    evidencia: 'Conciliación bancaria e identificación de origen y destino',
    explicacion:
      'La autoridad verifica la trazabilidad completa desde que entra un recurso (donativo, cuota o subsidio) hasta su aplicación final en el objeto social, descartando simulación de operaciones o desvíos.',
    pasos: [
      'Concilia mensualmente cada depósito bancario contra su CFDI de donativo o comprobante de cuota/subsidio.',
      'En donativos en especie, respalda con contrato o carta de donación, valuación documental, entrada a almacén y evidencia de entrega a beneficiarios.',
      'Cumple con avisos de prevención de lavado de dinero (LFPIORPI) cuando recibas donativos que alcancen los umbrales de identificación y aviso en UMAs 2027.',
    ],
    riesgoSAT: 'Presunción de ingresos omitidos, sanciones LFPIORPI y señalamiento en verificación LIF 2027.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Art. 59 frac. III'),
      cite('LIF2027', 'Art. Trigésimo Transitorio y Art. 28'),
    ],
    fechaLimiteRelacionada: 'Conciliación mensual · Avisos PLD día 17',
  },

  // 3. CFDI, Trazabilidad y Transparencia
  {
    id: 't3-7',
    regime: 'titulo-iii',
    numero: 7,
    seccion: '3. CFDI, transparencia y obligaciones formales',
    punto:
      'Emisión correcta de CFDI de donativos (Complemento de Donatarias) y CFDI por cuotas o ingresos gravados; cancelaciones controladas',
    periodicidad: 'Mensual',
    evidencia: 'Conciliación de CFDI emitidos (donativos y otros) vs contabilidad',
    explicacion:
      'Todo donativo deducible debe ampararse en un CFDI 4.0 con Complemento de Donatarias (incluyendo número y fecha del oficio de autorización vigente). Además, los ingresos distintos a donativos deben evaluarse cuidadosamente para IVA.',
    pasos: [
      'Verifica que tus CFDI de donativos incorporen el complemento oficial de donatarias con los datos exactos del oficio de autorización 2027.',
      'Expide CFDI por todas las cuotas, servicios o enajenaciones y valida si causan IVA (las donatarias y Título III NO están exentas en automático de IVA salvo actividades expresamente exentas en la LIVA).',
      'Controla REP de facturas PPD (día 5) y cancelaciones dentro de plazo legal (motivos 01–04).',
    ],
    riesgoSAT: 'Multas por emisión incorrecta de CFDI, rechazo de deducibilidad para donantes y diferencias de IVA.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 29 y 29-A'),
      cite('LISR', 'Art. 86 frac. II'),
      cite('LIVA', 'Arts. 1 y 15'),
    ],
    fechaLimiteRelacionada: 'Mensual · Día 5 (REP) y día 17 (IVA)',
  },
  {
    id: 't3-8',
    regime: 'titulo-iii',
    numero: 8,
    seccion: '3. CFDI, transparencia y obligaciones formales',
    punto:
      'Declaración Anual de Ingresos y Erogaciones (15 de febrero) y Declaración de Transparencia de Donatarias (31 de mayo)',
    periodicidad: 'Anual',
    evidencia: 'Acuses de Declaración Anual (15 feb) e Informe de Transparencia (mayo)',
    explicacion:
      'El cumplimiento puntual de estas dos declaraciones anuales es el filtro más estricto del SAT para conservar el estatus de Título III y la autorización de donataria durante 2027.',
    pasos: [
      'Presenta a más tardar el 15 de febrero de 2027 la Declaración Anual de Ingresos y Erogaciones (Art. 86 frac. III LISR) cuadrada con balanzas y CFDI.',
      'Si eres Donataria Autorizada, presenta durante el mes de mayo de 2027 (límite 31 de mayo) la Declaración de Transparencia sobre el uso y destino de donativos y patrimonio.',
      'Verifica en el Portal de Transparencia del SAT que la declaración aparezca debidamente publicada y sin inconsistencias frente al reporte anual.',
    ],
    riesgoSAT: 'Revocación automática de la autorización de donataria por omisión de la Declaración de Transparencia y multa económica elevada.',
    alerta2027: 'Cruce obligatorio con el Art. 28 LIF 2027 y el Programa de Verificación Art. Trigésimo Transitorio.',
    esNovedad2027: true,
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Arts. 82 frac. VI y 86 frac. III'),
      cite('RMF2027', 'Capítulo 3.10'),
      cite('LIF2027', 'Art. 28'),
    ],
    fechaLimiteRelacionada: '15 de febrero (Anual) y 31 de mayo (Transparencia)',
  },
  {
    id: 't3-9',
    regime: 'titulo-iii',
    numero: 9,
    seccion: '3. CFDI, transparencia y obligaciones formales',
    punto: 'Contabilidad electrónica (balanzas) y DIOT mensual (cuando se realicen actos gravados de IVA)',
    periodicidad: 'Mensual',
    evidencia: 'Acuses de balanzas electrónicas y DIOT',
    explicacion:
      'Las Personas Morales del Título III deben llevar contabilidad electrónica conforme al CFF y enviar sus balanzas mensuales (salvo las excepciones expresas de RMF para ingresos bajos mediante "Mis Cuentas", cuando apliquen).',
    pasos: [
      'Verifica si por nivel de ingresos o estatus estás obligado al envío mensual de balanzas (primeros 3 días hábiles del segundo mes posterior) y balanza de cierre (20 de abril).',
      'Si realizas actos gravados o mixtos para IVA, calcula la proporción de acreditamiento (Art. 5 LIVA) y presenta la DIOT mensualmente.',
    ],
    riesgoSAT: 'Multas por omisión de contabilidad electrónica y diferencias en el acreditamiento proporcional de IVA.',
    prioridad: 'Media',
    fundamentos: [
      cite('CFF', 'Art. 28 fracs. III y IV'),
      cite('RMF2027', 'Reglas 2.8.1.6 y 2.8.1.17'),
      cite('LIVA', 'Art. 32 frac. VIII'),
    ],
    fechaLimiteRelacionada: '3 días hábiles del 2° mes posterior / Fin de mes DIOT',
  },

  // 4. Nómina, Retenciones y Proveedores 69-B
  {
    id: 't3-10',
    regime: 'titulo-iii',
    numero: 10,
    seccion: '4. Nómina, retenciones y proveedores',
    punto:
      'Nómina, retenciones a terceros y seguridad social (IMSS/SUA/Infonavit): entero exacto y prevención de simulación en asimilados',
    periodicidad: 'Mensual',
    evidencia: 'Conciliación nómina-ISR-retenciones-SUA',
    explicacion:
      'Ser entidad no lucrativa NO exime de actuar como retenedor de ISR e IVA. La omisión en el entero de retenciones de salarios, honorarios o arrendamientos genera créditos fiscales directos, responsabilidad solidaria y pérdida de deducibilidad (remanente ficto).',
    pasos: [
      'Concilia mensualmente CFDI de nómina timbrados vs Visor de Nómina SAT vs ISR retenido enterado el día 17 vs SUA (IMSS/Infonavit).',
      'Asegura retención y entero puntual en pagos a personas físicas por honorarios (10% ISR / 2/3 IVA), arrendamiento, RESICO PF (1.25% ISR) y fletes (4% IVA).',
      'Revisa trimestralmente contratos de asimilados, voluntarios remunerados u honorarios recurrentes para evitar contingencias laborales/IMSS.',
    ],
    riesgoSAT: 'Restricción del CSD por retenciones no enteradas, remanente distribuible ficto (35% ISR) y auditorías del IMSS.',
    prioridad: 'Alta',
    fundamentos: [
      cite('LISR', 'Arts. 86 frac. V, 96, 106 y 113-J'),
      cite('LSS', 'Arts. 15 y 39'),
    ],
    fechaLimiteRelacionada: 'Día 17 del mes siguiente',
  },
  {
    id: 't3-11',
    regime: 'titulo-iii',
    numero: 11,
    seccion: '4. Nómina, retenciones y proveedores',
    punto:
      'Proveedores en Listas 69-B y 69, REPSE vigente y expedientes de materialidad en compras y servicios relevantes',
    periodicidad: 'Por pago / Mensual',
    evidencia: 'Consultas 69-B fechadas, REPSE y expedientes de materialidad',
    explicacion:
      'En una entidad del Título III, pagar a un proveedor publicado en la lista 69-B del SAT o carecer de materialidad provoca que la erogación sea desconocida y tratada de inmediato como remanente distribuible ficto gravado al 35%, además de poner en riesgo la autorización de donataria.',
    pasos: [
      'Valida el RFC de cada proveedor en las listas 69-B y 69 del SAT antes de pagar y archiva la consulta con fecha.',
      'Integra expediente de materialidad para contrataciones relevantes (cotización, contrato, CFDI, pago bancarizado, entregables/fotos/evidencia de beneficio social).',
      'Exige registro REPSE vigente y documentación mensual si contratas servicios especializados (limpieza, vigilancia, mantenimiento, etc.).',
    ],
    riesgoSAT: 'Remanente distribuible ficto al 35% de ISR, restricción del CSD y revocación de autorización.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 15-D, 69 y 69-B'),
      cite('LISR', 'Art. 79 penúltimo párrafo'),
      cite('SAT', 'Consulta Lista 69-B', 'http://omawww.sat.gob.mx/cifras_sat/Paginas/datos/vinculo.html?page=ListCompleta69B.html'),
    ],
    fechaLimiteRelacionada: 'Previo a cada pago / Mensual',
  },

  // 5. Expediente de Defensa y Regularización 2027
  {
    id: 't3-12',
    regime: 'titulo-iii',
    numero: 12,
    seccion: '5. Expediente de defensa y regularización 2027',
    punto:
      'Evaluación del Estímulo de Regularización Fiscal 2027 (Art. Vigésimo Primero Transitorio LIF 2027) para corregir omisiones previas',
    periodicidad: 'Especial 2027',
    evidencia: 'Diagnóstico de ejercicios 2025 y anteriores / Acuses de autocorrección',
    explicacion:
      'De forma paralela al programa de verificación, la LIF 2027 otorga un esquema temporal de regularización (Art. Vigésimo Primero Transitorio) que permite obtener reducciones de hasta el 100% en multas, recargos y gastos de ejecución al autocorregir declaraciones omitidas o adeudos de ejercicios 2025 y anteriores.',
    pasos: [
      'Audita tus declaraciones, retenciones y obligaciones de ejercicios 2025 y anteriores antes de recibir un requerimiento formal del programa de revisión Título III.',
      'Verifica si cumples los requisitos de elegibilidad del Art. Vigésimo Primero Transitorio de la LIF 2027 y reglas de la RMF 2027.',
      'Presenta las declaraciones omitidas o complementarias y tramita la aplicación del estímulo en tiempo para blindar tu Opinión 32-D.',
    ],
    riesgoSAT: 'Perder el beneficio de condonación del 100% de accesorios si la autoridad detecta primero las omisiones o concluye el plazo 2027.',
    alerta2027: 'Oportunidad vigente solo durante 2027: hasta 100% de reducción en multas y recargos (Art. Vigésimo Primero Transitorio LIF 2027).',
    esNovedad2027: true,
    prioridad: 'Alta',
    fundamentos: [
      cite('LIF2027', 'Art. Vigésimo Primero Transitorio LIF 2027'),
      cite('RMF2027', 'Reglas de regularización fiscal 2027'),
    ],
    fechaLimiteRelacionada: 'Durante 2027 (previo a revisión SAT)',
  },
  {
    id: 't3-13',
    regime: 'titulo-iii',
    numero: 13,
    seccion: '5. Expediente de defensa y regularización 2027',
    punto:
      'Buzón Tributario semanal, domicilio localizable, Opinión 32-D positiva y Carpeta de Defensa Título III 2027',
    periodicidad: 'Semanal / Mensual',
    evidencia: 'Bitácora buzón, CSF, Opinión 32-D y carpeta de defensa',
    explicacion:
      'Ante el programa de verificación 2027, tener el Buzón Tributario monitoreado semanalmente, el domicilio localizado, la Opinión 32-D positiva y una carpeta ordenada por ejercicio permite responder cualquier requerimiento del SAT con solvencia documental.',
    pasos: [
      'Revisa el Buzón Tributario cada semana y conserva bitácora fechada para atender oportunamente cualquier aviso del programa de verificación.',
      'Mantén domicilio fiscal localizable, aviso de representantes/asociados actualizado y Opinión de Cumplimiento 32-D positiva cada mes.',
      'Integra la Carpeta de Defensa 2027 con: estatutos, oficio de autorización de donataria, declaraciones (15 feb y Transparencia mayo), conciliaciones CFDI-bancos, consultas 69-B, evidencia de cumplimiento del objeto social y cálculo de límites (5% admin y 10% ingresos ajenos).',
    ],
    riesgoSAT: 'Revocación de autorización por incumplimiento formal, restricción de CSD o atención tardía a requerimientos.',
    prioridad: 'Alta',
    fundamentos: [
      cite('CFF', 'Arts. 17-K, 27, 30 y 32-D'),
      cite('LIF2027', 'Art. Trigésimo Transitorio'),
    ],
    fechaLimiteRelacionada: 'Revisión semanal y cierre mensual',
  },
];
