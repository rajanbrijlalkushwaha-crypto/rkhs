import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, ShieldCheck, Target, Wrench, FileText } from 'lucide-react'
import ProjectTable from '../components/ProjectTable'
import HeroSlider from '../components/HeroSlider'
import { Reveal, Counter, SectionTitle, CtaBand } from '../components/ui'
import { stats, services, process, projectsByYear, clients, values, equipment, homePhotos } from '../data/site'
import { photos } from '../data/photos'
import pigLoading from '../assets/gallery/09-pig-loading-wide.jpg'
import flangeTorque from '../assets/gallery/07-flange-torque-wide.jpg'
import pumpUnit from '../assets/gallery/15-pump-unit-2-wide.jpg'

const featured = homePhotos.map((n) => photos.find((p) => p.name === n)).filter(Boolean)

const valueIcons = [ShieldCheck, Target, Wrench, FileText]

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* About */}
      <section className="section about-split">
        <div className="container split">
          <Reveal className="img-stack">
            <img className="img-main" src={pigLoading} alt="Crew loading a pig into the line" />
            <img className="img-float" src={flangeTorque} alt="Tightening a blind flange" />
            <div className="exp-badge">
              <strong>36"</strong>
              <span>Largest line<br />tested</span>
            </div>
          </Reveal>
          <div>
            <SectionTitle
              kicker="Who We Are"
              title="Hydrotesting specialists for India's oil & gas pipelines"
            />
            <Reveal delay={100}>
              <p className="lead">
                RK Hydrotesting Service is a dedicated hydrotesting contractor for cross-country oil & gas pipelines,
                RLNG lines, slurry lines and city gas distribution networks.
              </p>
              <p>
                Every pipeline must be proven before it goes into service. We work alongside EPC contractors and PMCs to
                plan, execute and document each test section safely and to the correct code — and we hand over complete,
                accurate records to every party that needs them.
              </p>
              <ul className="check-list">
                <li><CheckCircle2 /> Cleaning, gauging, hydrotesting, dewatering & swabbing</li>
                <li><CheckCircle2 /> Certified gauges, relief valves & dead-weight testers</li>
                <li><CheckCircle2 /> Own fleet of pumps, compressors & DG sets</li>
                <li><CheckCircle2 /> Worked on GAIL, BPCL, IOCL & NMDC projects</li>
              </ul>
              <Link to="/about" className="btn btn-dark">
                More About Us <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-band">
        <div className="container stats-grid">
          {stats.map((s, k) => (
            <Reveal key={s.label} delay={k * 100} className="stat">
              <strong>
                <Counter value={s.value} suffix={s.suffix} />
              </strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="section bg-soft">
        <div className="container">
          <div className="title-row">
            <SectionTitle kicker="What We Do" title="End-to-end pipeline testing services" />
            <Reveal>
              <Link to="/services" className="link-arrow">
                All Services <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>
          <div className="service-grid">
            {services.map((s, k) => (
              <Reveal key={s.id} delay={(k % 3) * 100}>
                <Link to={`/services#${s.id}`} className="service-card">
                  <div className="service-img" style={{ backgroundImage: `url(${s.image})` }} />
                  <div className="service-body">
                    <span className="service-num">{String(k + 1).padStart(2, '0')}</span>
                    <h3>{s.title}</h3>
                    <p>{s.short}</p>
                    <span className="link-arrow small">
                      Learn more <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section process-section">
        <div className="container">
          <SectionTitle
            light
            center
            kicker="How We Work"
            title="From first pig run to signed test certificate"
            text="A proven six-step method that keeps your spread moving and your client satisfied."
          />
          <div className="process-grid">
            {process.map((p, k) => (
              <Reveal key={p.step} delay={k * 90} className="process-card">
                <span className="process-step">{p.step}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment teaser */}
      <section className="section">
        <div className="container split reverse">
          <div>
            <SectionTitle
              kicker="Our Strength"
              title="Our own equipment. Our own crew."
              text="No waiting on hired machines. Our fleet is maintained in-house and mobilised with trained operators."
            />
            <Reveal delay={100} className="equip-mini">
              {equipment.slice(0, 8).map((e, k) => (
                <div key={k}>
                  <strong>{String(e.qty).padStart(2, '0')}</strong>
                  <span>
                    {e.name}
                    <small>{e.spec}</small>
                  </span>
                </div>
              ))}
            </Reveal>
            <Reveal delay={200}>
              <Link to="/about#equipment" className="btn btn-dark">
                Full Equipment List <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>
          <Reveal className="img-tall img-landscape">
            <img src={pumpUnit} alt="Diesel-driven pump unit" />
            <div className="img-tag">
              <span>41</span> skilled field staff
            </div>
          </Reveal>
        </div>
      </section>

      {/* Projects */}
      <section className="section bg-soft">
        <div className="container">
          <div className="title-row">
            <SectionTitle kicker="Track Record" title="Recent pipeline projects" />
            <Reveal>
              <Link to="/projects" className="link-arrow">
                All Projects <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>
          <ProjectTable items={projectsByYear.slice(0, 5)} />
        </div>
      </section>

      {/* Client logos */}
      <section className="clients">
        <div className="container">
          <SectionTitle center kicker="Our Clients" title="Trusted on projects for" />
        </div>
        <div className="marquee">
          <ul className="marquee-track">
            {[...clients, ...clients, ...clients, ...clients].map((c, k) => (
              <li key={k} className="client-card" aria-hidden={k >= clients.length}>
                <img src={c.logo} alt={c.name} className={`${c.round ? 'round' : ''} ${c.wide ? 'wide' : ''}`} loading="lazy" />
                <span className="client-name">{c.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why us */}
      <section className="section">
        <div className="container">
          <SectionTitle center kicker="Why RK Hydrotesting" title="Why EPC contractors call us first" />
          <div className="values-grid">
            {values.map((v, k) => {
              const Icon = valueIcons[k]
              return (
                <Reveal key={v.title} delay={k * 100} className="value-card">
                  <div className="value-icon"><Icon /></div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section bg-soft">
        <div className="container">
          <div className="title-row">
            <SectionTitle kicker="On Site" title="Our hydrotesting team at work" />
            <Reveal>
              <Link to="/gallery" className="link-arrow">
                View Gallery <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>
          <div className="photo-wrap"><div className="photo-grid">
            {featured.map((p, k) => (
              <Reveal key={p.name} delay={(k % 4) * 80} className={p.wide ? 'wide' : ''}>
                <Link to="/gallery" className="photo-item">
                  <img src={p.src} alt={p.caption || 'RK Hydrotesting site photo'} loading="lazy" />
                  {p.caption && <span>{p.caption}</span>}
                </Link>
              </Reveal>
            ))}
          </div></div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
