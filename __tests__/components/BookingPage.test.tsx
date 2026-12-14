// @vitest-environment happy-dom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import BookingPage from '@/app/[locale]/booking/page'

// The shared mock in setup.ts has no t.raw, which this page uses for the steps list.
vi.mock('next-intl', () => ({
  useLocale: () => 'de',
  useTranslations: () => Object.assign((key: string) => key, { raw: () => [], rich: (key: string) => key }),
}))
vi.mock('@/components/graphic/GHeader', () => ({ GHeader: () => null }))
vi.mock('@/components/graphic/GFooter', () => ({ GFooter: () => null }))

function fill() {
  for (const [name, value] of [['name', 'Anna'], ['email', 'anna@example.com'], ['phone', '+49123456789']]) {
    fireEvent.change(document.querySelector(`input[name="${name}"]`)!, { target: { value } })
  }
}

/** Submits the form the way a browser with WebMCP does once an assistant filled it in. */
function submitAsAgent(respondWith: (result: Promise<string>) => void) {
  const event = new Event('submit', { bubbles: true, cancelable: true })
  Object.assign(event, { agentInvoked: true, respondWith })
  fireEvent(document.querySelector('form')!, event)
}

const sentBrief = () => (vi.mocked(fetch).mock.calls[0][1]!.body as FormData).get('brief')

describe('BookingPage, WebMCP', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('offers the form to AI assistants but leaves sending to the visitor', () => {
    render(<BookingPage />)
    const form = document.querySelector('form')!
    expect(form.getAttribute('toolname')).toBe('tattoo_enquiry')
    expect(form.getAttribute('tooldescription')).toBeTruthy()
    expect(form.hasAttribute('toolautosubmit')).toBe(false)
  })

  it('sends a normal enquiry without the assistant line', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({ ok: true } as Response)
    render(<BookingPage />)
    fill()
    fireEvent.submit(document.querySelector('form')!)

    await waitFor(() => expect(screen.getByText('form.success')).toBeInTheDocument())
    expect(sentBrief()).toContain('Phone: +49123456789')
    expect(sentBrief()).not.toContain('AI assistant')
  })

  it('marks an enquiry an assistant filled in and tells it the result', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({ ok: true } as Response)
    const respondWith = vi.fn()
    render(<BookingPage />)
    fill()
    submitAsAgent(respondWith)

    await waitFor(() => expect(screen.getByText('form.success')).toBeInTheDocument())
    expect(sentBrief()).toContain('Filled in by: AI assistant')
    await expect(respondWith.mock.calls[0][0]).resolves.toBe('form.success')
  })

  it('tells the assistant when sending failed', async () => {
    vi.mocked(fetch).mockResolvedValueOnce({ ok: false, status: 500 } as Response)
    const respondWith = vi.fn()
    render(<BookingPage />)
    fill()
    submitAsAgent(respondWith)

    await waitFor(() => expect(screen.getByText('form.error')).toBeInTheDocument())
    await expect(respondWith.mock.calls[0][0]).resolves.toBe('form.error')
  })
})
