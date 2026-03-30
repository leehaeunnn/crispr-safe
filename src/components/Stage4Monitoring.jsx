import { useState } from 'react'

const METRICS = [
  { key: 'editEfficiency', name: '편집 효율', unit: '%', color: '#10B981', desc: '표적 위치의 유전자 편집 유지율' },
  { key: 'offTargetEvents', name: '오프타겟 이벤트', unit: '건', color: '#F43F5E', desc: '새로 발견된 비표적 편집 수' },
  { key: 'immuneResponse', name: '면역 반응', unit: '%', color: '#F59E0B', desc: 'Cas9 단백질에 대한 면역 반응 수준' },
  { key: 'cellViability', name: '세포 생존율', unit: '%', color: '#06B6D4', desc: '편집된 세포의 생존 비율' },
]

const SIDE_EFFECTS = [
  { id: 1, severity: '경미', desc: '주사 부위 경미한 부종', date: '2개월 차', status: '해소됨' },
  { id: 2, severity: '보통', desc: '일시적 혈소판 감소', date: '4개월 차', status: '관찰 중' },
  { id: 3, severity: '심각', desc: '오프타겟 편집 의심 — chr11:5248232', date: '7개월 차', status: '정밀 분석 중' },
]

export default function Stage4Monitoring({ data }) {
  const [selectedMetric, setSelectedMetric] = useState('editEfficiency')
  const [showFeedbackLoop, setShowFeedbackLoop] = useState(false)

  const metric = METRICS.find(m => m.key === selectedMetric)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-navy-light/60 backdrop-blur rounded-xl border border-amber/20 p-4 flex items-center gap-3">
        <span className="text-2xl">📊</span>
        <div>
          <h2 className="text-lg font-bold text-white">실시간 모니터링 & 피드백</h2>
          <p className="text-xs text-slate-400">
            소프트웨어 CI/CD의 <span className="text-amber font-semibold">"프로덕션 모니터링"</span> 단계에 대응
            — 치료 후 장기 추적 및 부작용 피드백 루프
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart area */}
        <div className="lg:col-span-2 bg-navy-light/60 backdrop-blur rounded-2xl border border-white/5 p-6">
          {/* Metric selector */}
          <div className="flex flex-wrap gap-2 mb-6">
            {METRICS.map(m => (
              <button
                key={m.key}
                onClick={() => setSelectedMetric(m.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedMetric === m.key
                    ? 'text-white'
                    : 'bg-navy text-slate-400 hover:text-slate-300 border border-white/5'
                }`}
                style={selectedMetric === m.key ? { backgroundColor: m.color + '30', color: m.color, borderColor: m.color + '40', border: '1px solid' } : {}}
              >
                {m.name}
              </button>
            ))}
          </div>

          {/* Chart */}
          {data ? (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium" style={{ color: metric.color }}>{metric.name}</span>
                <span className="text-xs text-slate-500">{metric.desc}</span>
              </div>
              <div className="relative h-48 border-l border-b border-white/10">
                {/* Y-axis labels */}
                <div className="absolute -left-8 top-0 text-[10px] text-slate-500">
                  {selectedMetric === 'offTargetEvents' ? '5' : '100'}
                </div>
                <div className="absolute -left-4 bottom-0 text-[10px] text-slate-500">0</div>

                {/* Bars */}
                <div className="absolute inset-0 flex items-end gap-px px-1">
                  {data.map((d, i) => {
                    const val = d[selectedMetric]
                    const maxVal = selectedMetric === 'offTargetEvents' ? 5 : 100
                    const h = (val / maxVal) * 100
                    return (
                      <div
                        key={i}
                        className="flex-1 relative group"
                        style={{ height: `${h}%` }}
                      >
                        <div
                          className="w-full h-full rounded-t transition-all hover:opacity-80"
                          style={{ backgroundColor: metric.color + '60' }}
                        />
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 hidden group-hover:block z-10">
                          <div className="px-2 py-1 rounded bg-navy-lighter text-[10px] text-white whitespace-nowrap border border-white/10">
                            {d.month}: {val.toFixed(1)}{metric.unit}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {/* X-axis labels */}
                <div className="absolute -bottom-5 left-0 right-0 flex justify-between px-1">
                  <span className="text-[9px] text-slate-600">1개월</span>
                  <span className="text-[9px] text-slate-600">12개월</span>
                  <span className="text-[9px] text-slate-600">24개월</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-48 flex items-center justify-center text-sm text-slate-500">
              데모를 실행하면 모니터링 데이터가 표시됩니다
            </div>
          )}
        </div>

        {/* Side panel */}
        <div className="space-y-6">
          {/* Current stats */}
          <div className="bg-navy-light/60 backdrop-blur rounded-2xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-slate-300 mb-4">현재 상태 (24개월 차)</h3>
            {data ? (
              <div className="space-y-3">
                {METRICS.map(m => {
                  const latest = data[data.length - 1]?.[m.key]
                  return (
                    <div key={m.key} className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">{m.name}</span>
                      <span className="text-sm font-mono font-semibold" style={{ color: m.color }}>
                        {latest?.toFixed(1)}{m.unit}
                      </span>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-xs text-slate-500">데이터 없음</div>
            )}
          </div>

          {/* Side effects */}
          <div className="bg-navy-light/60 backdrop-blur rounded-2xl border border-white/5 p-5">
            <h3 className="text-sm font-semibold text-slate-300 mb-4">부작용 보고</h3>
            <div className="space-y-2">
              {SIDE_EFFECTS.map(se => (
                <div key={se.id} className="p-3 rounded-lg bg-navy/50 border border-white/5">
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      se.severity === '경미' ? 'bg-emerald/10 text-emerald' :
                      se.severity === '보통' ? 'bg-amber/10 text-amber' :
                      'bg-rose/10 text-rose'
                    }`}>
                      {se.severity}
                    </span>
                    <span className="text-[10px] text-slate-500">{se.date}</span>
                  </div>
                  <p className="text-xs text-slate-300">{se.desc}</p>
                  <p className="text-[10px] text-slate-500 mt-1">상태: {se.status}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Feedback loop */}
          <button
            onClick={() => setShowFeedbackLoop(!showFeedbackLoop)}
            className="w-full bg-rose/10 border border-rose/20 rounded-xl p-4 text-left hover:bg-rose/15 transition-all"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">🔄</span>
              <span className="text-sm font-semibold text-rose">피드백 루프</span>
            </div>
            <p className="text-xs text-slate-400">
              심각한 부작용 발견 시 Stage 2(위험 분석)로 자동 회귀하여 재분석을 수행합니다.
            </p>
            {showFeedbackLoop && (
              <div className="mt-3 p-3 rounded-lg bg-navy border border-rose/10">
                <div className="text-xs text-slate-300 space-y-1">
                  <p>⚠️ chr11:5248232 오프타겟 이벤트 감지</p>
                  <p>→ Stage 2 위험 분석 재실행 트리거</p>
                  <p>→ 해당 위치의 유전자 기능 분석 중...</p>
                  <p>→ 종양 관련 유전자 여부 확인 필요</p>
                </div>
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
