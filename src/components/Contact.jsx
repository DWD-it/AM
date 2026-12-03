import { Mail, Phone, MapPin, ArrowUpRight, Download } from 'lucide-react';
import { facts } from '../data/content';

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="shell">
        <div className="section-head">
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Let us build something.</h2>
        </div>

        <div className="panel contact-card">
          <div>
            <p style={{ color: 'var(--muted)', marginTop: 0, maxWidth: '38ch' }}>
              Available for freelance work, collaborations and anything that mixes software with
              hardware. Write in English or Arabic.
            </p>
            <div style={{ display: 'grid', gap: 2, marginTop: 18 }}>
              <div className="contact-line"><Mail size={16} /> <a href={`mailto:${facts.email}`}>{facts.email}</a></div>
              <div className="contact-line"><Phone size={16} /> <a href={facts.whatsapp} target="_blank" rel="noreferrer">{facts.phone}</a></div>
              <div className="contact-line"><MapPin size={16} /> {facts.city.en}</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <a className="btn btn-solid" href={`mailto:${facts.email}`} style={{ justifyContent: 'center' }}>
              Email me <ArrowUpRight size={16} />
            </a>
            <a className="btn" href={facts.whatsapp} target="_blank" rel="noreferrer" style={{ justifyContent: 'center' }}>
              WhatsApp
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
