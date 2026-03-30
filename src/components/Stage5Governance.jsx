import { useState, useMemo } from 'react'

const AXES = [
  {
    key: 'science',
    name: '과학기술',
    icon: '🔬',
    color: '#10B981',
    items: [
      '기술적 안전성: 오프타겟 위험 최소화',
      '편집 효율: 표적 유전자 편집 정확도',
      '전달 시스템: 벡터 안전성 및 효율',
      '재현성: 실험 결과의 일관성',
    ],
  },
  {
    key: 'society',
    name: '사회',
    icon: '👥',
    color: '#06B6D4',
    items: [
      '사회적 수용도: 대중의 인식과 수용 정도',
      '접근성: 치료의 경제적 접근 가능성',
      '형평성: 사회경제적 격차 미심화',
      '교육: 과학적 리터러시 수준',
    ],
  },
  {
    key: 'ethics',
    name: '윤리',
    icon: '⚖️',
    color: '#8B5CF6',
    items: [
      '인간 존엄성: 인간의 도구화 방지',
      '충분한 동의: 인폼드 컨센트 확보',
      '세대 간 정의: 미래 세대에 대한 책임',
      '치료 vs 증강: 의료적 필요 범위 준수',
    ],
  },
  {
    key: 'policy',
    name: '정책',
    icon: '📋',
    color: '#F59E0B',
    items: [
      '법적 준수: 한국 생명윤리법 부합',
      '국제 협력: WHO/ISSCR 가이드라인 준수',
      '규제 체계: 인허가 절차 완료',
      '모니터링: 사후 추적 시스템 구축',
    ],
  },
]

