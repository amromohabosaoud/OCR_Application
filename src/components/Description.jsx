import '../styles/Description.css'

export default function Description() {


  const stats = [
    { value: '95.61%', label: 'Word Accuracy', sub: 'on held-out evaluation set' },
    { value: '4.39%', label: 'Character Error Rate', sub: 'primarily ambiguous shapes' },
    { value: 'CNN + BiLSTM', label: 'Architecture', sub: 'with attention + CTC decoding' },
    { value: 'Transfer', label: 'Training Strategy', sub: 'learning from vision backbones' },
  ]

  const challenges = [
    {
      title: 'Unreadable Input Handling',
      description: 'Samples labeled "UNREADABLE" can yield empty or incorrect predictions, highlighting the need for confidence thresholding and explicit rejection logic.',
    },
    {
      title: 'Visual Noise & Form Fields',
      description: 'Background text artifacts such as form labels ("PRENOM:", "NOM:") can interfere with primary handwriting extraction, requiring robust foreground segmentation.',
    },
    {
      title: 'Character Ambiguity',
      description: 'Subtle style variations — e.g. "TIFFANY" vs "TIFRANY" — account for the remaining 4.39% of errors, pointing to opportunities for attention mechanism refinement.',
    },
  ]

  return (
    <section className="description-section">
      {/* Project Summary */}
      <div className="description-header">
        <div className="section-badge">Technical Overview</div>
        <h2>End-to-End Handwritten Text Recognition</h2>
        <p className="description-intro">
          <strong>Ink to Digital Intelligence</strong> is a deep learning system that bridges the gap between
          analog handwriting and machine-readable text. The system takes raw document images as input and produces
          clean, searchable transcriptions — enabling scalable digitization of forms, historical records, and
          handwritten notes across diverse domains.
        </p>
      </div>


      {/* Performance Stats */}
      <div className="stats-section">
        <h3 className="subsection-title">Performance Metrics</h3>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-sub">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Training Approach */}
      <div className="training-section">
        <div className="training-card">
          <div className="training-content">
            <h3>Training Strategy</h3>
            <p>
              The model leverages <strong>transfer learning</strong> from pretrained vision backbones, followed by
              fine-tuning on a curated dataset of annotated handwritten document images. Data augmentation
              — including rotation, scaling, and elastic distortion — simulates diverse handwriting styles
              and improves generalization. A held-out validation set monitors for overfitting and guides
              early-stopping decisions throughout training.
            </p>
          </div>
        </div>
      </div>

      {/* Challenges */}
      <div className="challenges-section">
        <h3 className="subsection-title">Known Challenges & Limitations</h3>
        <div className="challenges-grid">
          {challenges.map((item, index) => (
            <div key={index} className="challenge-card">
              <span className="challenge-icon">{item.icon}</span>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Future Work CTA */}
      <div className="description-cta">
        <h3>Future Work</h3>
        <p>
          Next iterations will implement more aggressive spatial augmentation — elastic warping, perspective
          distortion, and randomized occlusion — alongside further refinement of the attention mechanism
          to handle stylized, degraded, or partially obscured handwriting with confidence-based rejection
          thresholds for low-quality inputs.
        </p>
      </div>
    </section>
  )
}
