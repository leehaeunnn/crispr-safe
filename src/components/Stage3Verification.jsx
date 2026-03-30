import { useState } from 'react'

const LAYERS = [
  {
    id: 'technical',
    name: 'Layer 1: 기술적 검증',
    analogy: '단위 테스트 (Unit Test)',
    icon: '🔬',
    color: 'emerald',
    checks: [
      { name: '전체 게놈 시퀀싱 (WGS)', desc: '편집된 세포의 전체 게놈을 시퀀싱하여 의도하지 않은 변이 탐지' },
      { name: '오프타겟 스크리닝 (GUIDE-seq)', desc: 'GUIDE-seq, CIRCLE-seq 등 비편향 오프타겟 분석법 수행' },
      { name: '온타겟 효율 검증', desc: 'Deep sequencing으로 표적 위치의 편집 효율과 정확도 확인' },
      { name: '세포 독성 평가', desc: 'Cas9 발현 및 DSB에 의한 세포 독성, 염색체 이상 여부 확인' },
      { name: '동물 모델 전임상 시험', desc: '마우스 등 동물 모델에서 안전성 및 유효성 확인' },
    ],
  },
  {
    id: 'institutional',
    name: 'Layer 2: 제도적 검증',
    analogy: '통합 테스트 (Integration Test)',
    icon: '🏛️',
    color: 'cyan',
    checks: [
      { name: 'IRB (기관생명윤리위원회) 심사', desc: '연구 계획의 윤리적 적절성 및 피험자 보호 계획 심의' },
      { name: '한국 생명윤리법 준수', desc: '생명윤리 및 안전에 관한 법률 제47조(유전자치료) 준수 여부' },
      { name: '식약처(MFDS) 임상시험 승인', desc: '유전자치료제 임상시험계획(IND) 승인' },
      { name: '국제 가이드라인 준수', desc: 'WHO 거버넌스 프레임워크, ISSCR 가이드라인 부합 여부' },
      { name: '특허 및 지적재산권 확인', desc: 'CRISPR 관련 특허 라이선스 확보 여부' },
    ],
  },
  {
    id: 'ethical',
    name: 'Layer 3: 윤리적 검증',
    analogy: 'E2E 테스트 (End-to-End Test)',
    icon: '⚖️',
    color: 'violet',
    checks: [
      { name: '독립 윤리위원회 심의', desc: '이해관계 없는 외부 전문가로 구성된 윤리위원회의 독립적 심의' },
      { name: '공공 의견 수렴', desc: '시민 패널, 공개 토론회 등을 통한 사회적 합의 도출' },
      { name: '형평성 평가 (Equity Assessment)', desc: '치료 접근성의 공정성, 사회경제적 격차 심화 가능성 평가' },
      { name: '인폼드 컨센트 검증', desc: '피험자가 유전자 편집의 위험과 한계를 충분히 이해했는지 확인' },
      { name: '세대 간 정의 평가', desc: '미래 세대에 대한 영향과 윤리적 책임 평가 (생식세포 편집의 경우)' },
    ],
  },
]

export default function Stage3Verification({ results }) {
  const [activeLayer, setActiveLayer] = useState('technical')

  const colorMap = {
    emerald: {
      active: 'border-emerald/40 bg-emerald/5',
      tab: 'bg-emerald/20 text-emerald',
      check: 'bg-emerald',
      text: 'text-emerald',
      ring: 'ring-emerald/30',
    },
    cyan: {
      active: 'border-cyan/40 bg-cyan/5',
      tab: 'bg-cyan/20 text-cyan',
      check: 'bg-cyan',
      text: 'text-cyan',
      ring: 'ring-cyan/30',
    },
    violet: {
      active: 'border-violet/40 bg-violet/5',
      tab: 'bg-violet/20 text-violet',
      check: 'bg-violet',
      text: 'text-violet',
      ring: 'ring-violet/30',
    },
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-navy-light/60 backdrop-blur rounded-xl border border-violet/20 p-4 flex items-center gap-3">
        <span className="text-2xl">🛡️</span>
        <div>
          <h2 className="text-lg font-bold text-white">다층적 안전성 검증</h2>
          <p className="text-xs text-slate-400">
            소프트웨어 CI/CD의 <span className="text-violet font-semibold">"단위 / 통합 / E2E 테스트"</span> 단계에 대응
            — 각 레이어를 통과해야 다음 단계로 진행 (게이트키핑)
          </p>
        </div>
      </div>

      {/* Gate visualization */}
      <div className="flex items-center justify-center gap-2 sm:gap-4">
        {LAYERS.map((layer, i) => {
          const result = results?.[layer.id]
          const colors = colorMap[layer.color]
          const isActive = activeLayer === layer.id
          return (
            <div key={layer.id} className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => setActiveLayer(layer.id)}
                className={`
                  relative px-4 py-3 sm:px-6 sm:py-4 rounded-xl border-2 transition-all cursor-pointer
                  ${isActive ? colors.active : 'border-white/5 bg-navy-light/30 hover:border-white/10'}
                `}
              >
                <div className="text-xl sm:text-2xl mb-1">{layer.icon}</div>
                <div className={`text-xs font-semibold ${isActive ? colors.text : 'text-slate-400'}`}>
                  {layer.id === 'technical' ? '기술적' : layer.id === 'institutional' ? '제도적' : '윤리적'}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">{layer.analogy}</div>
                {/* Gate status */}
                {result && (
                  <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                    result.passed ? 'bg-emerald' : 'bg-rose'
                  }`}>
                    {result.passed ? '✓' : '✗'}
                  </div>
                )}
              </button>
              {i < LAYERS.length - 1 && (
                <div className="flex flex-col items-center">
                  <svg className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span className="text-[8px] text-slate-600">GATE</span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Active layer detail */}
      {LAYERS.filter(l => l.id === activeLayer).map(layer => {
        const result = results?.[layer.id]
        const colors = colorMap[layer.color]
        return (
          <div key={layer.id} className="bg-navy-light/60 backdrop-blur rounded-2xl border border-white/5 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className={`text-lg font-bold ${colors.text}`}>{layer.name}</h3>
                <p className="text-xs text-slate-500 mt-1">CI/CD 대응: {layer.analogy}</p>
              </div>
              {result && (
                <div className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                  result.passed ? 'bg-emerald/10 text-emerald border border-emerald/20' : 'bg-rose/10 text-rose border border-rose/20'
                }`}>
                  {result.passed ? `통과 (${result.score}점)` : `실패 (${result.score}점)`}
                </div>
              )}
            </div>

            <div className="space-y-3">
              {layer.checks.map((check, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-lg bg-navy/50 border border-white/5"
                >
                  <div className={`
                    w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5
                    ${result ? (result.passed ? 'bg-emerald/20' : 'bg-rose/20') : 'bg-navy-lighter'}
                  `}>
                    {result ? (
                      result.passed ? (
                        <svg className="w-3.5 h-3.5 text-emerald" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-3.5 h-3.5 text-rose" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-slate-500" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-slate-200">{check.name}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{check.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
