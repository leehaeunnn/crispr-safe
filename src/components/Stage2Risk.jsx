import { useState } from 'react'

const RISK_FACTORS = [
  {
    key: 'offTarget',
    name: '오프타겟 효과',
    desc: 'gRNA가 의도하지 않은 게놈 위치에 결합하여 비표적 유전자를 절단할 확률',
    detail: '오프타겟 효과는 CRISPR-Cas9의 가장 큰 안전성 우려입니다. gRNA와 1-3개의 미스매치가 있는 게놈 위치에서도 절단이 발생할 수 있으며, 이는 종양 유발 유전자(oncogene) 활성화나 종양 억제 유전자(tumor suppressor) 불활성화로 이어질 수 있습니다.',
    color: 'rose',
    maxScore: 30,
  },
  {
    key: 'mosaicism',
    name: '모자이시즘 위험도',
    desc: '편집이 모든 세포에 균일하게 적용되지 않아 유전적 모자이크 상태가 발생할 위험',
    detail: '배아 단계의 유전자 편집에서 특히 문제가 됩니다. Cas9이 모든 세포에서 동시에 작용하지 않으면, 일부 세포만 편집되어 예측 불가능한 표현형을 보일 수 있습니다.',
    color: 'amber',
    maxScore: 20,
  },
  {
    key: 'ecosystem',
    name: '생태계 영향도',
    desc: '유전자 드라이브 등을 통해 편집된 유전자가 야생 개체군으로 전파될 위험',
    detail: '유전자 드라이브(Gene Drive)는 특정 유전자를 자연선택을 무시하고 개체군 전체에 확산시킬 수 있습니다. 말라리아 모기 제어 등에 활용 가능하나, 생태계 교란 위험이 있어 엄격한 봉쇄 조건이 필요합니다.',
    color: 'cyan',
    maxScore: 25,
  },
  {
    key: 'generational',
    name: '세대 간 전파 위험도',
    desc: '생식세포(Germline) 편집 시 변이가 후세대에 유전될 위험',
    detail: '생식세포 편집은 변이가 영구적으로 인류의 유전자 풀에 포함됨을 의미합니다. 현재 대부분의 국가에서 생식세포 편집은 금지되어 있으며, 이는 "미래 세대의 동의" 문제와 직결됩니다.',
    color: 'violet',
    maxScore: 25,
  },
]

// Simulated off-target sites for heatmap
const CHROMOSOMES = Array.from({ length: 22 }, (_, i) => `chr${i + 1}`).concat(['chrX', 'chrY'])

