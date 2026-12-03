import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react';
import { facts } from '../data/content';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="shell">
        <div className="panel contact-wrap">
          <div>
            <p className="eyebrow" style={{ marginBottom: 14 }}>Contact</p>
            <h2 className="contact-title">Let us build something that works on both sides of the wire.</h2>
            <p style={{ color: 'var(--muted)', maxWidth: '46ch', margin: '0 0 22px' }}>
              Open to freelance work, collaborations and anything that mixes software with hardware.
              Write in English or Arabic.
            </p>
            <a className="contact-mail" href={`mailto:${facts.email}`}>
              <Mail size={18} /> {facts.email}
            </a>
          </div>

          <div className="contact-side">
            <div className="contact-meta">
              <span><Phone size={14} style={{ display: 'inline', marginRight: 8, verticalAlign: '-2px' }} />{facts.phone}</span>
              <span><MapPin size={14} style={{ display: 'inline', marginRight: 8, verticalAlign: '-2px' }} />{facts.city.en} · {facts.city.ar}</span>
            </div>
            <a className="btn btn-solid" href={facts.whatsapp} target="_blank" rel="noreferrer" style={{ justifyContent: 'center' }}>
              WhatsApp me <ArrowUpRight size={16} />
            </a>
            <a className="btn" href={facts.cv} download style={{ justifyContent: 'center' }}>
              Download CV <Download size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
