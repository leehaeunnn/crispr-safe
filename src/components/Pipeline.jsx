const COLOR_MAP = {
  emerald: { bg: 'bg-emerald', ring: 'ring-emerald/50', text: 'text-emerald', border: 'border-emerald/30' },
  cyan: { bg: 'bg-cyan', ring: 'ring-cyan/50', text: 'text-cyan', border: 'border-cyan/30' },
  violet: { bg: 'bg-violet', ring: 'ring-violet/50', text: 'text-violet', border: 'border-violet/30' },
  amber: { bg: 'bg-amber', ring: 'ring-amber/50', text: 'text-amber', border: 'border-amber/30' },
  rose: { bg: 'bg-rose', ring: 'ring-rose/50', text: 'text-rose', border: 'border-rose/30' },
}

export default function Pipeline({ stages, activeStage, setActiveStage, completedStages, running, currentStage }) {
  return (
    <div className="mt-8">
      {/* CI/CD analogy label */}
      <div className="text-center mb-4">
        <span className="text-xs text-slate-500 font-mono tracking-wider uppercase">
          CRISPR Governance Pipeline — analogous to CI/CD
        </span>
      </div>

      {/* Pipeline flow */}
      <div className="flex items-center justify-between gap-1 sm:gap-2 overflow-x-auto pb-2">
        {stages.map((stage, i) => {
          const colors = COLOR_MAP[stage.color]
          const isActive = activeStage === stage.id
          const isCompleted = completedStages.includes(stage.id)
          const isCurrent = running && currentStage === stage.id

          return (
            <div key={stage.id} className="flex items-center flex-1 min-w-0">
              <button
                onClick={() => setActiveStage(stage.id)}
                className={`
                  relative flex-1 min-w-[100px] p-3 sm:p-4 rounded-xl border transition-all duration-300 cursor-pointer
                  ${isActive
                    ? `border-2 ${colors.border} bg-white/5 shadow-lg`
                    : 'border-white/5 bg-navy-light/50 hover:bg-white/5 hover:border-white/10'
                  }
                  ${isCurrent ? 'animate-pulse-glow' : ''}
                `}
              >
                {/* Status indicator */}
                <div className="absolute -top-1.5 -right-1.5">
                  {isCompleted && (
                    <div className="w-5 h-5 rounded-full bg-emerald flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                  {isCurrent && !isCompleted && (
                    <div className="w-5 h-5 rounded-full bg-cyan animate-pulse flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                  )}
                </div>

                <div className="text-xl sm:text-2xl mb-1">{stage.icon}</div>
                <div className={`text-xs sm:text-sm font-semibold ${isActive ? colors.text : 'text-slate-300'} truncate`}>
                  {stage.name}
                </div>
                <div className="text-[10px] text-slate-500 truncate">{stage.sub}</div>
                <div className="mt-1.5 text-[10px] font-mono text-slate-600">
                  Stage {stage.id}/5
                </div>
              </button>

              {/* Connector arrow */}
              {i < stages.length - 1 && (
                <div className="flex-shrink-0 mx-0.5 sm:mx-1">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Progress bar */}
      <div className="mt-4 h-1.5 bg-navy-lighter rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald via-cyan to-violet rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${(Math.max(...completedStages, 0) / 5) * 100}%` }}
        />
      </div>
    </div>
  )
}
