export default function Home() {
  return (
    <main className="container">
      <div className="hero animate-in">
        <h1>🚀 MINTQ</h1>
        <p>1st Capstone Project</p>
      </div>

      <div className="features animate-in">
        <div className="feature-badge">Modern</div>
        <div className="feature-badge">Responsive</div>
        <div className="feature-badge">Beautiful</div>
        <div className="feature-badge">Fast</div>
      </div>

      <div className="cards">
        <div className="card animate-in" style={{ animationDelay: '0.1s' }}>
          <div className="icon">💡</div>
          <h2>Innovation</h2>
          <p>
            Building cutting-edge solutions with modern technologies and best practices.
            Our project showcases the latest in web development.
          </p>
        </div>

        <div className="card animate-in" style={{ animationDelay: '0.2s' }}>
          <div className="icon">🎨</div>
          <h2>Design</h2>
          <p>
            Beautiful, intuitive interfaces that provide an exceptional user experience.
            Every detail is crafted with care and attention.
          </p>
        </div>

        <div className="card animate-in" style={{ animationDelay: '0.3s' }}>
          <div className="icon">⚡</div>
          <h2>Performance</h2>
          <p>
            Lightning-fast load times and smooth interactions powered by Next.js
            and optimized code architecture.
          </p>
        </div>

        <div className="card animate-in" style={{ animationDelay: '0.4s' }}>
          <div className="icon">🔧</div>
          <h2>Development</h2>
          <p>
            Built with TypeScript, React, and Next.js for a robust and scalable
            application architecture.
          </p>
        </div>

        <div className="card animate-in" style={{ animationDelay: '0.5s' }}>
          <div className="icon">🌐</div>
          <h2>Connectivity</h2>
          <p>
            Seamless integration with modern APIs and services to provide
            real-time data and interactions.
          </p>
        </div>

        <div className="card animate-in" style={{ animationDelay: '0.6s' }}>
          <div className="icon">🎯</div>
          <h2>Goal-Oriented</h2>
          <p>
            Every feature is designed with purpose, focusing on delivering
            real value to users and stakeholders.
          </p>
        </div>
      </div>
    </main>
  )
}
