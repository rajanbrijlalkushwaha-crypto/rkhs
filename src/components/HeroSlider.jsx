import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, ShieldCheck, Gauge, FileCheck2 } from 'lucide-react'
import { heroSlides } from '../data/site'

export default function HeroSlider() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = heroSlides.length
  const [loaded, setLoaded] = useState(() => new Set([0, 1]))

  // Load only the photos for slides already seen, plus the next one.
  useEffect(() => {
    setLoaded((prev) => new Set([...prev, i, (i + 1) % n]))
  }, [i, n])

  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => setI((i + 1) % n), 6500)
    return () => clearTimeout(t)
  }, [i, paused, n])

  return (
    <section className="hero">
      <div className="hero-stage">
        {heroSlides.map((s, k) => {
          const Title = k === 0 ? 'h1' : 'h2'
          return (
            <div key={k} className={`hero-slide ${k === i ? 'active' : ''}`} aria-hidden={k !== i}>
              <div className="hero-photo">
                <div
                  className="hero-img"
                  role="img"
                  aria-label={s.kicker}
                  style={{
                    backgroundImage: loaded.has(k) ? `url(${s.image})` : undefined,
                    '--focus': s.focus,
                    '--focus-m': s.focusMobile,
                  }}
                />
              </div>
              <div className="hero-content">
                <span className="hero-kicker">{s.kicker}</span>
                <Title className="hero-title">
                  {s.title} <em>{s.accent}</em>
                </Title>
                <p>{s.text}</p>
                <div className="hero-actions">
                  <Link to="/services" className="btn btn-primary">
                    Our Services <ArrowRight size={18} />
                  </Link>
                  <Link to="/projects" className="btn btn-outline">
                    View Projects
                  </Link>
                </div>
              </div>
            </div>
          )
        })}

        <div className="hero-controls" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <button className="hero-arrow" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous slide">
            <ChevronLeft />
          </button>
          <div className="hero-dots">
            {heroSlides.map((_, k) => (
              <button key={k} className={k === i ? 'active' : ''} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} />
            ))}
          </div>
          <button className="hero-arrow" onClick={() => setI((i + 1) % n)} aria-label="Next slide">
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="hero-strip">
        <div className="container hero-strip-inner">
          <div><ShieldCheck /> <span><strong>Zero-compromise safety</strong>Relief valve on every test head</span></div>
          <div><Gauge /> <span><strong>Up to 450 bar</strong>In-house pressurisation pumps</span></div>
          <div><FileCheck2 /> <span><strong>Full test documentation</strong>Client & PMC formats</span></div>
        </div>
      </div>
    </section>
  )
}
