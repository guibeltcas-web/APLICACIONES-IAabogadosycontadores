import { ArrowRight, Calculator, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { OFFICIAL_LAW_URLS } from '../data/laws2027';
import { RegimeId } from '../types/fiscal';

interface Reforms2027ViewProps {
  activeRegime: RegimeId;
  onSelectRegimeAndOpenManual: (regime: RegimeId) => void;
}

type EntityProfile = 'socios-pf' | 'socios-pm' | 'no-lucrativa';

const COMPARISON_ROWS = [
  {
    dimension: 'Marco legal 2027',
    t2: 'Título II LISR (Arts. 9–78-A) · CFF · LIF 2027',
    resico: 'Título VII Cap. XII LISR (Arts. 206–215) · LIF 2027',
    t3: 'Título III LISR (Arts. 79–89) · Art. 28 y 30° Trans. LIF 2027',
  },
  {
    dimension: 'Umbral de ingresos 2027',
    t2: 'Sin límite; > $50M activa controles de deducciones Art. 78-A LISR',
    resico: 'Tope elevado de $35M a $50,000,000 MXN anuales (opcional)',
    t3: 'Sin límite por donativos; tope 10% ingresos ajenos (revocación > 50%)',
  },
  {
    dimension: 'Base de acumulación y deducción',
    t2: 'Devengado (salvo excepciones) con coeficiente de utilidad en provisionales',
    resico: 'Flujo de efectivo (ingresos efectivamente cobrados menos pagados)',
    t3: 'No contribuyente de ISR salvo remanente distribuible ficto (tasa 35%)',
  },
  {
    dimension: 'Novedad clave de IVA 2027',
    t2: 'Esquema ordinario (flujo efectivo, REP y DIOT mensual estricta)',
    resico: 'Opción LIF 2027 de tasa efectiva del 7% mensual sobre ingresos gravados cobrados',
    t3: 'Actos gravados no exentos causan IVA y requieren proporción de acreditamiento',
  },
  {
    dimension: 'Foco principal de revisión SAT 2027',
    t2: 'Art. 78-A (> $50M), materialidad de anticipos, tasa efectiva y 69-B',
    resico: 'Cruce exacto de PUE + REP vs bancos, socios elegibles y límite $50M',
    t3: 'Programa de Verificación Art. 30° Transitorio LIF 2027: objeto social, 5% gastos admin y transparencia',
  },
  {
    dimension: 'Declaración Anual 2027',
    t2: '31 de marzo de 2027 (Ejercicio 2026)',
    resico: '31 de marzo de 2027 (Ejercicio 2026)',
    t3: '15 de febrero (Ingresos y Erogaciones) · 31 de mayo (Transparencia Donatarias)',
  },
  {
    dimension: 'Estímulo de Regularización LIF 2027',
    t2: 'Aplicable (Art. Vigésimo Primero Transitorio: hasta 100% multas/recargos 2025 y previos) + Repatriación 7.5%',
    resico: 'Aplicable (Art. Vigésimo Primero Transitorio) + Reincorporación facilitada',
    t3: 'Aplicable (Art. Vigésimo Primero Transitorio) previo al programa de verificación',
  },
];

export function Reforms2027View({
  activeRegime,
  onSelectRegimeAndOpenManual,
}: Reforms2027ViewProps) {
  const [entityProfile, setEntityProfile] = useState<EntityProfile>('socios-pf');
  const [annualRevenueMxn, setAnnualRevenueMxn] = useState<string>('42000000');

  const parsedRevenue = Number(annualRevenueMxn.replace(/[^0-9.]/g, '')) || 0;

  const diagnostic = (() => {
    if (entityProfile === 'no-lucrativa') {
      return {
        recommended: 'titulo-iii' as RegimeId,
        title: 'Personas Morales · Título III (Sujeta a Programa de Revisión LIF 2027)',
        points: [
          'El Artículo Trigésimo Transitorio de la LIF 2027 faculta al SAT a ejecutar verificaciones específicas sobre congruencia del objeto social, trazabilidad de recursos y transparencia.',
          'Debes vigilar estrictamente el límite del 5% en gastos administrativos (Donatarias), el tope de 10% / 50% en ingresos ajenos y evitar cualquier gasto sin CFDI (remanente ficto al 35%).',
          'Si existen declaraciones omitidas de 2025 o anteriores, evalúa el Estímulo de Regularización Fiscal (Art. Vigésimo Primero Transitorio LIF 2027) antes de una revisión.',
        ],
      };
    }

    if (entityProfile === 'socios-pf' && parsedRevenue <= 50_000_000) {
      return {
        recommended: 'resico' as RegimeId,
        title: 'Elegible para RESICO Personas Morales 2027 (o Título II opcional)',
        points: [
          `Con ingresos proyectados de $${parsedRevenue.toLocaleString('es-MX')} MXN (dentro del nuevo umbral 2027 de $50,000,000 MXN) y socios personas físicas, puedes optar por tributar o reincorporarte a RESICO PM.`,
          'Tributas sobre flujo de efectivo (cobrado y pagado), aplicas porcentajes acelerados de inversiones (hasta $3M) y puedes evaluar la facilidad LIF 2027 de IVA con tasa efectiva del 7%.',
          'Presenta o confirma tu aviso de actualización antes del 31 de enero de 2027 y valida si el flujo de efectivo te favorece más que el Régimen General del Título II.',
        ],
      };
    }

    if (parsedRevenue > 50_000_000) {
      return {
        recommended: 'titulo-ii' as RegimeId,
        title: 'Personas Morales · Título II con controles reforzados Art. 78-A LISR 2027',
        points: [
          `Al superar $50,000,000 MXN de ingresos anuales ($${parsedRevenue.toLocaleString('es-MX')} MXN), tributas obligatoriamente en Título II y quedas sujeto al nuevo Artículo 78-A de la LISR 2027.`,
          'Aplica el límite cuantitativo de deducciones autorizadas (99% si <= 96.67% de ingresos, o tope máximo de 96.67% de ingresos) y la amortización de pérdidas fiscales queda topada al 50% de la utilidad fiscal.',
          'Prioriza el cálculo preventivo de tasa efectiva de ISR, materialidad de anticipos y revisión mensual de listas 69-B.',
        ],
      };
    }

    return {
      recommended: 'titulo-ii' as RegimeId,
      title: 'Personas Morales · Título II (Régimen General)',
      points: [
        'Al contar con personas morales dentro de la estructura accionaria (o vinculación societaria), corresponde tributar en el Título II de la LISR.',
        'Aunque debajo de $50 millones no se activa el tope del Art. 78-A, aplica todo el esquema de cruces automáticos CFDI 4.0, REP, DIOT, materialidad de anticipos y tasa efectiva.',
        'Revisa también si conviene aprovechar el Estímulo de Regularización Fiscal 2027 (Art. Vigésimo Primero Transitorio LIF 2027) para ejercicios 2025 y anteriores.',
      ],
    };
  })();

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Executive Intro */}
      <div className="bg-white border border-neutral-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#9E2222]">
              Paquete Económico y Reforma Fiscal 2027 · Publicación DOF 13 de noviembre de 2026
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-neutral-950">
              Guía comparativa de disposiciones vigentes para 2027
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600 leading-relaxed">
              Resumen práctico de los cambios en la Ley del ISR, el CFF y la Ley de Ingresos de la Federación 2027
              para que el contribuyente identifique rápidamente qué obligaciones, límites y facilidades le aplican.
            </p>
          </div>
          <a
            href={OFFICIAL_LAW_URLS.LIF2027}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9E2222] hover:underline shrink-0"
          >
            <span>Portal de Leyes Federales (Cámara de Diputados)</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Interactive Quick Evaluator 2027 */}
      <section className="bg-white border border-neutral-200 rounded-xl p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calculator className="w-5 h-5 text-[#9E2222]" aria-hidden="true" />
          <h3 className="font-display text-base sm:text-lg font-bold text-neutral-950">
            Orientador rápido de reglas 2027 según perfil e ingresos
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 mb-2">
                1. Estructura de la persona moral
              </label>
              <div className="space-y-2">
                {[
                  {
                    id: 'socios-pf' as EntityProfile,
                    label: 'Sociedad integrada únicamente por personas físicas',
                  },
                  {
                    id: 'socios-pm' as EntityProfile,
                    label: 'Sociedad con socios personas morales o grupo empresarial',
                  },
                  {
                    id: 'no-lucrativa' as EntityProfile,
                    label: 'Asociación Civil, Fundación o Donataria (Fines no lucrativos)',
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setEntityProfile(opt.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer ${
                      entityProfile === opt.id
                        ? 'bg-[#FDF2F2] border-[#9E2222] text-[#7F1B1B] font-medium'
                        : 'bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {entityProfile !== 'no-lucrativa' && (
              <div>
                <label
                  htmlFor="revenue-2027"
                  className="block text-xs font-semibold text-neutral-700 mb-1.5"
                >
                  2. Ingresos anuales estimados o del ejercicio anterior (MXN)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-neutral-500">
                    $
                  </span>
                  <input
                    id="revenue-2027"
                    type="text"
                    inputMode="numeric"
                    value={annualRevenueMxn}
                    onChange={(e) => setAnnualRevenueMxn(e.target.value)}
                    className="w-full pl-7 pr-14 py-2 font-mono text-sm tabular-nums bg-neutral-50 border border-neutral-200 rounded-lg focus:bg-white focus:border-[#9E2222] focus:outline-none"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-neutral-500">
                    MXN
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[
                    { label: '$15M', val: '15000000' },
                    { label: '$42M', val: '42000000' },
                    { label: '$65M', val: '65000000' },
                  ].map((preset) => (
                    <button
                      key={preset.val}
                      type="button"
                      onClick={() => setAnnualRevenueMxn(preset.val)}
                      className="px-2.5 py-1 text-xs font-mono text-neutral-700 bg-neutral-100 hover:bg-neutral-200 rounded-md cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 p-5 rounded-xl bg-neutral-50 border border-neutral-200 space-y-3">
            <div className="text-xs font-medium text-[#9E2222]">Resultado orientativo 2027</div>
            <h4 className="font-display text-base sm:text-lg font-bold text-neutral-950">
              {diagnostic.title}
            </h4>
            <ul className="space-y-2">
              {diagnostic.points.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-700 leading-relaxed">
                  <span className="font-mono text-xs font-semibold text-[#9E2222] mt-1 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectRegimeAndOpenManual(diagnostic.recommended)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#9E2222] hover:bg-[#7F1B1B] rounded-lg transition-colors cursor-pointer"
              >
                <span>Abrir manual y checklist de este régimen</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section className="bg-white border border-neutral-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 bg-neutral-50/80 border-b border-neutral-200">
          <h3 className="font-display text-base font-bold text-neutral-950">
            Cuadro comparativo de los 3 regímenes bajo disposiciones vigentes 2027
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-neutral-200 text-xs font-display font-bold text-neutral-900 bg-white">
                <th className="py-3.5 px-5 w-[19%]">Rubro 2027</th>
                <th
                  className={`py-3.5 px-5 w-[27%] ${
                    activeRegime === 'titulo-ii' ? 'bg-[#FDF2F2]/70 text-[#7F1B1B]' : ''
                  }`}
                >
                  1. Título II · Régimen General
                </th>
                <th
                  className={`py-3.5 px-5 w-[27%] ${
                    activeRegime === 'resico' ? 'bg-[#FDF2F2]/70 text-[#7F1B1B]' : ''
                  }`}
                >
                  2. RESICO Personas Morales
                </th>
                <th
                  className={`py-3.5 px-5 w-[27%] ${
                    activeRegime === 'titulo-iii' ? 'bg-[#FDF2F2]/70 text-[#7F1B1B]' : ''
                  }`}
                >
                  3. Título III · Fines No Lucrativos
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 text-sm text-neutral-700">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension} className="hover:bg-neutral-50/40">
                  <td className="py-3.5 px-5 font-semibold text-neutral-900 align-top">
                    {row.dimension}
                  </td>
                  <td
                    className={`py-3.5 px-5 align-top leading-relaxed ${
                      activeRegime === 'titulo-ii' ? 'bg-[#FDF2F2]/30' : ''
                    }`}
                  >
                    {row.t2}
                  </td>
                  <td
                    className={`py-3.5 px-5 align-top leading-relaxed ${
                      activeRegime === 'resico' ? 'bg-[#FDF2F2]/30' : ''
                    }`}
                  >
                    {row.resico}
                  </td>
                  <td
                    className={`py-3.5 px-5 align-top leading-relaxed ${
                      activeRegime === 'titulo-iii' ? 'bg-[#FDF2F2]/30' : ''
                    }`}
                  >
                    {row.t3}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
