import { useState, useCallback } from 'react'
import Header from './components/Header'
import Pipeline from './components/Pipeline'
import Stage1Design from './components/Stage1Design'
import Stage2Risk from './components/Stage2Risk'
import Stage3Verification from './components/Stage3Verification'
import Stage4Monitoring from './components/Stage4Monitoring'
import Stage5Governance from './components/Stage5Governance'
import DNAHelix from './components/DNAHelix'

const STAGES = [
  { id: 1, name: '편집 설계', sub: 'Design Phase', icon: '🧬', color: 'emerald' },
  { id: 2, name: '위험 분석', sub: 'Risk Analysis', icon: '🔍', color: 'cyan' },
  { id: 3, name: '안전성 검증', sub: 'Multi-Layer Testing', icon: '🛡️', color: 'violet' },
  { id: 4, name: '모니터링', sub: 'Continuous Monitoring', icon: '📊', color: 'amber' },
  { id: 5, name: '거버넌스 통합', sub: 'Governance', icon: '⚖️', color: 'rose' },
]

const DEMO_GRNA = {
  targetGene: 'HBB (β-globin)',
  disease: '겸상 적혈구 빈혈증 (Sickle Cell Disease)',
  grnaSequence: 'GTAACGGCAGACTTCTCCTC',
  pamSequence: 'AGG',
  casType: 'Cas9',
}

export default function App() {
  const [activeStage, setActiveStage] = useState(1)
  const [formData, setFormData] = useState({
    targetGene: '',
    disease: '',
    grnaSequence: '',
    pamSequence: 'NGG',
    casType: 'Cas9',
  })
  const [pipelineState, setPipelineState] = useState({
    completedStages: [],
    currentStage: 1,
    running: false,
    riskScores: null,
    verificationResults: null,
    monitoringData: null,
    governanceScores: null,
  })

  const runDemo = useCallback(() => {
    setFormData(DEMO_GRNA)
    setPipelineState(prev => ({ ...prev, running: true, currentStage: 1, completedStages: [] }))

    const stageUpdates = [
      { stage: 1 },
      {
        stage: 2,
        extra: {
          riskScores: {
            offTarget: 12, mosaicism: 8, ecosystem: 3, generational: 5, overall: 28,
          },
        },
      },
      {
        stage: 3,
        extra: {
          verificationResults: {
            technical: { passed: true, score: 94 },
            institutional: { passed: true, score: 87 },
            ethical: { passed: true, score: 91 },
          },
        },
      },
      {
        stage: 4,
        extra: { monitoringData: generateMonitoringData() },
      },
      {
        stage: 5,
        extra: {
          governanceScores: { science: 92, society: 78, ethics: 85, policy: 88 },
          running: false,
          completedStages: [1, 2, 3, 4, 5],
        },
      },
    ]

    stageUpdates.forEach(({ stage, extra }, i) => {
      setTimeout(() => {
        setActiveStage(stage)
        setPipelineState(prev => ({
          ...prev,
          currentStage: stage,
          completedStages: stageUpdates.slice(0, i).map(s => s.stage),
          ...extra,
        }))
      }, i * 2500)
    })
  }, [])

  const stageComponents = {
    1: <Stage1Design formData={formData} setFormData={setFormData} />,
    2: <Stage2Risk riskScores={pipelineState.riskScores} grna={formData.grnaSequence} />,
    3: <Stage3Verification results={pipelineState.verificationResults} />,
    4: <Stage4Monitoring data={pipelineState.monitoringData} />,
    5: <Stage5Governance scores={pipelineState.governanceScores} />,
  }

  return (
    <div className="min-h-screen bg-navy relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-15">
        <DNAHelix />
      </div>
      <div className="relative z-10">
        <Header onRunDemo={runDemo} running={pipelineState.running} />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <Pipeline
            stages={STAGES}
            activeStage={activeStage}
            setActiveStage={setActiveStage}
            completedStages={pipelineState.completedStages}
            running={pipelineState.running}
            currentStage={pipelineState.currentStage}
          />
          <div className="mt-8 animate-slide-in" key={activeStage}>
            {stageComponents[activeStage]}
          </div>
        </main>
      </div>
    </div>
  )
}

function generateMonitoringData() {
  const data = []
  for (let i = 0; i < 24; i++) {
    data.push({
      month: `${i + 1}개월`,
      editEfficiency: Math.max(85, 98 - Math.random() * 5 - i * 0.3),
      offTargetEvents: Math.floor(Math.random() * 3),
      immuneResponse: Math.max(0, 15 - i * 0.5 + Math.random() * 5),
      cellViability: Math.max(90, 99 - Math.random() * 3 - i * 0.2),
    })
  }
  return data
}