export default function Stage5Governance({ scores }) {
  const [selectedAxis, setSelectedAxis] = useState(null)

  const overallScore = useMemo(() => {
    if (!scores) return null
    return Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / 4)
  }, [scores])

  const verdict = useMemo(() => {
    if (!overallScore) return null
    if (overallScore >= 85) return { text: '승인', color: 'emerald', desc: '모든 축에서 기준 충족 — 임상 적용 진행 가능' }
    if (overallScore >= 70) return { text: '조건부 보류', color: 'amber', desc: '일부 축에서 보완 필요 — 조건 충족 후 재심사' }
    return { text: '거부', color: 'rose', desc: '기준 미달 — 재설계 및 재검증 필요' }
  }, [overallScore])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-navy-light/60 backdrop-blur rounded-xl border border-rose/20 p-4 flex items-center gap-3">
        <span className="text-2xl">⚖️</span>
        <div>
          <h2 className="text-lg font-bold text-white">거버넌스 통합 모델</h2>
          <p className="text-xs text-slate-400">
            4축 융합 모델: 과학기술 × 사회 × 윤리 × 정책의 <span className="text-rose font-semibold">종합 판정</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Radar chart */}
        <div className="lg:col-span-3 bg-navy-light/60 backdrop-blur rounded-2xl border border-white/5 p-6">
          <h3 className="text-sm font-semibold text-slate-300 mb-4 text-center">4축 거버넌스 레이더 차트</h3>
          <div className="flex justify-center">
            <RadarChart scores={scores} onAxisClick={setSelectedAxis} selectedAxis={selectedAxis} />
          </div>

          {/* Axis detail */}
          {selectedAxis && (
            <div className="mt-6 p-4 rounded-xl bg-navy border border-white/5">
              {AXES.filter(a => a.key === selectedAxis).map(axis => (
                <div key={axis.key}>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg">{axis.icon}</span>
                    <span className="font-semibold" style={{ color: axis.color }}>{axis.name} 축</span>
                    {scores && (
                      <span className="ml-auto text-lg font-bold" style={{ color: axis.color }}>
                        {scores[axis.key]}점
                      </span>
                    )}
                  </div>
                  <div className="space-y-2">
                    {axis.items.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="mt-0.5" style={{ color: axis.color }}>•</span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Verdict panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Score summary */}
          <div className="bg-navy-light/60 backdrop-blur rounded-2xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-slate-300 mb-4">축별 점수</h3>
            <div className="space-y-3">
              {AXES.map(axis => {
                const score = scores?.[axis.key] ?? 0
                return (
                  <button
                    key={axis.key}
                    onClick={() => setSelectedAxis(axis.key)}
                    className="w-full text-left"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-400 flex items-center gap-1.5">
                        {axis.icon} {axis.name}
                      </span>
                      <span className="text-sm font-mono font-semibold" style={{ color: axis.color }}>
                        {scores ? score : '—'}
                      </span>
                    </div>
                    <div className="h-2 bg-navy rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: scores ? `${score}%` : '0%',
                          backgroundColor: axis.color,
                        }}
                      />
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Final verdict */}
          <div className={`bg-navy-light/60 backdrop-blur rounded-2xl border p-6 text-center ${
            verdict
              ? verdict.color === 'emerald' ? 'border-emerald/30' :
                verdict.color === 'amber' ? 'border-amber/30' : 'border-rose/30'
              : 'border-white/5'
          }`}>
            <h3 className="text-sm font-semibold text-slate-300 mb-4">종합 판정</h3>
            {verdict ? (
              <>
                <div className="relative w-28 h-28 mx-auto mb-4">
                  <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1E293B" strokeWidth="6" />
                    <circle
                      cx="50" cy="50" r="40" fill="none"
                      stroke={verdict.color === 'emerald' ? '#10B981' : verdict.color === 'amber' ? '#F59E0B' : '#F43F5E'}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={`${overallScore * 2.51} 251`}
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-white">{overallScore}</span>
                    <span className="text-[10px] text-slate-400">/ 100</span>
                  </div>
                </div>
                <div className={`
                  inline-block px-6 py-2 rounded-full text-sm font-bold mb-3
                  ${verdict.color === 'emerald' ? 'bg-emerald/15 text-emerald border border-emerald/30' :
                    verdict.color === 'amber' ? 'bg-amber/15 text-amber border border-amber/30' :
                    'bg-rose/15 text-rose border border-rose/30'}
                `}>
                  {verdict.text}
                </div>
                <p className="text-xs text-slate-400">{verdict.desc}</p>
              </>
            ) : (
              <div className="py-8 text-sm text-slate-500">
                파이프라인을 실행하면 종합 판정이 표시됩니다
              </div>
            )}
          </div>

          {/* Pipeline summary */}
          <div className="bg-navy-light/60 backdrop-blur rounded-2xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-slate-300 mb-3">파이프라인 요약</h3>
            <div className="text-xs text-slate-400 space-y-2 font-mono">
              <p className="text-emerald">Stage 1: 편집 설계 ─── 코드 작성</p>
              <p className="text-cyan">Stage 2: 위험 분석 ─── 정적 분석</p>
              <p className="text-violet">Stage 3: 안전성 검증 ─ 테스트</p>
              <p className="text-amber">Stage 4: 모니터링 ──── 프로덕션</p>
              <p className="text-rose">Stage 5: 거버넌스 ──── 종합 판정</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function RadarChart({ scores, onAxisClick, selectedAxis }) {
  const size = 300
  const cx = size / 2
  const cy = size / 2
  const maxR = 120

  const angleOf = i => (Math.PI / 2) + (i * 2 * Math.PI / 4)

  const pointAt = (i, val) => {
    const a = angleOf(i)
    const r = (val / 100) * maxR
    return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) }
  }

  const gridLevels = [25, 50, 75, 100]

  const scorePoints = scores
    ? AXES.map((_, i) => pointAt(i, scores[AXES[i].key]))
    : null

  const polygon = scorePoints
    ? scorePoints.map(p => `${p.x},${p.y}`).join(' ')
    : null

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="max-w-full">
      {/* Grid */}
      {gridLevels.map(level => {
        const pts = AXES.map((_, i) => pointAt(i, level))
        return (
          <polygon
            key={level}
            points={pts.map(p => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke="#334155"
            strokeWidth="0.5"
          />
        )
      })}

      {/* Axes lines */}
      {AXES.map((axis, i) => {
        const end = pointAt(i, 105)
        const labelPos = pointAt(i, 125)
        return (
          <g key={axis.key} onClick={() => onAxisClick(axis.key)} className="cursor-pointer">
            <line x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="#475569" strokeWidth="0.5" />
            <text
              x={labelPos.x}
              y={labelPos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={selectedAxis === axis.key ? axis.color : '#94A3B8'}
              fontSize="12"
              fontWeight={selectedAxis === axis.key ? 'bold' : 'normal'}
            >
              {axis.icon} {axis.name}
            </text>
          </g>
        )
      })}

      {/* Score polygon */}
      {polygon && (
        <polygon
          points={polygon}
          fill="rgba(16, 185, 129, 0.1)"
          stroke="#10B981"
          strokeWidth="2"
          className="transition-all duration-1000"
        />
      )}

      {/* Score dots */}
      {scorePoints?.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r="5"
          fill={AXES[i].color}
          stroke="#0F172A"
          strokeWidth="2"
          className="cursor-pointer transition-all duration-500"
          onClick={() => onAxisClick(AXES[i].key)}
        />
      ))}

      {/* Grid labels */}
      {gridLevels.map(level => (
        <text
          key={level}
          x={cx + 4}
          y={cy - (level / 100) * maxR + 3}
          fill="#475569"
          fontSize="8"
        >
          {level}
        </text>
      ))}
    </svg>
  )
}
