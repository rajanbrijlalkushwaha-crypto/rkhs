import { useEffect, useState } from 'react'
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react'
import banner from '../assets/gallery/11-pump-unit-wide.jpg'
import { PageHero, Reveal, SectionTitle, CtaBand } from '../components/ui'
import { photos } from '../data/photos'

export default function Gallery() {
  const [index, setIndex] = useState(null)
  const isOpen = index !== null
  const step = (d) => setIndex((i) => (i + d + photos.length) % photos.length)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <>
      <PageHero title="Gallery" crumb="Gallery" image={banner} focus="50% 45%" />

      <section className="section">
        <div className="container">
          <SectionTitle center kicker="On Site" title="Our work in photos" />

          {photos.length === 0 ? (
            <div className="gallery-empty">
              <Camera />
              <h3>Photos coming soon</h3>
              <p>We are adding photos from our project sites.</p>
            </div>
          ) : (
            <div className="photo-wrap"><div className="photo-grid">
              {photos.map((p, k) => (
                <Reveal key={p.name} delay={(k % 4) * 80} className={p.wide ? 'wide' : ''}>
                  <button className="photo-item" onClick={() => setIndex(k)} aria-label={`Open ${p.caption || `photo ${k + 1}`}`}>
                    <img src={p.src} alt={p.caption || `RK Hydrotesting site photo ${k + 1}`} loading="lazy" />
                    {p.caption && <span>{p.caption}</span>}
                  </button>
                </Reveal>
              ))}
            </div></div>
          )}
        </div>
      </section>

      {isOpen && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setIndex(null)}>
          <button className="lb-btn lb-close" onClick={() => setIndex(null)} aria-label="Close" autoFocus>
            <X />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={photos[index].src} alt={photos[index].caption || `RK Hydrotesting site photo ${index + 1}`} />
            <figcaption>
              {photos[index].caption && <span>{photos[index].caption}</span>}
              <small>{index + 1} / {photos.length}</small>
            </figcaption>
          </figure>
          {photos.length > 1 && (
            <>
              <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous photo">
                <ChevronLeft />
              </button>
              <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next photo">
                <ChevronRight />
              </button>
            </>
          )}
        </div>
      )}

      <CtaBand />
    </>
  )
}
