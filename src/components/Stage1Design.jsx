import { useState } from 'react'

const CAS_TYPES = ['Cas9', 'Cas12a', 'Cas13', 'Base Editor', 'Prime Editor']

const MECHANISM_STEPS = [
  {
    title: 'PAM 서열 인식',
    desc: 'Cas9 단백질이 표적 DNA에서 PAM(Protospacer Adjacent Motif) 서열을 인식합니다.',
    detail: 'Cas9은 먼저 NGG PAM 서열(5\'-NGG-3\')을 스캔하며, PAM이 없으면 DNA에 결합하지 않습니다. 이는 자기/비자기 구별의 핵심 메커니즘입니다.',
    icon: '🎯',
  },
  {
    title: 'gRNA 결합',
    desc: '가이드 RNA가 상보적 염기쌍 결합을 통해 표적 DNA 서열에 결합합니다.',
    detail: '20nt 길이의 gRNA가 표적 DNA와 Watson-Crick 염기쌍을 형성합니다. R-loop 구조가 생성되며, 미스매치가 있으면 결합 효율이 감소합니다.',
    icon: '🔗',
  },
  {
    title: 'DSB 발생',
    desc: 'Cas9의 RuvC와 HNH 도메인이 각각 DNA 가닥을 절단하여 이중가닥절단(Double Strand Break)을 일으킵니다.',
    detail: 'HNH 도메인이 gRNA와 상보적인 가닥을, RuvC 도메인이 비상보적 가닥을 절단합니다. PAM에서 3bp 상류 지점에서 블런트 엔드 절단이 발생합니다.',
    icon: '✂️',
  },
  {
    title: 'DNA 수리 경로',
    desc: '세포의 자연 수리 메커니즘이 활성화됩니다: HDR(정밀 수리) 또는 NHEJ(비정밀 수리)',
    detail: 'HDR (Homology-Directed Repair): 템플릿 DNA를 이용한 정밀 편집, 효율 10-50%\nNHEJ (Non-Homologous End Joining): 삽입/결실 돌연변이 유발, 유전자 녹아웃에 활용',
    icon: '🔧',
  },
]

