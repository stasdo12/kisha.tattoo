'use client'
import type React from 'react'
import { useState, useSyncExternalStore } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { GHeader } from '@/components/graphic/GHeader'
import { GFooter } from '@/components/graphic/GFooter'
import { FormLegalNote } from '@/components/graphic/FormLegalNote'
import { trackFormSubmit } from '@/lib/gtag'
import { breadcrumbSchema, serviceSchema } from '@/lib/structured-data'
import { UNIKAT_SLUGS } from '@/content/unikate'
import { prepareUploads, MAX_FILES, UPLOAD_BUDGET_B } from '@/lib/shrink-image'
import s from './booking.module.css'

// WebMCP (W3C draft) turns the form into a tool an AI assistant in the visitor's
// browser can fill in, e.g. ChatGPT's desktop app. Browsers without it ignore the
// attributes. `toolautosubmit` stays off on purpose: the visitor presses send.
const AGENT_TOOL = {
  toolname: 'tattoo_enquiry',
  tooldescription:
    'Fill in a tattoo enquiry to Kisha, a tattoo artist in Munich. This is a request, not a confirmed appointment. ' +
    'Kisha replies personally within 48 hours. The visitor checks the details and sends the form.',
}

/** What WebMCP adds to the submit event when an assistant filled in the form. */
type AgentSubmitEvent = SubmitEvent & {
  agentInvoked?: boolean
  respondWith?: (result: Promise<string>) => void
}

