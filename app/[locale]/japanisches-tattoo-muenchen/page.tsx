/**
 * JAPANISCHES TATTOO MÜNCHEN — Style landing page
 * Target keyword: "japanisches tattoo münchen" + "irezumi münchen"
 * Design: Figma spec — dark photo hero, merged works section, stacked price cards, 2-col FAQ
 */
import type { Metadata } from 'next'
import Image from 'next/image'
import { WorksHeroVideo } from '@/components/graphic/WorksHeroVideo'
import { Link } from '@/i18n/navigation'
import { buildMetadata } from '@/lib/seo'
import { getTranslations } from 'next-intl/server'
import { serviceSchema, breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import { GHeader } from '@/components/graphic/GHeader'
import { GFooter } from '@/components/graphic/GFooter'
import { GWorkImage } from '@/components/graphic/GWorkImage'
import seigaiha from '@/components/graphic/Seigaiha.module.css'

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> }
): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'japanisch' })
  return buildMetadata({ title: t('meta.title'), description: t('meta.description'), path: '/japanisches-tattoo-muenchen', locale, hreflang: false })
}

export default async function JapanischesTattooMuenchen({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'japanisch' })
  const faqItems = t.raw('faq.items') as Array<{ q: string; a: string }>
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(
        serviceSchema({ name: 'Japanischer Tätowierer München — KishaTattoo', description: 'Japanischer Tätowierer in München — Traditional Japanese Tattoo, Irezumi, Koi, Drachen, Oni, Sleeve, Backpiece.', url: '/japanisches-tattoo-muenchen', locale })
      )}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(
        breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Japanisches Tattoo München', url: '/japanisches-tattoo-muenchen' }], locale)
      )}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(
        faqSchema(faqItems.map((f) => ({ question: f.q, answer: f.a })))
      )}} />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        data-nav-dark
        aria-label="Japanisches Tattoo München — KishaTattoo"
        style={{ position: 'relative', height: '100svh', minHeight: '680px', background: '#0D0D0D', overflow: 'hidden' }}
      >
        <WorksHeroVideo />
        <div aria-hidden="true" className="g-japan-hero-overlay" style={{ position: 'absolute', inset: 0, background: 'rgba(13,13,13,0.45)', zIndex: 1 }} />
        <style>{`@media (max-width: 768px) { .g-japan-hero-overlay { background: rgba(13,13,13,0.6) !important; } }`}</style>

        <GHeader theme="dark" />

        <h1 style={{
          position: 'absolute', top: '72px', left: 'var(--g-pad)',
          width: 'clamp(22rem, 50vw, 720px)',
          fontSize: 'var(--g-xl)', lineHeight: 'var(--g-lh-xl)',
          color: '#F2F2F2', zIndex: 2,
        }}>
          {t('hero.h1')}
        </h1>

        <p style={{
          position: 'absolute', left: 'var(--g-pad)',
          bottom: 'clamp(90px, 13.3vh, 145px)',
          width: 'clamp(18rem, 28vw, 480px)',
          fontSize: 'var(--g-bm)', lineHeight: 'var(--g-lh-bm)',
          color: '#F2F2F2', zIndex: 2,
        }}>
          {t('hero.sub')}
        </p>

        <Link href="/booking" style={{
          position: 'absolute', bottom: 'clamp(12px, 1.85vh, 20px)',
          left: 'var(--g-pad)', right: 'var(--g-pad)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '16px 12px',
          background: '#F2F2F2', color: '#0D0D0D',
          fontSize: 'var(--g-bm)', fontWeight: 500, textDecoration: 'none',
          zIndex: 2,
        }}>
          {t('cta.button')}
        </Link>
      </section>

      {/* ── WORKS SECTION ─────────────────────────────────────────────────── */}
      <section
        aria-labelledby="jp-works-heading"
        style={{ background: '#F2F2F2', paddingTop: 'clamp(2rem, calc(20px + 4.167vw), 6.25rem)' }}
      >
        <div className="g-container">
          <div style={{ borderBottom: '2px solid #0D0D0D', paddingBottom: '1.25rem', marginBottom: 'clamp(1.5rem, 2.5vw, 3rem)' }}>
            <h2 id="jp-works-heading" style={{ fontSize: 'var(--g-l)', lineHeight: 'var(--g-lh-l)', color: '#0D0D0D' }}>
              {t('intro.heading')}
            </h2>
          </div>
          <div className="g-intro-cols" style={{
            display: 'flex', justifyContent: 'flex-end',
            gap: 'clamp(2rem, calc(20px + 4.167vw), 6.25rem)',
            marginBottom: 'clamp(1.5rem, 2.5vw, 3rem)',
          }}>
            <p style={{ fontSize: 'var(--g-bm)', lineHeight: 'var(--g-lh-bm)', color: '#0D0D0D', width: 'clamp(16rem, 23.3vw, 448px)', flexShrink: 0 }}>
              {t('intro.body1')}
            </p>
            <p style={{ fontSize: 'var(--g-bm)', lineHeight: 'var(--g-lh-bm)', color: '#0D0D0D', width: 'clamp(16rem, 23.3vw, 448px)', flexShrink: 0 }}>
              {t('intro.body2')}
            </p>
          </div>
        </div>

        <div style={{ paddingLeft: 'var(--g-pad)', paddingRight: 'var(--g-pad)' }}>
          <div className="g-gallery-loc-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <GWorkImage
                src="/images/work/4x4-japan-fox-tattoo-graphic.jpg"
                alt="Japanisches Fuchs Tattoo München — Irezumi KishaTattoo"
                sizes="(max-width: 767px) 100vw, 50vw"
                tags={['Irezumi', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 960px)' }}
              />
            <div className="g-gallery-loc-right" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: '16px', height: 'clamp(720px, 50vw, 960px)' }}>
              <GWorkImage src="/images/work/4x4-rabbit-tattoo-graphic.jpg" alt="Japanisches Hase Tattoo München — KishaTattoo" sizes="25vw" tags={['Irezumi', 'Kisha']} style={{ height: '100%' }} />
              <GWorkImage src="/images/home/works-01-blackwork-fullbody.jpg" alt="Japanisches Irezumi Fullbody Tattoo München — KishaTattoo" sizes="25vw" tags={['Irezumi', 'Kisha']} style={{ height: '100%', objectPosition: 'center 30%' }} />
              <GWorkImage src="/images/work/4x4-bugs-tattoo-graphic.jpg" alt="Japanisches Insekten Tattoo München — KishaTattoo" sizes="25vw" tags={['Irezumi', 'Kisha']} style={{ height: '100%' }} />
              <GWorkImage src="/images/work/4x4-sakura-tattoo.jpg" alt="Sakura Kirschblüten Tattoo München — KishaTattoo" sizes="25vw" tags={['Irezumi', 'Kisha']} style={{ height: '100%' }} />
            </div>
          </div>

          {/* Additional Japanese works — 2 col */}
          {/* Hochformat sleeves — 3 col keeps them close to their own ratio */}
          <div className="g-works-row9" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginTop: '16px' }}>
            <GWorkImage
              src="/images/work/japanisches-tempel-lotus-tattoo-unterarm.jpg"
              alt="Japanisches Tempel Lotus Tattoo Unterarm München — KishaTattoo Irezumi"
              sizes="(max-width: 767px) 100vw, 33vw"
              tags={['Irezumi', 'München', 'Kisha']}
              style={{ height: 'clamp(720px, 50vw, 820px)' }}
            />
            <GWorkImage
              src="/images/work/koi-lotus-tattoo-unterarm.jpg"
              alt="Japanisches Koi Lotus Tattoo Unterarm München — KishaTattoo Irezumi"
              sizes="(max-width: 767px) 100vw, 33vw"
              tags={['Irezumi', 'München', 'Kisha']}
              style={{ height: 'clamp(720px, 50vw, 820px)' }}
            />
            <GWorkImage
              src="/images/home/works-03-flower-japanese.jpg"
              alt="Japanisches Blumen Sleeve Tattoo München — KishaTattoo Irezumi"
              sizes="(max-width: 767px) 100vw, 33vw"
              tags={['Irezumi', 'München', 'Kisha']}
              style={{ height: 'clamp(720px, 50vw, 820px)' }}
            />
          </div>

          {/* Kitsune chest piece: the whole piece full width, then two details. Landscape 3:2. */}
          <GWorkImage
            src="/images/work/kitsune-fuechse-tattoo-brust.jpg"
            alt="Japanisches Kitsune Tattoo Brust mit zwei Füchsen und Fuchsmasken München — KishaTattoo Irezumi"
            sizes="100vw"
            quality={90}
            tags={['Irezumi', 'München', 'Kisha']}
            className="g-works-row2"
            style={{ height: 'clamp(432px, 39.6vw, 672px)', marginTop: '16px' }}
          />
          <div className="g-gallery-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
            <GWorkImage
              src="/images/work/kitsune-fuchsmaske-tattoo-schluesselbein.jpg"
              alt="Kitsune Fuchs mit Fuchsmaske Tattoo Schlüsselbein München — KishaTattoo Irezumi"
              sizes="(max-width: 767px) 100vw, 50vw"
              quality={90}
              tags={['Irezumi', 'München', 'Kisha']}
              style={{ height: 'clamp(480px, calc(8px + 32vw), 720px)' }}
            />
            <GWorkImage
              src="/images/work/kitsune-fuchs-tattoo-schulter.jpg"
              alt="Kitsune Fuchs Tattoo Schulter München — KishaTattoo Irezumi"
              sizes="(max-width: 767px) 100vw, 50vw"
              quality={90}
              tags={['Irezumi', 'München', 'Kisha']}
              style={{ height: 'clamp(480px, calc(8px + 32vw), 720px)' }}
            />
          </div>

          <div className="g-gallery-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
            <GWorkImage
              src="/images/home/works-04-god-japanese.jpg"
              alt="Japanisches Foo Dog Sleeve Tattoo München — KishaTattoo Irezumi"
              sizes="(max-width: 767px) 100vw, 50vw"
              tags={['Irezumi', 'München', 'Kisha']}
              style={{ height: 'clamp(480px, calc(8px + 32vw), 720px)', objectPosition: 'center 20%' }}
            />
            <GWorkImage
              src="/images/home/works-02-fox-japanese.jpg"
              alt="Japanisches Kitsune Sleeve Tattoo München — KishaTattoo Irezumi"
              sizes="(max-width: 767px) 100vw, 50vw"
              tags={['Irezumi', 'München', 'Kisha']}
              style={{ height: 'clamp(480px, calc(8px + 32vw), 720px)', objectPosition: 'center 25%' }}
            />
          </div>

          <div className="g-gallery-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
            <GWorkImage
              src="/images/work/koi-fisch-tattoo-unterarm.jpg"
              alt="Koi Fisch Tattoo München — KishaTattoo Irezumi"
              sizes="(max-width: 767px) 100vw, 50vw"
              tags={['Irezumi', 'München', 'Kisha']}
              style={{ height: 'clamp(480px, calc(8px + 32vw), 720px)' }}
            />
            <GWorkImage
              src="/images/work/hannya-maske-tattoo-unterarm.jpg"
              alt="Hannya Maske Tattoo München — KishaTattoo Irezumi"
              sizes="(max-width: 767px) 100vw, 50vw"
              tags={['Irezumi', 'München', 'Kisha']}
              style={{ height: 'clamp(480px, calc(8px + 32vw), 720px)' }}
            />
          </div>

          <div className="g-gallery-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
            <GWorkImage
              src="/images/work/kanji-schriftzeichen-tattoo-nacken.jpg"
              alt="Kanji Schriftzeichen Tattoo München — KishaTattoo Irezumi"
              sizes="(max-width: 767px) 100vw, 50vw"
              tags={['Irezumi', 'München', 'Kisha']}
              style={{ height: 'clamp(480px, calc(8px + 32vw), 720px)' }}
            />
            <GWorkImage
              src="/images/work/japanisches-blackwork-tattoo-unterarm.jpg"
              alt="Japanisches Blackwork Tattoo München — KishaTattoo Irezumi"
              sizes="(max-width: 767px) 100vw, 50vw"
              tags={['Irezumi', 'München', 'Kisha']}
              style={{ height: 'clamp(480px, calc(8px + 32vw), 720px)' }}
            />
          </div>
        </div>

        <Link href="/works" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '16px var(--g-pad) 0',
          padding: '16px 12px',
          background: '#0D0D0D', color: '#F2F2F2',
          fontSize: 'var(--g-bm)', fontWeight: 500, textDecoration: 'none',
        }}>
          {t('gallery.viewAll')}
        </Link>
      </section>

      {/* ── MOTIVES ───────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="jp-motive-heading"
        className={seigaiha.waves}
        style={{ background: '#F2F2F2', padding: 'clamp(2rem, calc(20px + 4.167vw), 6.25rem) 0' }}
      >
        <div className="g-container">
          <div className={seigaiha.plate}>
            <div style={{ paddingBottom: '1.25rem', borderBottom: '2px solid #0D0D0D', display: 'flex', justifyContent: 'center', marginBottom: 'clamp(1.5rem, 2.5vw, 3rem)' }}>
              <h2 id="jp-motive-heading" style={{ fontSize: 'var(--g-l)', lineHeight: 'var(--g-lh-l)', color: '#0D0D0D', textAlign: 'center' }}>
                {t('motives.heading')}
              </h2>
            </div>
            <div className="g-about-steps" style={{ display: 'flex' }}>
              {(t.raw('motives.items') as Array<{ title: string; body: string }>).map((col, i) => (
                <div key={col.title} className="g-about-step-col" style={{
                  flex: '1 1 0', display: 'flex', flexDirection: 'column', gap: '1.5rem',
                  padding: i === 0 ? '0 clamp(1rem, 2vw, 2rem) 0 0' : i === 1 ? '0 clamp(1rem, 2vw, 2rem)' : '0 0 0 clamp(1rem, 2vw, 2rem)',
                  borderLeft: i > 0 ? '1px solid #0D0D0D' : 'none',
                }}>
                  <h3 style={{ fontSize: 'var(--g-s)', lineHeight: 'var(--g-lh-s)', color: '#0D0D0D' }}>{col.title}</h3>
                  <p style={{ fontSize: 'var(--g-bm)', lineHeight: 'var(--g-lh-bm)', color: '#0D0D0D' }}>{col.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICE ─────────────────────────────────────────────────────────── */}
      <section style={{ background: '#F2F2F2', paddingTop: 'clamp(2rem, calc(20px + 4.167vw), 6.25rem)' }}>
        <div className="g-container">
          <div style={{ paddingBottom: '1.25rem', borderBottom: '2px solid #0D0D0D', marginBottom: 'clamp(1.5rem, 2.5vw, 3rem)' }}>
            <h2 style={{ fontSize: 'var(--g-l)', lineHeight: 'var(--g-lh-l)', color: '#0D0D0D' }}>
              {t('price.heading')}
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '16px' }}>
            {(t.raw('price.rows') as Array<{ size: string; price: string; time: string }>).map(row => (
              <div key={row.size} style={{
                background: '#E8E8E8',
                display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
                padding: 'clamp(1.5rem, 2.5vw, 2.5rem)',
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <p style={{ fontSize: 'var(--g-s)', lineHeight: 'var(--g-lh-s)', color: '#0D0D0D' }}>{row.size}</p>
                  <p style={{ fontSize: 'var(--g-bs)', color: '#0D0D0D', opacity: 0.6 }}>{row.time}</p>
                </div>
                <p style={{ fontSize: 'var(--g-s)', lineHeight: 'var(--g-lh-s)', color: '#0D0D0D' }}>{row.price}</p>
              </div>
            ))}
          </div>
        </div>
        <Link href="/tattoo-preise-muenchen" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 var(--g-pad)',
          padding: '16px 12px',
          background: '#0D0D0D', color: '#F2F2F2',
          fontSize: 'var(--g-bm)', fontWeight: 500, textDecoration: 'none',
        }}>
          {t('price.link')}
        </Link>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="jp-faq-heading"
        style={{ background: '#F2F2F2', padding: 'clamp(2rem, calc(20px + 4.167vw), 6.25rem) 0' }}
      >
        <div className="g-container">
          <div className="g-faq-row" style={{ borderTop: '2px solid #0D0D0D', paddingTop: '1.25rem', display: 'flex', gap: 'clamp(2rem, 4vw, 5rem)', alignItems: 'flex-start' }}>
            <h2 id="jp-faq-heading" style={{
              fontSize: 'var(--g-l)', lineHeight: 'var(--g-lh-l)', color: '#0D0D0D',
              width: 'clamp(14rem, 21.5vw, 414px)', flexShrink: 0,
            }}>
              {t('faq.heading')}
            </h2>
            <div className="g-faq-items" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              {faqItems.map((item, i) => (
                <div key={i} style={{
                  display: 'flex', flexDirection: 'column', gap: '1rem',
                  padding: 'clamp(1rem, 1.8vw, 1.75rem) 0',
                  borderBottom: '1px solid rgba(13,13,13,0.2)',
                }}>
                  <h3 style={{ fontSize: 'var(--g-s)', lineHeight: 'var(--g-lh-s)', color: '#0D0D0D' }}>{item.q}</h3>
                  <p style={{ fontSize: 'var(--g-bm)', lineHeight: 'var(--g-lh-bm)', color: 'rgba(13,13,13,0.75)' }}>{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── RELATED STYLES ────────────────────────────────────────────────── */}
      <section style={{ background: '#F2F2F2', padding: 'clamp(1.5rem, 2.5vw, 3rem) 0' }}>
        <div className="g-container" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 'var(--g-tag)', color: 'rgba(13,13,13,0.5)' }}>{t('related.label')}</span>
          <Link href="/grafik-tattoo-muenchen" style={{ fontSize: 'var(--g-bm)', color: '#0D0D0D', textDecoration: 'none', borderBottom: '1px solid currentColor', paddingBottom: '2px' }}>{t('related.grafik')}</Link>
          <Link href="/fineline-tattoo-muenchen" style={{ fontSize: 'var(--g-bm)', color: '#0D0D0D', textDecoration: 'none', borderBottom: '1px solid currentColor', paddingBottom: '2px' }}>{t('related.fineline')}</Link>
          <Link href="/blog/japanese-sleeve-tattoo-muenchen" style={{ fontSize: 'var(--g-bm)', color: '#0D0D0D', textDecoration: 'none', borderBottom: '1px solid currentColor', paddingBottom: '2px' }}>{t('related.sleeve')}</Link>
        </div>
      </section>

      <GFooter />
    </main>
  )
}