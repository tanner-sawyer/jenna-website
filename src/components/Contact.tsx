import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    formData.set('form-name', 'contact')

    setStatus('sending')
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      })
      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="contact__inner">
        <h2 className="contact__title">Let’s create something beautiful</h2>
        <p className="contact__text">
          Whether you’re planning a wedding, a family session, or a portrait shoot, I’d love to
          hear from you. Send a message and we’ll start the conversation.
        </p>
        <div className="contact__links">
          <a href="mailto:hello@jennagracephoto.com" className="contact__link">
            hello@jennagracephoto.com
          </a>
          <a href="https://instagram.com/jennagracephoto" target="_blank" rel="noopener noreferrer" className="contact__link">
            Instagram
          </a>
        </div>
        <form className="contact__form" name="contact" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={handleSubmit}>
          <input type="hidden" name="form-name" value="contact" />
          <p className="contact__hidden">
            <label>
              Don’t fill this out: <input name="bot-field" />
            </label>
          </p>
          <div className="contact__row">
            <label htmlFor="name" className="contact__label">Name</label>
            <input id="name" type="text" name="name" className="contact__input" required disabled={status === 'sending'} />
          </div>
          <div className="contact__row">
            <label htmlFor="email" className="contact__label">Email</label>
            <input id="email" type="email" name="email" className="contact__input" required disabled={status === 'sending'} />
          </div>
          <div className="contact__row">
            <label htmlFor="message" className="contact__label">Message</label>
            <textarea id="message" name="message" className="contact__textarea" rows={5} required disabled={status === 'sending'} />
          </div>
          {status === 'success' && <p className="contact__feedback contact__feedback--success">Thanks! Your message was sent.</p>}
          {status === 'error' && <p className="contact__feedback contact__feedback--error">Something went wrong. Please try again or email directly.</p>}
          <button type="submit" className="contact__submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  )
}
