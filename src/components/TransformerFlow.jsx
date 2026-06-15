import '../styles/TransformerFlow.css'

export default function TransformerFlow() {
  const stages = [
    {
      step: 1,
      title: 'Input',
      description: 'Upload handwritten document image',
      details: 'JPEG, PDF formats supported'
    },
    {
      step: 2,
      title: 'Preprocessing',
      description: 'Image normalization & enhancement',
      details: 'Resize, Denoise, Contrast optimization'
    },
    {
      step: 3,
      title: 'Feature Extraction',
      description: 'CNN-based visual feature extraction',
      details: 'Spatial and contextual features'
    },
    {
      step: 4,
      title: 'Transformer Encoding',
      description: 'Multi-head attention mechanism',
      details: 'Self-attention for context understanding'
    },
    {
      step: 5,
      title: 'Decoding',
      description: 'Sequence-to-sequence generation',
      details: 'Character-level prediction'
    },
    {
      step: 6,
      title: 'Output',
      description: 'High-accuracy text recognition',
      details: 'JSON, TXT, PDF export formats'
    }
  ]

  return (
    <section className="transformer-flow-section">
      <div className="flow-header">
        <h2>Transformer Pipeline Architecture</h2>
        <p>How our deep learning model processes handwritten text</p>
      </div>

      <div className="flow-container">
        <div className="flow-diagram">
          {stages.map((stage, index) => (
            <div key={index} className="flow-item">
              <div className="flow-card">
                {/* <div className="card-icon">{stage.icon}</div> */}
                <h3>{stage.title}</h3>
                <p className="card-description">{stage.description}</p>
                <p className="card-details">{stage.details}</p>
              </div>
              {index < stages.length - 1 && (
                <div className="flow-arrow">
                  <svg viewBox="0 0 48 24" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <marker
                        id={`flow-arr-${index}`}
                        markerWidth="8"
                        markerHeight="8"
                        refX="7"
                        refY="3"
                        orient="auto"
                      >
                        <polygon points="0 0, 8 3, 0 6" fill="currentColor" />
                      </marker>
                    </defs>
                    <line
                      x1="2"
                      y1="12"
                      x2="44"
                      y2="12"
                      stroke="currentColor"
                      strokeWidth="2"
                      markerEnd={`url(#flow-arr-${index})`}
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flow-stats">
        <div className="stat-box">
          <h4>99.2%</h4>
          <p>Accuracy Rate</p>
        </div>
        <div className="stat-box">
          <h4>&lt;500ms</h4>
          <p>Processing Time</p>
        </div>
        <div className="stat-box">
          <h4>50+</h4>
          <p>Languages</p>
        </div>
        <div className="stat-box">
          <h4>Enterprise</h4>
          <p>Grade Security</p>
        </div>
      </div>
    </section>
  )
}
