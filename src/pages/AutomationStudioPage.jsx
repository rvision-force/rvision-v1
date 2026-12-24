import { useState } from 'react'
import { AUTOMATION_WORKFLOWS } from '../config/content'

export default function AutomationStudioPage() {
  const [activeWorkflowId, setActiveWorkflowId] = useState(AUTOMATION_WORKFLOWS[0].id)
  const activeWorkflow = AUTOMATION_WORKFLOWS.find((w) => w.id === activeWorkflowId) || AUTOMATION_WORKFLOWS[0]
  return (
    <>
        <section id="automation" className="rv-section rv-section-tinted">
          <div className="container">
            <div className="rv-section-head">
              <span className="rv-section-eyebrow">AUTOMATION STUDIO</span>
              <h2>Tools That Automate Your Daily Tasks</h2>
              <p>
                Explore how Rvision replaces manual copy-pasting and repetitive
                operations with reliable, automated workflows.
              </p>
            </div>

            <div className="rv-automation-tabs" role="tablist">
              {AUTOMATION_WORKFLOWS.map((wf) => (
                <button
                  key={wf.id}
                  type="button"
                  role="tab"
                  aria-selected={activeWorkflow.id === wf.id}
                  className={`rv-tab-btn ${
                    activeWorkflow.id === wf.id ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveWorkflowId(wf.id)}
                >
                  {wf.label}
                </button>
              ))}
            </div>

            <div key={activeWorkflow.id} className="rv-automation-panel" role="tabpanel">
              <div className="rv-auto-info">
                <span className="rv-auto-badge">{activeWorkflow.badge}</span>
                <h3>{activeWorkflow.title}</h3>
                <p>{activeWorkflow.description}</p>

                <div className="rv-auto-metrics">
                  {activeWorkflow.metrics.map((metric) => (
                    <div key={metric.label} className="rv-metric-box">
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rv-auto-steps-card">
                <div className="rv-auto-steps-title">Automated Flow</div>
                <div className="rv-auto-flow">
                  {activeWorkflow.steps.map((step, idx) => (
                    <div key={step} className="rv-flow-node">
                      <span className="rv-flow-num">0{idx + 1}</span>
                      <span className="rv-flow-text">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
    </>
  )
}
