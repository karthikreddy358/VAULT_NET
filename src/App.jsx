import './App.css'

function App() {
  return (
    <div className="page">
      <header className="nav">
        <div className="nav-left">
          <div className="logo-text-main">VaultNet</div>
        </div>
        <nav className="nav-links">
          <a href="#solutions" className="nav-link active">
            Solutions
          </a>
          <a href="#process" className="nav-link">
            Process
          </a>
          <a href="#applications" className="nav-link">
            Applications
          </a>
          <a href="#contact" className="nav-link">
            Contact
          </a>
        </nav>
        <a href="#contact" className="nav-cta">
          Get in touch
        </a>
      </header>

      <section id="solutions" className="hero">
        <div>
          <div className="pill">
            <div className="pill-dot"></div>
            <span className="pill-label-strong">Risk Operations Intelligence</span>
          </div>
          <h1 className="hero-title">
            Faster Loan Decisions.
            <br />
            <span>Smarter Risk</span>
          </h1>
          <p className="hero-subtitle">
            VaultNet is a workflow optimization concept that enables early-stage risk evaluation before document
            submission, helping banks reduce loan processing time while keeping final verification unchanged.
          </p>
        </div>

        <div className="hero-right">
          <div className="metric-card">
            <div className="metric-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M12 3L5 6V11C5 15.5 8 19.7 12 21C16 19.7 19 15.5 19 11V6L12 3Z" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="12" cy="11" r="2.5" fill="currentColor" />
              </svg>
            </div>
            <div className="metric-label">Pre-Risk<br />Assessment</div>
          </div>
          <div className="metric-card">
            <div className="metric-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M4 14C4 8.5 8.5 4 14 4H20V10" stroke="currentColor" strokeWidth="1.8" />
                <path d="M20 4L12.5 11.5" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </div>
            <div className="metric-label">Faster Processing</div>
          </div>
          <div className="metric-card">
            <div className="metric-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <rect x="4" y="4" width="6" height="6" fill="currentColor" />
                <rect x="14" y="4" width="6" height="6" fill="currentColor" opacity="0.8" />
                <rect x="9" y="14" width="6" height="6" fill="currentColor" opacity="0.9" />
                <path d="M10 7H14M17 10V14M12 10V14" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="metric-label">Workflow<br />Optimization</div>
          </div>
          <div className="metric-card">
            <div className="metric-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M5 14C8 14 10 12 11.5 9C12.5 7 14.5 5 19 5" stroke="currentColor" strokeWidth="1.8" />
                <path d="M5 19C8.5 19 11 17.2 13 14.5" stroke="currentColor" strokeWidth="1.8" />
                <path d="M15 9L19 5L15 5.2" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </div>
            <div className="metric-label">No New Data<br />Required</div>
          </div>
        </div>
      </section>

      <section>
        <p className="section-label">Who we are</p>
        <h2 className="section-title">About VaultNet</h2>
        <p className="section-body">
          VaultNet is a workflow optimization concept that adds early-stage risk evaluation and structured verification
          so banks can shorten loan processing time while keeping their existing underwriting and decisioning systems in place.
        </p>
      </section>

      <section className="quote-strip">
        <p className="quote-text">
          "Loan delays are caused by <span>workflow structure</span>, not lack of data."
        </p>
      </section>

      <section>
        <h2 className="section-title">Engineered for Precision</h2>
        <div className="feature-grid">
          <article className="feature-card-compact">
            <h4>Pre-Risk Scoring Engine</h4>
            <p>Determine flow priority and route confidence before manual handling begins.</p>
          </article>
          <article className="feature-card-compact">
            <h4>Data Processing Layer</h4>
            <p>Unify system events and banking records to keep verification synchronized.</p>
          </article>
          <article className="feature-card-compact">
            <h4>Risk Document Verification</h4>
            <p>Surface document gaps and audit findings at each path transition.</p>
          </article>
          <article className="feature-card-compact">
            <h4>Delay Identification</h4>
            <p>Identify likely bottlenecks early in the workflow so teams can address them before they slow decisions.</p>
          </article>
          <article className="feature-card-compact">
            <h4>Pipeline Prioritization Matrix</h4>
            <p>Balance queue pressure and resource availability by verified complexity.</p>
          </article>
          <article className="feature-card-compact">
            <h4>Legacy to Impact</h4>
            <p>Bridge old decisioning systems with measurable workflow outcomes.</p>
          </article>
        </div>
      </section>

      <section id="process">
        <h2 className="section-title center">Process Evolution</h2>
        <div className="process-grid">
          <article className="process-card legacy">
            <h3 className="process-title">Traditional Process</h3>
            <div className="flow-stack">
              <div className="flow-step">
                <span className="step-badge">1</span>
                <div className="flow-box">Documents Submission</div>
              </div>
              <div className="flow-arrow">↓</div>
              <div className="flow-step">
                <span className="step-badge">2</span>
                <div className="flow-box">Manual Verification</div>
              </div>
              <div className="flow-arrow">↓</div>
              <div className="flow-step">
                <span className="step-badge">3</span>
                <div className="flow-box">Risk Assessment</div>
              </div>
              <div className="flow-arrow">↓</div>
              <div className="flow-step">
                <span className="step-badge">4</span>
                <div className="flow-box">Final Decision</div>
              </div>
            </div>
            <p className="process-foot danger">Sequential, slower (3-10+ days)</p>
          </article>

          <article className="process-card highlight optimized">
            <span className="optimized-badge">OPTIMIZED</span>
            <h3 className="process-title">VaultNet Process</h3>
            <div className="flow-stack">
              <div className="flow-step">
                <span className="step-badge accent">1</span>
                <div className="flow-box">Pre-Risk Evaluation (60-70%)</div>
              </div>
              <div className="flow-arrow">↓</div>
              <div className="flow-split">
                <div className="flow-box split">Application Submission</div>
                <div className="flow-box split">Document Submission</div>
              </div>
              <div className="flow-arrow">↓</div>
              <div className="flow-step">
                <span className="step-badge accent">2</span>
                <div className="flow-box">Fast Verification (30-40%)</div>
              </div>
              <div className="flow-arrow">↓</div>
              <div className="flow-step">
                <span className="step-badge accent">3</span>
                <div className="flow-box">Accelerated Final Decision</div>
              </div>
            </div>
            <p className="process-foot success">Parallel, faster (hours to 1-2 days)</p>
          </article>
        </div>
      </section>

      <section id="applications">
        <h2 className="section-title">Applications</h2>
        <div className="tag-row">
          <span className="tag">Retail Banking</span>
          <span className="tag">Personal Loan Ops</span>
          <span className="tag">MSME Lending</span>
          <span className="tag">Regulatory Compliance</span>
          <span className="tag">Risk Operations</span>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <h2 className="section-title">Get in Touch</h2>
        <p className="contact-intro">Have questions about VaultNet? We'd love to hear from you.</p>

        <div className="contact-grid-custom">
          <div className="contact-card">
            <h3>Contact Information</h3>
            <p className="contact-label">Email</p>
            <a className="contact-link" href="mailto:karthikreddy7818@gmail.com">
              karthikreddy7818@gmail.com
            </a>
            <p className="contact-label">Phone</p>
            <a className="contact-link" href="tel:+919945981348">
              +91 9945981348
            </a>
          </div>

          <div className="contact-card">
            <h3>Connect with us</h3>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/n-karthik-reddy-289106331/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="https://github.com/karthikreddy358" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>© 2026 VaultNet. All rights reserved.</span>
      </footer>
    </div>
  )
}

export default App