export default function Stage2Risk({ riskScores, grna }) {
  const [expandedFactor, setExpandedFactor] = useState(null)

  const generateHeatmapData = () => {
    return CHROMOSOMES.map(chr => ({
      chr,
      sites: Math.floor(Math.random() * 5),
      maxScore: Math.random() * 100,
    }))
  }

  const heatmap = riskScores ? generateHeatmapData() : null

  return (
    <div className="space-y-6">
      {/* Analogy banner */}
      <div className="bg-navy-light/60 backdrop-blur rounded-xl border border-cyan/20 p-4 flex items-center gap-3">
        <span className="text-2xl">🔍</span>
        <div>
          <h2 className="text-lg font-bold text-white">오프타겟 위험 분석</h2>
          <p className="text-xs text-slate-400">
            소프트웨어 CI/CD의 <span className="text-cyan font-semibold">"정적 분석 / 린트"</span> 단계에 대응
            — 코드(gRNA)의 잠재적 결함(오프타겟)을 배포 전에 탐지
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Factor Cards */}
        <div className="lg:col-span-2 space-y-4">
          {RISK_FACTORS.map(factor => {
            const score = riskScores?.[factor.key] ?? 0
            const pct = (score / factor.maxScore) * 100
            const isExpanded = expandedFactor === factor.key
            const colorClasses = {
              rose: { bar: 'bg-rose', text: 'text-rose', bg: 'bg-rose/10', border: 'border-rose/20' },
              amber: { bar: 'bg-amber', text: 'text-amber', bg: 'bg-amber/10', border: 'border-amber/20' },
              cyan: { bar: 'bg-cyan', text: 'text-cyan', bg: 'bg-cyan/10', border: 'border-cyan/20' },
              violet: { bar: 'bg-violet', text: 'text-violet', bg: 'bg-violet/10', border: 'border-violet/20' },
            }[factor.color]

            return (
              <button
                key={factor.key}
                onClick={() => setExpandedFactor(isExpanded ? null : factor.key)}
                className={`w-full text-left bg-navy-light/60 backdrop-blur rounded-xl border p-5 transition-all ${
                  isExpanded ? colorClasses.border : 'border-white/5 hover:border-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className={`font-semibold ${colorClasses.text}`}>{factor.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`text-2xl font-bold ${colorClasses.text}`}>
                      {riskScores ? score : '—'}
                    </span>
                    <span className="text-xs text-slate-500">/ {factor.maxScore}</span>
                  </div>
                </div>
                <p className="text-xs text-slate-400 mb-3">{factor.desc}</p>
                <div className="h-2 bg-navy rounded-full overflow-hidden">
                  <div
                    className={`h-full ${colorClasses.bar} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: riskScores ? `${pct}%` : '0%' }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-[10px] text-slate-500">낮은 위험</span>
                  <span className={`text-[10px] font-semibold ${
                    pct < 30 ? 'text-emerald' : pct < 60 ? 'text-amber' : 'text-rose'
                  }`}>
                    {riskScores ? (pct < 30 ? '안전' : pct < 60 ? '주의' : '위험') : '분석 대기'}
                  </span>
                  <span className="text-[10px] text-slate-500">높은 위험</span>
                </div>
                {isExpanded && (
                  <div className={`mt-4 p-3 rounded-lg ${colorClasses.bg} border ${colorClasses.border}`}>
                    <p className="text-xs text-slate-300 leading-relaxed">{factor.detail}</p>
                  </div>
                )}
              </button>
            )
          })}
        </div>

        {/* Side panel: Heatmap + Overall */}
        <div className="space-y-6">
          {/* Overall Risk Score */}
          <div className="bg-navy-light/60 backdrop-blur rounded-xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">종합 위험 점수</h3>
            <div className="relative w-32 h-32 mx-auto">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#1E293B" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="40" fill="none"
                  stroke={!riskScores ? '#334155' : riskScores.overall < 30 ? '#10B981' : riskScores.overall < 60 ? '#F59E0B' : '#F43F5E'}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${(riskScores?.overall ?? 0) * 2.51} 251`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">{riskScores?.overall ?? '—'}</span>
                <span className="text-xs text-slate-400">/ 100</span>
              </div>
            </div>
            <div className="mt-3 text-center">
              <span className={`text-sm font-semibold ${
                !riskScores ? 'text-slate-500' :
                riskScores.overall < 30 ? 'text-emerald' :
                riskScores.overall < 60 ? 'text-amber' : 'text-rose'
              }`}>
                {!riskScores ? '분석 대기 중' :
                 riskScores.overall < 30 ? '낮은 위험 — 진행 가능' :
                 riskScores.overall < 60 ? '중간 위험 — 추가 검토 필요' :
                 '높은 위험 — 재설계 권장'}
              </span>
            </div>
          </div>

          {/* Chromosome Heatmap */}
          <div className="bg-navy-light/60 backdrop-blur rounded-xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">오프타겟 히트맵 (염색체별)</h3>
            {heatmap ? (
              <div className="grid grid-cols-6 gap-1">
                {heatmap.map(c => (
                  <div
                    key={c.chr}
                    className="aspect-square rounded flex items-center justify-center text-[8px] font-mono relative group"
                    style={{
                      backgroundColor: c.sites === 0
                        ? 'rgba(16,185,129,0.15)'
                        : c.sites < 2
                          ? 'rgba(245,158,11,0.2)'
                          : 'rgba(244,63,94,0.25)',
                    }}
                    title={`${c.chr}: ${c.sites}개 오프타겟 사이트`}
                  >
                    <span className="text-slate-400">{c.chr.replace('chr', '')}</span>
                    {c.sites > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-rose text-[6px] text-white flex items-center justify-center">
                        {c.sites}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-32 flex items-center justify-center text-sm text-slate-500">
                데모를 실행하면 히트맵이 표시됩니다
              </div>
            )}
            <div className="flex items-center justify-center gap-3 mt-3 text-[10px] text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(16,185,129,0.3)' }} /> 안전
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(245,158,11,0.3)' }} /> 주의
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded" style={{ backgroundColor: 'rgba(244,63,94,0.3)' }} /> 위험
              </span>
            </div>
          </div>

          {/* gRNA info */}
          {grna && (
            <div className="bg-navy-light/60 backdrop-blur rounded-xl border border-white/5 p-5">
              <h3 className="text-sm font-semibold text-slate-300 mb-2">분석 대상 gRNA</h3>
              <div className="font-mono text-emerald text-sm break-all">{grna || '미입력'}</div>
              <div className="mt-2 text-xs text-slate-500">
                GC 함량: {grna ? ((grna.split('').filter(c => c === 'G' || c === 'C').length / grna.length) * 100).toFixed(1) : 0}%
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
