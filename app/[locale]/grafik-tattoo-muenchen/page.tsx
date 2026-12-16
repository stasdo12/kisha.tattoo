/**
 * GRAFIK TATTOO MÜNCHEN — Style landing page
 * Target keyword: "grafik tattoo münchen" + "blackwork tattoo münchen"
 * Design: Figma spec — dark photo hero, merged works section, stacked price cards, 2-col FAQ
 */
import type { Metadata } from 'next'
import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { buildMetadata } from '@/lib/seo'
import { getTranslations } from 'next-intl/server'
import { serviceSchema, breadcrumbSchema, faqSchema } from '@/lib/structured-data'
import { GHeader } from '@/components/graphic/GHeader'
import { GFooter } from '@/components/graphic/GFooter'
import { GWorkImage } from '@/components/graphic/GWorkImage'

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> }
): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'grafik' })
  return buildMetadata({ title: t('meta.title'), description: t('meta.description'), path: '/grafik-tattoo-muenchen', locale, hreflang: false })
}

export default async function GrafikTattooMuenchen({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'grafik' })
  const faqItems = t.raw('faq.items') as Array<{ q: string; a: string }>
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(
        serviceSchema({ name: 'Tattoo Munich — KishaTattoo', description: 'Tattoo Munich: custom grafik tattoo, blackwork & illustration. Munich tattoo studio specialized in individual designs.', url: '/grafik-tattoo-muenchen', locale })
      )}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(
        breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Tattoo Munich — Grafik & Blackwork', url: '/grafik-tattoo-muenchen' }], locale)
      )}} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(
        faqSchema(faqItems.map((f) => ({ question: f.q, answer: f.a })))
      )}} />

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        data-nav-dark
        aria-label="Grafik Tattoo München — KishaTattoo"
        style={{ position: 'relative', height: '100svh', minHeight: '680px', background: '#0D0D0D', overflow: 'hidden' }}
      >
        <Image
          src="/images/home/works-06-mace-graphic-leg.jpg"
          alt="Grafik Tattoo München — Streitkolben Bein Tattoo KishaTattoo"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center center' }}
          sizes="100vw"
        />
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(13,13,13,0.45)', zIndex: 1 }} />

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
        aria-labelledby="gr-works-heading"
        style={{ background: '#F2F2F2', paddingTop: 'clamp(2rem, calc(20px + 4.167vw), 6.25rem)' }}
      >
        <div className="g-container">
          <div style={{ borderBottom: '2px solid #0D0D0D', paddingBottom: '1.25rem', marginBottom: 'clamp(1.5rem, 2.5vw, 3rem)' }}>
            <h2 id="gr-works-heading" style={{ fontSize: 'var(--g-l)', lineHeight: 'var(--g-lh-l)', color: '#0D0D0D' }}>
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="g-gallery-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <GWorkImage
                src="/images/work/middle-graphic-body-flower-tattoo.jpg"
                alt="Grafik Blumen Körper Tattoo München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 50vw"
                tags={['Blackwork', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
              <GWorkImage
                src="/images/work/middle-graphic-hand-with-flower-tattoo.jpg"
                alt="Grafik Hand mit Blumen Tattoo München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 50vw"
                tags={['Blackwork', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
            </div>
            <GWorkImage
              src="/images/work/blumen-rucken-tattoo-graphic.jpg"
              alt="Grafik Blumen Rücken Tattoo München — KishaTattoo"
              sizes="(max-width: 767px) 100vw, 100vw"
              tags={['Grafik', 'München', 'Kisha']}
              style={{ height: 'clamp(360px, 30vw, 560px)', objectPosition: 'center 30%' }}
            />
            <div className="g-gallery-4col" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
              <GWorkImage src="/images/work/4x4-bugs-tattoo-graphic.jpg" alt="Grafik Insekten Tattoo München — KishaTattoo Blackwork" sizes="25vw" tags={['München', 'Kisha']} style={{ height: 'clamp(356px, calc(8px + 24.17vw), 472px)' }} />
              <GWorkImage src="/images/work/4x4-fogel-tattoo-graphic.jpg" alt="Grafik Vogel Tattoo München — KishaTattoo" sizes="25vw" tags={['München', 'Kisha']} style={{ height: 'clamp(356px, calc(8px + 24.17vw), 472px)' }} />
              <GWorkImage src="/images/work/4x4-rabbit-tattoo-graphic.jpg" alt="Grafik Hase Tattoo München — KishaTattoo" sizes="25vw" tags={['München', 'Kisha']} style={{ height: 'clamp(356px, calc(8px + 24.17vw), 472px)' }} />
              <GWorkImage src="/images/work/middle-graphic-legs-tattoo.jpg" alt="Grafik Beine Tattoo München — KishaTattoo" sizes="25vw" tags={['München', 'Kisha']} style={{ height: 'clamp(356px, calc(8px + 24.17vw), 472px)' }} />
            </div>
            <div className="g-gallery-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <GWorkImage
                src="/images/work/schlangen-pfingstrose-tattoo-oberschenkel.jpg"
                alt="Grafik Schlange Pfingstrose Tattoo München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 50vw"
                tags={['Grafik', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)', objectPosition: 'center 40%' }}
              />
              <GWorkImage
                src="/images/work/japanisches-blackwork-tattoo-unterarm.jpg"
                alt="Japanisches Blackwork Tattoo München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 50vw"
                tags={['Blackwork', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
            </div>
            {/* Hochformat 2:3 — 3 col keeps them close to their own ratio */}
            <div className="g-works-row9" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              <GWorkImage
                src="/images/work/justitia-tattoo-oberarm.jpg"
                alt="Grafik Justitia Tattoo Oberarm München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 33vw"
                tags={['Grafik', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
              <GWorkImage
                src="/images/work/ornament-lotus-mond-tattoo-unterarm-hand.jpg"
                alt="Grafik Ornament Lotus Mond Tattoo Unterarm München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 33vw"
                tags={['Ornamental', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
              <GWorkImage
                src="/images/work/wildblumen-farn-fineline-tattoo-arm.jpg"
                alt="Grafik Wildblumen Farn Tattoo Arm München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 33vw"
                tags={['Linework', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
            </div>
            <div className="g-gallery-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <GWorkImage
                src="/images/work/frosch-tattoo-oberarm.jpg"
                alt="Grafik Frosch Tattoo Oberarm München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 50vw"
                tags={['Grafik', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
              <GWorkImage
                src="/images/work/4x4-birds-tattoo-graphic.jpg"
                alt="Grafik Vögel Tattoo München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 50vw"
                tags={['Grafik', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
            </div>
            <div className="g-gallery-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <GWorkImage
                src="/images/work/totenkopfschwaermer-taubenschwaenzchen-tattoo-arm.jpg"
                alt="Grafik Totenkopfschwärmer Taubenschwänzchen Tattoo Arm München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 50vw"
                tags={['Grafik', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
              <GWorkImage
                src="/images/work/nashornkaefer-wildblumen-tattoo-unterarm.jpg"
                alt="Fineline Nashornkäfer Wildblumen Tattoo Unterarm München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 50vw"
                tags={['Grafik', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
            </div>
            {/* 4:5 + 4:5 + 2:3 — 3 col, the 4:5 photos lose a little at the sides and stay whole */}
            <div className="g-works-row9" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              <GWorkImage
                src="/images/work/wellen-blackwork-tattoo-schulter.jpg"
                alt="Blackwork Wellen Tattoo Schulter München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 33vw"
                tags={['Grafik', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
              <GWorkImage
                src="/images/work/familienwappen-fineline-tattoo-oberarm.jpg"
                alt="Fineline Familienwappen Tattoo Oberarm München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 33vw"
                tags={['Grafik', 'München', 'Kisha']}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
              <GWorkImage
                src="/images/work/abstraktes-pinselstrich-tattoo-rippen.jpg"
                alt="Abstraktes Pinselstrich Tattoo Rippen München — KishaTattoo"
                sizes="(max-width: 767px) 100vw, 33vw"
                tags={['Linework', 'München', 'Kisha']}
                quality={90}
                style={{ height: 'clamp(720px, 50vw, 820px)' }}
              />
            </div>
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

      {/* ── SUBSTYLES ─────────────────────────────────────────────────────── */}
      <section
        aria-labelledby="gr-substyle-heading"
        style={{ background: '#F2F2F2', padding: 'clamp(2rem, calc(20px + 4.167vw), 6.25rem) 0' }}
      >
        <div className="g-container">
          <div style={{ paddingBottom: '1.25rem', borderBottom: '2px solid #0D0D0D', display: 'flex', justifyContent: 'center', marginBottom: 'clamp(1.5rem, 2.5vw, 3rem)' }}>
            <h2 id="gr-substyle-heading" style={{ fontSize: 'var(--g-l)', lineHeight: 'var(--g-lh-l)', color: '#0D0D0D', textAlign: 'center' }}>
              {t('substyles.heading')}
            </h2>
          </div>
          <div className="g-about-steps" style={{ display: 'flex' }}>
            {(t.raw('substyles.items') as Array<{ title: string; body: string }>).map((col, i) => (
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
        aria-labelledby="gr-faq-heading"
        style={{ background: '#F2F2F2', padding: 'clamp(2rem, calc(20px + 4.167vw), 6.25rem) 0' }}
      >
        <div className="g-container">
          <div className="g-faq-row" style={{ borderTop: '2px solid #0D0D0D', paddingTop: '1.25rem', display: 'flex', gap: 'clamp(2rem, 4vw, 5rem)', alignItems: 'flex-start' }}>
            <h2 id="gr-faq-heading" style={{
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
          <Link href="/japanisches-tattoo-muenchen" style={{ fontSize: 'var(--g-bm)', color: '#0D0D0D', textDecoration: 'none', borderBottom: '1px solid currentColor', paddingBottom: '2px' }}>{t('related.japanese')}</Link>
          <Link href="/fineline-tattoo-muenchen" style={{ fontSize: 'var(--g-bm)', color: '#0D0D0D', textDecoration: 'none', borderBottom: '1px solid currentColor', paddingBottom: '2px' }}>{t('related.fineline')}</Link>
          <Link href="/blog/patchwork-tattoo-muenchen" style={{ fontSize: 'var(--g-bm)', color: '#0D0D0D', textDecoration: 'none', borderBottom: '1px solid currentColor', paddingBottom: '2px' }}>{t('related.patchwork')}</Link>
          <Link href="/blog/geometrische-tattoos-muenchen" style={{ fontSize: 'var(--g-bm)', color: '#0D0D0D', textDecoration: 'none', borderBottom: '1px solid currentColor', paddingBottom: '2px' }}>{t('related.geometric')}</Link>
        </div>
      </section>

      <GFooter />
    </main>
  )
}
