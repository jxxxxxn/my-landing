import { useEffect, useState } from 'react'
import './App.css'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label={content.brand}>
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span>{content.brand}</span>
    </a>
  )
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function Itinerary({ title, items, compact = false }) {
  return (
    <div className={`itinerary${compact ? ' itinerary-compact' : ''}`}>
      <h3>{title}</h3>
      <ol>
        {items.map((item) => (
          <li className={item.state === 'current' ? 'is-current' : ''} key={`${item.time}-${item.place}`}>
            <time>{item.time}</time>
            <span className="timeline-dot" aria-hidden="true" />
            <div className="itinerary-copy">
              <strong>{item.place}</strong>
              <span>{item.detail}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function HeroPreview() {
  const { hero } = content

  return (
    <div className="hero-preview" aria-label={hero.previewLabel}>
      <div className="preview-topbar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{hero.mapLabel}</span>
        <span className="preview-avatar" aria-hidden="true">W</span>
      </div>
      <div className="hero-preview-content">
        <div className="map-panel hero-map">
          <div className="map-grid" aria-hidden="true" />
          <svg className="map-route" viewBox="0 0 360 270" role="presentation" aria-hidden="true">
            <path d="M56 207 C 89 177, 111 183, 142 145 S 194 117, 220 90 S 274 98, 307 48" />
          </svg>
          <span className="map-pin pin-one" aria-hidden="true"><i /></span>
          <span className="map-pin pin-two" aria-hidden="true"><i /></span>
          <div className="map-place-card">
            <span className="place-icon" aria-hidden="true">⌖</span>
            <span><strong>{hero.mapPlace}</strong><small>{hero.mapDetail}</small></span>
          </div>
        </div>
        <Itinerary title={hero.itineraryTitle} items={hero.itinerary} compact />
      </div>
    </div>
  )
}

function AppPreview() {
  const { preview } = content

  return (
    <div className="product-preview" aria-label={preview.mapLabel}>
      <div className="product-sidebar">
        <BrandMark />
        <p className="sidebar-date">{preview.itineraryTitle}</p>
        <Itinerary title={preview.itineraryHeading} items={preview.itinerary} compact />
      </div>
      <div className="map-panel product-map">
        <div className="map-grid" aria-hidden="true" />
        <svg className="map-route" viewBox="0 0 620 440" role="presentation" aria-hidden="true">
          <path d="M100 332 C 176 289, 179 226, 267 234 S 358 172, 419 182 S 486 129, 532 89" />
        </svg>
        <span className="map-pin product-pin-one" aria-hidden="true"><i /></span>
        <span className="map-pin product-pin-two" aria-hidden="true"><i /></span>
        <span className="map-pin product-pin-three" aria-hidden="true"><i /></span>
        {preview.places.map((place, index) => (
          <span className={`map-label map-label-${index + 1}`} key={place}>{place}</span>
        ))}
        <div className="map-current">
          <span className="current-indicator" />
          <span><small>{preview.nowLabel}</small><strong>{preview.places[0]}</strong></span>
          <span className="current-arrow" aria-hidden="true">↗</span>
        </div>
      </div>
    </div>
  )
}

function App() {
  const { hero, problem, solution, faq, preview, footer, navigation } = content
  const [isDark, setIsDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)

  useEffect(() => {
    document.title = content.pageTitle
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', content.pageDescription)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  }, [isDark])

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <nav aria-label={content.navigationLabel}>
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`}>{item.label}</a>
            ))}
          </nav>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setIsDark((current) => !current)}
            aria-label={isDark ? content.theme.switchToLight : content.theme.switchToDark}
            title={isDark ? content.theme.switchToLight : content.theme.switchToDark}
          >
            <span aria-hidden="true">{isDark ? '☀' : '☾'}</span>
          </button>
          <a className="header-cta" href="#waitlist">{hero.action}<span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" />{hero.eyebrow}</p>
              <h1>{hero.title}</h1>
              <p className="hero-description">{hero.description}</p>
              <a className="primary-button" href="#waitlist">{hero.action}<span aria-hidden="true">→</span></a>
              <div className="hero-proof">
                <span className="proof-avatar" aria-hidden="true">W</span>
                <span className="proof-avatar proof-avatar-second" aria-hidden="true">✦</span>
                <p>{hero.proof} <strong>{hero.proofEmphasis}</strong></p>
              </div>
            </div>
            <HeroPreview />
          </div>
          <a className="scroll-cue" href="#problem"><span aria-hidden="true" />{hero.scrollCue}</a>
        </section>

        <section className="problem-section section-pad" id="problem">
          <SectionHeading eyebrow={problem.eyebrow} title={problem.title} description={problem.description} />
          <ul className="problem-list">
            {problem.points.map((point, index) => (
              <li key={point}>
                <span className="problem-number">0{index + 1}</span>
                <span>{point}</span>
                <span className="problem-cross" aria-hidden="true">×</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="solution-section section-pad" id="solution">
          <SectionHeading eyebrow={solution.eyebrow} title={solution.title} />
          <div className="solution-cards">
            {solution.cards.map((card) => (
              <article className="solution-card" key={card.number}>
                <div className="card-heading">
                  <span className="card-icon" aria-hidden="true">
                    {card.icon === 'map' ? '⌖' : '◷'}
                  </span>
                  <span className="card-number">{card.number}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
          <div className="faq-list">
            {faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}<span aria-hidden="true" /></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="preview-section section-pad" id="preview">
          <SectionHeading eyebrow={preview.eyebrow} title={preview.title} description={preview.description} />
          <AppPreview />
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <BrandMark />
        <p>{footer}</p>
        <a href="#home">{content.backToTop} <span aria-hidden="true">↑</span></a>
      </footer>
    </>
  )
}

export default App