export default function BookingPage() {
  const locale = useLocale()
  const t = useTranslations('booking')
  const tu = useTranslations('unikate')
  const [experience, setExperience] = useState<'yes' | 'no' | null>(null)

  // A visitor arriving from /tattoo-unikate/<slug> carries the design with them.
  // Read straight from the URL rather than with useSearchParams — that hook
  // would force a Suspense boundary around this prerendered page, and the
  // fallback would ship an empty booking form in the HTML. useSyncExternalStore
  // gives the server an empty string and the browser the real query, which is
  // exactly the hydration contract React wants; an effect plus setState trips
  // the project's set-state-in-effect rule and fails the build.
  const search = useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => '',
  )
  const raw = new URLSearchParams(search).get('entwurf')
  const entwurf = raw && (UNIKAT_SLUGS as readonly string[]).includes(raw) ? raw : null

  const entwurfName  = entwurf ? tu(`items.${entwurf}.name`) : ''
  const entwurfZone  = entwurf ? tu(`items.${entwurf}.zone`) : ''
  const prefillIdea  = entwurf ? `${tu('booking.ideaPrefix')}: ${entwurfName}` : undefined
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorKey, setErrorKey] = useState<'error' | 'filesTooLarge' | 'filesType'>('error')
  const [files, setFiles] = useState<File[]>([])

  function fail(key: typeof errorKey) {
    setErrorKey(key)
    setStatus('error')
    return t(`form.${key}`)
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const event = e.nativeEvent as AgentSubmitEvent
    const viaAgent = event.agentInvoked === true
    const result = send(e.currentTarget, viaAgent)
    // The assistant gets the same message the visitor sees on the page.
    if (viaAgent) event.respondWith?.(result)
  }

  async function send(form: HTMLFormElement, viaAgent: boolean): Promise<string> {
    setStatus('submitting')
    const raw = new FormData(form)
    const fd = new FormData()
    fd.append('name',  raw.get('name')  as string)
    fd.append('email', raw.get('email') as string)
    fd.append('brief', `${entwurf ? `Unikat: ${entwurfName} (/tattoo-unikate/${entwurf})\n` : ''}Phone: ${raw.get('phone') || '—'}\nStyle: ${raw.get('style') || '—'}\nPlacement: ${raw.get('placement') || '—'}\nIdea: ${raw.get('idea') || '—'}\nWorked together: ${experience ?? '—'}${viaAgent ? '\nFilled in by: AI assistant' : ''}`)
    // Every chosen file goes along, shrunk to fit the server's 1 MB request limit.
    const uploads = await prepareUploads(files)
    if (uploads.reduce((sum, f) => sum + f.size, 0) > UPLOAD_BUDGET_B) return fail('filesTooLarge')
    for (const file of uploads) fd.append('file', file)
    try {
      const res = await fetch('/api/contact', { method: 'POST', body: fd })
      if (res.ok) {
        trackFormSubmit('booking')
        setStatus('success')
        return t('form.success')
      }
      return fail(res.status === 413 ? 'filesTooLarge' : res.status === 415 ? 'filesType' : 'error')
    } catch {
      return fail('error')
    }
  }

  return (
    <main id="main-content">

      {/* ── HERO / FORM ──────────────────────────────────────────────── */}
      <section aria-label={t('hero.h1')} className={s.hero}>
        <GHeader theme="light" />

        <h1 className={s.h1}>{t('hero.h1')}</h1>

        {entwurf && status !== 'success' && (
          <p style={{
            margin: '0 var(--g-pad) 8px',
            fontSize: 'var(--g-bs)',
            color: '#0D0D0D',
          }}>
            {tu('booking.context')} <strong>{entwurfName}</strong>
          </p>
        )}

        {status === 'success' ? (
          <div className={s.form}>
            <p className={s.success}>{t('form.success')}</p>
          </div>
        ) : (
          <form className={s.form} onSubmit={handleSubmit} {...AGENT_TOOL}>

            <div className={s.row}>
              <label htmlFor="b-name" className={s.label}>{t('form.nameLabel')}</label>
              <div className={s.underline}>
                <input id="b-name" name="name" type="text" placeholder={t('form.namePlaceholder')} required className={s.input} />
                <span style={{ fontSize: 'var(--g-tag)', color: '#0D0D0D' }}>*</span>
              </div>
            </div>

            <div className={s.row}>
              <label htmlFor="b-email" className={s.label}>{t('form.emailLabel')}</label>
              <div className={s.underline}>
                <input id="b-email" name="email" type="email" placeholder={t('form.emailPlaceholder')} required className={s.input} />
                <span style={{ fontSize: 'var(--g-tag)', color: '#0D0D0D' }}>*</span>
              </div>
            </div>

            <div className={s.row}>
              <label htmlFor="b-phone" className={s.label}>{t('form.phoneLabel')}</label>
              <div className={s.underline}>
                <input id="b-phone" name="phone" type="tel" placeholder={t('form.phonePlaceholder')} required className={s.input} />
                <span style={{ fontSize: 'var(--g-tag)', color: '#0D0D0D' }}>*</span>
              </div>
            </div>

            <div className={s.row}>
              <label htmlFor="b-style" className={s.label}>{t('form.styleLabel')}</label>
              <div className={s.underline}>
                <input id="b-style" name="style" type="text" placeholder={t('form.stylePlaceholder')} className={s.input} />
                <span className={s.optional}>{t('form.optional')}</span>
              </div>
            </div>

            <div className={s.row}>
              <label htmlFor="b-placement" className={s.label}>{t('form.placementLabel')}</label>
              <div className={s.underline}>
                <input key={`pl-${entwurf ?? ''}`} id="b-placement" name="placement" type="text" defaultValue={entwurfZone || undefined} placeholder={t('form.placementPlaceholder')} className={s.input} />
                <span className={s.optional}>{t('form.optional')}</span>
              </div>
            </div>

            <div className={s.row}>
              <label htmlFor="b-idea" className={s.label}>{t('form.ideaLabel')}</label>
              <div className={s.underline}>
                <input key={`id-${entwurf ?? ''}`} id="b-idea" name="idea" type="text" defaultValue={prefillIdea} placeholder={t('form.ideaPlaceholder')} className={s.input} />
                <span className={s.optional}>{t('form.optional')}</span>
              </div>
            </div>

            <div className={s.stacked}>
              <div className={s.stackedHead}>
                <span className={s.label}>{t('form.togetherLabel')}</span>
                <span className={s.optional}>{t('form.optional')}</span>
              </div>
              <div className={s.toggles}>
                {(['yes', 'no'] as const).map((val) => (
                  <button
                    key={val}
                    type="button"
                    aria-pressed={experience === val}
                    onClick={() => setExperience(val)}
                    className={s.toggle}
                  >
                    {val === 'yes' ? t('form.yes') : t('form.no')}
                  </button>
                ))}
              </div>
            </div>

            <div className={s.stacked}>
              <div className={s.stackedHead}>
                <span className={s.label}>{t('form.filesLabel')}</span>
                <span className={s.optional}>{t('form.optional')}</span>
              </div>
              <div className={s.fileHint}>
                <p style={{ fontSize: 'var(--g-tag)', lineHeight: 1.4, color: '#0D0D0D', maxWidth: '26rem' }}>
                  {t('form.filesHint')}
                </p>
                <span style={{ fontSize: 'var(--g-tag)', color: '#BFBFBF', whiteSpace: 'nowrap' }}>{t('form.filesMax')}</span>
              </div>
              <label htmlFor="b-files" className={s.fileBtn}>{t('form.filesButton')}</label>
              <input
                id="b-files"
                name="files"
                type="file"
                multiple
                accept="image/*,application/pdf"
                onChange={(e) => setFiles(Array.from(e.currentTarget.files ?? []).slice(0, MAX_FILES))}
                style={{ display: 'none' }}
              />
              {files.length > 0 && (
                <p style={{ fontSize: 'var(--g-tag)', lineHeight: 1.4, color: '#0D0D0D', overflowWrap: 'anywhere' }}>
                  {files.map((f) => f.name).join(', ')}
                </p>
              )}
            </div>

            {status === 'error' && <p className={s.error}>{t(`form.${errorKey}`)}</p>}

            <button type="submit" disabled={status === 'submitting'} className={s.submit}>
              {status === 'submitting' ? t('form.submitting') : t('form.submit')}
            </button>

            <FormLegalNote />

          </form>
        )}

      </section>

      {/* ── STEPS ────────────────────────────────────────────────────── */}
      <section aria-labelledby="booking-steps-heading" className={s.steps}>
        <div className="g-container">
          <div className={s.stepsHeadingWrap}>
            <h2 id="booking-steps-heading" className={s.stepsHeading}>
              {t('steps.heading')}
            </h2>
          </div>

          <div className={s.stepsCols}>
            {(t.raw('steps.list') as Array<{ num: string; title: string; body: string }>).map((step, i) => (
              <div
                key={step.num}
                className={s.stepCol}
                style={{
                  padding: i === 0 ? '0 clamp(1rem, 2vw, 2rem) 0 0' : i === 1 ? '0 clamp(1rem, 2vw, 2rem)' : '0 0 0 clamp(1rem, 2vw, 2rem)',
                  borderLeft: i > 0 ? '1px solid #0D0D0D' : 'none',
                }}
              >
                <span style={{ fontSize: 'var(--g-tag)', color: 'rgba(13,13,13,0.4)' }}>{step.num}</span>
                <h3 style={{ fontSize: 'var(--g-s)', lineHeight: 'var(--g-lh-s)', color: '#0D0D0D' }}>{step.title}</h3>
                <p style={{ fontSize: 'var(--g-bm)', lineHeight: 'var(--g-lh-bm)', color: '#0D0D0D' }}>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <GFooter />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(
        breadcrumbSchema([{ name: 'Home', url: '/' }, { name: 'Termin buchen', url: '/booking' }], locale)
      ) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(
        serviceSchema({ name: 'Tattoo Termin buchen — KishaTattoo München', description: 'Termin für ein Custom Tattoo bei KishaTattoo München buchen — Japanisches Irezumi, Fineline, Grafik-Tattoo.', url: '/booking', locale })
      ) }} />

    </main>
  )
}
