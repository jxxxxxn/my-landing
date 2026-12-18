import { useState } from 'react'
import content from '../content.js'

const storageKey = 'when-where-how-waitlist'
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readEmails() {
  const stored = window.localStorage.getItem(storageKey)
  if (stored === null) return []

  const emails = JSON.parse(stored)
  if (!Array.isArray(emails) || emails.some((email) => typeof email !== 'string')) {
    throw new Error('Invalid waitlist data')
  }

  return emails
}

function getInitialState() {
  try {
    return { emails: readEmails(), storageError: false }
  } catch {
    return { emails: [], storageError: true }
  }
}

function Waitlist() {
  const { waitlist } = content
  const [email, setEmail] = useState('')
  const [registration, setRegistration] = useState(getInitialState)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!emailPattern.test(normalizedEmail)) {
      setMessage(waitlist.error)
      setMessageType('error')
      return
    }

    const emails = registration.emails.includes(normalizedEmail)
      ? registration.emails
      : [...registration.emails, normalizedEmail]

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(emails))
      setRegistration({ emails, storageError: false })
      setMessage(waitlist.done)
      setMessageType('success')
      setEmail('')
    } catch {
      setRegistration((current) => ({ ...current, storageError: true }))
      setMessage(waitlist.storageError)
      setMessageType('error')
    }
  }

  return (
    <section className="waitlist-section section-pad" id="waitlist">
      <div className="waitlist-decoration" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="eyebrow">{waitlist.eyebrow}</p>
      <h2>{waitlist.title}</h2>
      <p className="waitlist-description">{waitlist.description}</p>
      <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
        <label className="visually-hidden" htmlFor="waitlist-email">{waitlist.emailLabel}</label>
        <input
          id="waitlist-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={waitlist.emailPlaceholder}
          aria-describedby="waitlist-message"
        />
        <button type="submit">{waitlist.submit}</button>
      </form>
      <p
        className={`waitlist-message${messageType ? ` is-${messageType}` : ''}`}
        id="waitlist-message"
        aria-live="polite"
      >
        {message || (registration.storageError ? waitlist.storageError : '')}
      </p>
      <p className="waitlist-count">
        {waitlist.count.replace('{count}', registration.emails.length)}
      </p>
    </section>
  )
}

export default Waitlist
