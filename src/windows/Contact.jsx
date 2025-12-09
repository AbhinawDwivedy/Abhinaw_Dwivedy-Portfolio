import React, { useState } from "react";
import WindowControls from "#components/WindowControlls";
import WindowWrapper from "#hoc/WindowWrapper";
import { socials } from "#constants";

const EMAIL = "hello@abhinaw.dev";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      const el = document.createElement("textarea");
      el.value = EMAIL;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contact from ${name || fromEmail || 'website'}`);
    const body = encodeURIComponent(message || "");
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <>
      <div id="window-header">
        <WindowControls target="contact" />
        <h2>Contact</h2>
      </div>

      <div className="contact-card">
        <div className="contact-top">
          <img src="/images/adrian.jpg" alt="My Avatar" className="contact-avatar" />
          <div className="contact-intro">
            <h3 className="contact-title">Let's Connect</h3>
            <p className="contact-sub">Got an idea? A bug to squash? Or just wanna talk tech? I'm in.</p>

            <div className="contact-email-row">
              <div className="contact-email-label">Email:</div>
              <div className="contact-email-value">{EMAIL}</div>
              <button onClick={copyEmail} className="contact-copy-btn" title="Copy email">
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="social-row">
              {socials.map(({ id, bg, link, icon, text }) => (
                <a
                  key={id}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  style={{ backgroundColor: bg }}
                >
                  <img src={icon} alt={text} className="social-icon" />
                  <span className="social-text">{text}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="contact-inputs">
            <input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} className="input-field" />
            <input placeholder="Your email" value={fromEmail} onChange={(e) => setFromEmail(e.target.value)} className="input-field" />
          </div>

          <textarea placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} className="input-textarea" />

          <div className="contact-actions">
            <button type="submit" className="send-btn">Send</button>
            {sent && <span className="sent-note">Opened mail client</span>}
          </div>
        </form>
      </div>
    </>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
