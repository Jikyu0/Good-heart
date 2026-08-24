import { Instagram, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { siteConfig } from '../config/site'

interface Errors { name?: string; email?: string; message?: string }

export function ContactPage() {
  const [errors, setErrors] = useState<Errors>({})
  const [notice, setNotice] = useState('')
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const next: Errors = {}
    if (!String(form.get('name') ?? '').trim()) next.name = 'Please enter your name.'
    const email = String(form.get('email') ?? '').trim()
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Please enter a valid email address.'
    if (String(form.get('message') ?? '').trim().length < 10) next.message = 'Please write at least 10 characters.'
    setErrors(next)
    setNotice(Object.keys(next).length ? '' : 'Your message is valid. This demo form does not send or store submissions.')
  }

  return (
    <div className="shell page section">
      <header className="page-header"><p className="eyebrow">Let’s connect</p><h1>Contact GOOD HEART</h1><p>Questions about the collection? The existing project details are gathered here for easy updating.</p></header>
      <div className="contact-layout">
        <section className="contact-details" aria-labelledby="contact-details-title"><h2 id="contact-details-title">Contact details</h2><div className="contact-card"><Mail aria-hidden="true" /><div><span>Email</span><strong>{siteConfig.contact.email}</strong></div></div><div className="contact-card"><Phone aria-hidden="true" /><div><span>Phone</span><strong>{siteConfig.contact.phone}</strong></div></div><div className="contact-card"><Instagram aria-hidden="true" /><div><span>Social handle</span><strong>{siteConfig.socialLabels.instagram}</strong><small>No verified profile link is configured.</small></div></div><div className="contact-card muted"><MapPin aria-hidden="true" /><div><span>Location</span><strong>Not publicly listed</strong></div></div></section>
        <form className="contact-form" noValidate onSubmit={handleSubmit}><p className="eyebrow">Demo enquiry</p><h2>Write a note</h2><p>This form validates your message locally. It does not send or store any information.</p><label>Name<input name="name" type="text" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />{errors.name && <span id="name-error" className="field-error">{errors.name}</span>}</label><label>Email<input name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />{errors.email && <span id="email-error" className="field-error">{errors.email}</span>}</label><label>Message<textarea name="message" rows={5} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'message-error' : undefined} />{errors.message && <span id="message-error" className="field-error">{errors.message}</span>}</label><button className="button button-primary" type="submit"><Send aria-hidden="true" /> Validate message</button><p className="form-notice" role="status">{notice}</p></form>
      </div>
      <section className="faq section" aria-labelledby="faq-title"><p className="eyebrow">The essentials</p><h2 id="faq-title">Frequently asked</h2><details><summary>Can I place an order on this website?</summary><p>No. GOOD HEART currently presents a portfolio shopping experience; checkout and payment are not connected.</p></details><details><summary>Will my shopping bag be saved?</summary><p>Yes. Your bag is stored locally in this browser until you clear it or remove the items.</p></details><details><summary>How should I care for a necklace?</summary><p>Keep it separate from other pieces, away from moisture and fragrance, and gently wipe it after wearing.</p></details></section>
    </div>
  )
}