export default function Stage1Design({ formData, setFormData }) {
  const [activeStep, setActiveStep] = useState(0)
  const [showMechanism, setShowMechanism] = useState(false)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Input Form */}
      <div className="bg-navy-light/60 backdrop-blur rounded-2xl border border-white/5 p-6">
        <div className="flex items-center gap-2 mb-6">
          <span className="text-2xl">🧬</span>
          <div>
            <h2 className="text-lg font-bold text-white">편집 설계</h2>
            <p className="text-xs text-slate-400">소프트웨어 CI/CD의 "코드 작성" 단계에 대응</p>
          </div>
        </div>

        <div className="space-y-4">
          <InputField
            label="타겟 유전자"
            placeholder="예: HBB, CFTR, HTT, BRCA1"
            value={formData.targetGene}
            onChange={v => setFormData(f => ({ ...f, targetGene: v }))}
            hint="편집하고자 하는 유전자명을 입력하세요"
          />
          <InputField
            label="대상 질환"
            placeholder="예: 겸상 적혈구 빈혈증, 낭포성 섬유증"
            value={formData.disease}
            onChange={v => setFormData(f => ({ ...f, disease: v }))}
            hint="치료 대상 유전 질환을 입력하세요"
          />
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">gRNA 서열 (20nt)</label>
            <input
              type="text"
              value={formData.grnaSequence}
              onChange={e => setFormData(f => ({ ...f, grnaSequence: e.target.value.toUpperCase().replace(/[^ATCG]/g, '').slice(0, 20) }))}
              placeholder="예: GTAACGGCAGACTTCTCCTC"
              className="w-full px-4 py-3 rounded-lg bg-navy border border-white/10 text-emerald font-mono text-sm
                         focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald/50 transition-all
                         placeholder:text-slate-600"
              maxLength={20}
            />
            <div className="flex justify-between mt-1">
              <span className="text-xs text-slate-500">A, T, C, G 염기만 입력 가능</span>
              <span className={`text-xs font-mono ${formData.grnaSequence.length === 20 ? 'text-emerald' : 'text-slate-500'}`}>
                {formData.grnaSequence.length}/20 nt
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">PAM 서열</label>
              <input
                type="text"
                value={formData.pamSequence}
                onChange={e => setFormData(f => ({ ...f, pamSequence: e.target.value.toUpperCase() }))}
                className="w-full px-4 py-3 rounded-lg bg-navy border border-white/10 text-cyan font-mono text-sm
                           focus:outline-none focus:ring-2 focus:ring-cyan/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Cas 단백질</label>
              <select
                value={formData.casType}
                onChange={e => setFormData(f => ({ ...f, casType: e.target.value }))}
                className="w-full px-4 py-3 rounded-lg bg-navy border border-white/10 text-white text-sm
                           focus:outline-none focus:ring-2 focus:ring-cyan/50 transition-all"
              >
                {CAS_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          {/* DNA sequence visualization */}
          {formData.grnaSequence && (
            <div className="mt-4 p-4 rounded-lg bg-navy border border-emerald/20">
              <div className="text-xs text-slate-400 mb-2">설계된 편집 구조:</div>
              <div className="font-mono text-xs space-y-1 overflow-x-auto">
                <div className="text-cyan">
                  5&apos;-...{formData.grnaSequence}<span className="text-amber">{formData.pamSequence}</span>...-3&apos;
                  <span className="text-slate-500 ml-2">← 표적 가닥</span>
                </div>
                <div className="text-slate-600 ml-6">
                  {'|'.repeat(formData.grnaSequence.length)}
                </div>
                <div className="text-emerald">
                  3&apos;-...{complement(formData.grnaSequence)}...-5&apos;
                  <span className="text-slate-500 ml-2">← 비표적 가닥</span>
                </div>
                <div className="text-violet mt-2">
                  gRNA: 5&apos;-{formData.grnaSequence}-3&apos;
                  <span className="text-slate-500 ml-2">← 가이드 RNA</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CRISPR Mechanism Visualization */}
      <div className="bg-navy-light/60 backdrop-blur rounded-2xl border border-white/5 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-white">CRISPR-Cas9 작동 원리</h3>
          <button
            onClick={() => setShowMechanism(!showMechanism)}
            className="text-xs px-3 py-1.5 rounded-lg bg-emerald/10 text-emerald border border-emerald/20 hover:bg-emerald/20 transition-all"
          >
            {showMechanism ? '간략히' : '상세 보기'}
          </button>
        </div>

        {/* Step visualization */}
        <div className="space-y-3">
          {MECHANISM_STEPS.map((step, i) => (
            <button
              key={i}
              onClick={() => setActiveStep(i)}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                activeStep === i
                  ? 'border-emerald/30 bg-emerald/5'
                  : 'border-white/5 bg-navy/50 hover:border-white/10'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`
                  w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0
                  ${activeStep === i ? 'bg-emerald/20' : 'bg-navy-lighter'}
                `}>
                  {step.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-500">Step {i + 1}</span>
                    <h4 className={`text-sm font-semibold ${activeStep === i ? 'text-emerald' : 'text-slate-300'}`}>
                      {step.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{step.desc}</p>
                  {activeStep === i && showMechanism && (
                    <p className="text-xs text-slate-500 mt-2 whitespace-pre-line border-t border-white/5 pt-2">
                      {step.detail}
                    </p>
                  )}
                </div>
                {activeStep === i && (
                  <div className="w-2 h-2 rounded-full bg-emerald flex-shrink-0 mt-1" />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* DSB visual */}
        <div className="mt-6 p-4 rounded-xl bg-navy border border-white/5">
          <div className="text-xs text-slate-400 mb-3 text-center">DNA 이중가닥절단 (DSB) 시각화</div>
          <DSBAnimation step={activeStep} />
        </div>
      </div>
    </div>
  )
}

function InputField({ label, placeholder, value, onChange, hint }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-lg bg-navy border border-white/10 text-white text-sm
                   focus:outline-none focus:ring-2 focus:ring-emerald/50 focus:border-emerald/50 transition-all
                   placeholder:text-slate-600"
      />
      {hint && <p className="text-xs text-slate-500 mt-1">{hint}</p>}
    </div>
  )
}

function DSBAnimation({ step }) {
  const cutOffset = step >= 2 ? 8 : 0
  const repairShow = step >= 3

  return (
    <svg viewBox="0 0 400 120" className="w-full h-24">
      {/* Top strand */}
      <g>
        <line x1="20" y1="35" x2={200 - cutOffset} y2="35" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" />
        <line x1={200 + cutOffset} y1="35" x2="380" y2="35" stroke="#06B6D4" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Bottom strand */}
      <g>
        <line x1="20" y1="65" x2={200 - cutOffset} y2="65" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
        <line x1={200 + cutOffset} y1="65" x2="380" y2="65" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Base pairs (rungs) */}
      {Array.from({ length: 18 }, (_, i) => {
        const x = 30 + i * 20
        const isNearCut = Math.abs(x - 200) < 20
        return !isNearCut || step < 2 ? (
          <line key={i} x1={x} y1="38" x2={x} y2="62" stroke="#334155" strokeWidth="1.5" opacity="0.6" />
        ) : null
      })}
      {/* Cas9 protein */}
      {step >= 0 && step < 3 && (
        <g>
          <ellipse cx="200" cy="15" rx="35" ry="12" fill="#8B5CF6" opacity="0.3" />
          <text x="200" y="19" textAnchor="middle" fill="#8B5CF6" fontSize="9" fontWeight="bold">Cas9</text>
        </g>
      )}
      {/* gRNA */}
      {step >= 1 && (
        <g>
          <path d="M 160 25 Q 180 30, 200 30 Q 220 30, 240 25" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="3,2" />
          <text x="200" y="28" textAnchor="middle" fill="#F59E0B" fontSize="7">gRNA</text>
        </g>
      )}
      {/* Cut indicator */}
      {step >= 2 && (
        <g>
          <text x="200" y="55" textAnchor="middle" fill="#F43F5E" fontSize="14">✂</text>
        </g>
      )}
      {/* Repair pathways */}
      {repairShow && (
        <g>
          <rect x="30" y="85" width="150" height="28" rx="6" fill="#10B981" opacity="0.15" stroke="#10B981" strokeWidth="1" opacity="0.3" />
          <text x="105" y="103" textAnchor="middle" fill="#10B981" fontSize="9" fontWeight="bold">HDR (정밀 수리)</text>

          <rect x="220" y="85" width="150" height="28" rx="6" fill="#F59E0B" opacity="0.15" stroke="#F59E0B" strokeWidth="1" opacity="0.3" />
          <text x="295" y="103" textAnchor="middle" fill="#F59E0B" fontSize="9" fontWeight="bold">NHEJ (비정밀 수리)</text>
        </g>
      )}
      {/* Step labels */}
      <text x="200" y="115" textAnchor="middle" fill="#64748B" fontSize="8">
        {['PAM 인식 단계', 'gRNA 결합 단계', 'DNA 절단 단계', 'DNA 수리 단계'][step]}
      </text>
    </svg>
  )
}

function complement(seq) {
  const map = { A: 'T', T: 'A', C: 'G', G: 'C' }
  return seq.split('').map(c => map[c] || 'N').join('')
}
