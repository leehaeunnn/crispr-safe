export default function Header({ onRunDemo, running }) {
  return (
    <header className="border-b border-white/10 backdrop-blur-sm bg-navy/80 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald to-cyan flex items-center justify-center text-xl">
            🧬
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-tight leading-tight">
              CRISPR-SAFE
            </h1>
            <p className="text-xs text-slate-400 leading-tight">
              Safety Assessment & Feedback Ecosystem
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <span className="px-2 py-1 rounded bg-navy-light border border-white/10">
              CI/CD Pipeline → CRISPR Governance
            </span>
          </div>
          <button
            onClick={onRunDemo}
            disabled={running}
            className={`
              px-5 py-2.5 rounded-lg font-medium text-sm transition-all
              ${running
                ? 'bg-navy-lighter text-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-emerald to-cyan text-white hover:shadow-lg hover:shadow-emerald/25 active:scale-95'
              }
            `}
          >
            {running ? (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                파이프라인 실행 중...
              </span>
            ) : (
              '▶ 데모 실행'
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
