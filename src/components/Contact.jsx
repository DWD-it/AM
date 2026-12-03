import { useState } from 'react';
import { useInView } from '../hooks/useAnimations';
import { Mail, Phone, MapPin, Send, ShieldCheck, Youtube, Facebook, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [ref, isVisible] = useInView({ threshold: 0.2 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Open the visitor's mail app with the message filled in, so it actually reaches Abdullah
    const subject = encodeURIComponent(`Portfolio message from ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\n${formData.name}\n${formData.email}`);
    window.location.href = `mailto:abdallah.aly.eg@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 2000);
  };

  return (
    <section id="contact" className="relative py-20 z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold md:text-4xl neon-text inline-block">Secure Transmission</h2>
          <div className="section-line"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Establish a direct link. All communications are end-to-end simulated.
          </p>
        </div>

        <div 
          ref={ref}
          className={`grid gap-8 lg:grid-cols-5 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-8 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white">Contact Info</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-neon-blue/10 rounded-xl text-neon-blue">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">Email Protocol</p>
                      <a href="mailto:abdallah.aly.eg@gmail.com" className="text-lg text-slate-800 dark:text-white hover:text-neon-blue transition-colors">abdallah.aly.eg@gmail.com</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-neon-purple/10 rounded-xl text-neon-purple">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">Voice Comm (WhatsApp)</p>
                      <a href="https://wa.me/201285512241" target="_blank" rel="noreferrer" className="text-lg text-slate-800 dark:text-white hover:text-neon-purple transition-colors">+20 128 551 2241</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-neon-pink/10 rounded-xl text-neon-pink">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">Physical Location</p>
                      <p className="text-lg text-slate-800 dark:text-white">Alexandria, Egypt</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-slate-200 dark:border-white/10">
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-4">Connect on Socials</p>
                <div className="flex gap-4">
                  <a href="https://www.youtube.com/@Abdullah_mohammed_aly" target="_blank" rel="noreferrer" className="p-3 bg-slate-100 dark:bg-white/5 rounded-xl hover:bg-red-500 hover:text-white dark:hover:bg-red-500 transition-all text-slate-600 dark:text-slate-400 group">
                    <Youtube className="h-5 w-5 transform group-hover:scale-110 transition-transform" />
                  </a>
                  <a href="https://www.facebook.com/share/1N5J7kkuSW/" target="_blank" rel="noreferrer" className="p-3 bg-slate-100 dark:bg-white/5 rounded-xl hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all text-slate-600 dark:text-slate-400 group">
                    <Facebook className="h-5 w-5 transform group-hover:scale-110 transition-transform" />
                  </a>
                  <a href="https://wa.me/201285512241" target="_blank" rel="noreferrer" className="p-3 bg-slate-100 dark:bg-white/5 rounded-xl hover:bg-green-500 hover:text-white dark:hover:bg-green-500 transition-all text-slate-600 dark:text-slate-400 group">
                    <MessageCircle className="h-5 w-5 transform group-hover:scale-110 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Secure Form */}
          <div className="lg:col-span-3">
            <div className="glass-card p-8 relative overflow-hidden">
              {/* Form Security Badge */}
              <div className="absolute top-0 right-0 p-4 opacity-50 flex items-center gap-2 text-xs font-mono text-neon-green">
                <ShieldCheck className="h-4 w-4" /> SECURE_CHANNEL_ACTIVE
              </div>

              <h3 className="text-2xl font-bold mb-6 text-slate-800 dark:text-white mt-4 lg:mt-0">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300 font-mono">
                      $ USER_IDENTIFIER
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="input-glow w-full bg-slate-50 dark:bg-cyber-dark/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300 font-mono">
                      $ RETURN_ADDRESS
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="input-glow w-full bg-slate-50 dark:bg-cyber-dark/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300 font-mono">
                    $ PAYLOAD_CONTENT
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="input-glow w-full bg-slate-50 dark:bg-cyber-dark/50 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-all resize-none"
                    placeholder="Enter your transmission here..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="cyber-btn w-full flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin h-5 w-5 border-2 border-white/20 border-t-white rounded-full"></span>
                      ENCRYPTING & SENDING...
                    </span>
                  ) : submitted ? (
                    <span className="flex items-center gap-2 text-neon-green">
                      <ShieldCheck className="h-5 w-5" /> TRANSMISSION SUCCESSFUL
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="h-5 w-5" /> INITIALIZE TRANSMISSION
                    </span>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
