import { ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react';
import { facts } from '../data/content';

export default function Contact() {
  return (
    <section id="contact" className="endframe">
      <div className="shell endframe-inner">
        <p className="eyebrow">Contact · {facts.city.en}</p>

        <h2 className="endframe-title reveal">
          Let us build something<br />
          that works on both<br />
          sides of the wire.
        </h2>

        <p className="endframe-lede reveal" style={{ '--i': 1 }}>
          Open to freelance work, collaborations and anything that mixes software with hardware.
          Write in English or Arabic.
        </p>

        <a className="endframe-mail reveal" style={{ '--i': 2 }} href={`mailto:${facts.email}`}>
          <Mail size={22} /> {facts.email}
        </a>

        <div className="endframe-actions reveal" style={{ '--i': 3 }}>
          <a className="btn btn-solid" href={facts.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp me <ArrowUpRight size={16} />
          </a>
          <a className="btn" href={facts.cv} download>
            Download CV <Download size={15} />
          </a>
        </div>

        <div className="endframe-meta reveal" style={{ '--i': 4 }}>
          <span><Phone size={14} /> {facts.phone}</span>
          <span><MapPin size={14} /> {facts.city.en} · <span dir="rtl" className="ar">{facts.city.ar}</span></span>
        </div>
      </div>
    </section>
  );
}
