import React, { useState } from 'react'
import './Contact.css'

const contactDetails = [
  {
    label: 'Email',
    value: 'your.email@example.com',
    icon: 'mail-outline',
    href: 'mailto:your.email@example.com',
    canCopy: true,
  },
  {
    label: 'Phone',
    value: '+91 90000 00000',
    icon: 'call-outline',
    href: 'tel:+919000000000',
    canCopy: true,
  },
  
  
]

const Contact = () => {
  const [copiedLabel, setCopiedLabel] = useState(null)

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedLabel(label)
      setTimeout(() => setCopiedLabel(null), 1500)
    } catch (e) {
      console.error('Copy failed', e)
    }
  }

  return (
    <section id="contact" className="contact-container">
      <div className="contact-overlay" aria-hidden="true"></div>

      <div className="contact-inner">
        <div className="contact-header">
          <h2 className="contact-title handwritten">
            Contact
            <span className="title-underline" aria-hidden="true"></span>
          </h2>
          <div className="sticker handwritten">✉ get in touch</div>
        </div>

        <div className="contact-grid">
          {/* Details card */}
          <article className="contact-card">
            <div className="card-top">
              <div className="card-icon">
                <ion-icon name="chatbubbles-outline" aria-hidden="true"></ion-icon>
              </div>
              <span className="note handwritten">I usually reply within a day.</span>
            </div>

            <ul className="contact-list">
              {contactDetails.map((item) => (
                <li key={item.label} className="contact-row">
                  <div className="row-left">
                    <div className="row-icon">
                      <ion-icon name={item.icon} aria-hidden="true"></ion-icon>
                    </div>
                    <div className="row-text">
                      <span className="row-label handwritten">{item.label}</span>
                      {item.href ? (
                        <a
                          className="row-value handwritten"
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="row-value handwritten">{item.value}</span>
                      )}
                    </div>
                  </div>

                  <div className="row-actions">
                    {item.href && item.href.startsWith('http') && (
                      <a
                        className="action-btn open"
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${item.label}`}
                      >
                        <ion-icon name="open-outline"></ion-icon>
                      </a>
                    )}
                    {item.canCopy && (
                      <button
                        type="button"
                        className="action-btn copy"
                        onClick={() => handleCopy(item.value, item.label)}
                        aria-label={`Copy ${item.label}`}
                      >
                        {copiedLabel === item.label ? (
                          <ion-icon name="checkmark-outline"></ion-icon>
                        ) : (
                          <ion-icon name="copy-outline"></ion-icon>
                        )}
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Decorative tapes */}
            <div className="tapes" aria-hidden="true">
              <div className="tape tl"></div>
              <div className="tape br"></div>
            </div>
          </article>

          {/* Quick actions card */}
          <article className="contact-card contact-actions-card">
            <div className="card-top">
              <div className="card-icon">
                <ion-icon name="mail-open-outline" aria-hidden="true"></ion-icon>
              </div>
              <span className="note handwritten">Quick actions</span>
            </div>

            <div className="quick-actions">
              <a href="mailto:your.email@example.com" className="btn btn-primary">
                <ion-icon name="mail-outline" aria-hidden="true"></ion-icon>
                <span>Send Email</span>
              </a>
              <a href="tel:+919000000000" className="btn btn-ghost">
                <ion-icon name="call-outline" aria-hidden="true"></ion-icon>
                <span>Call</span>
              </a>
            </div>

            <div className="social-row">
              <a href="https://github.com/Yunusr714" target="_blank" rel="noreferrer" className="social-btn" aria-label="GitHub">
                <ion-icon name="logo-github"></ion-icon>
              </a>
              <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn">
                <ion-icon name="logo-linkedin"></ion-icon>
              </a>
              <a href="https://yourdomain.com" target="_blank" rel="noreferrer" className="social-btn" aria-label="Portfolio">
                <ion-icon name="globe-outline"></ion-icon>
              </a>
            </div>

            {/* Decorative tapes */}
            <div className="tapes" aria-hidden="true">
              <div className="tape tl"></div>
              <div className="tape br"></div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Contact