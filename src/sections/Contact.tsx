import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Check, Copy, Globe, Phone } from 'lucide-react';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';
import { SpotlightBentoCard, ParallaxLayer } from '../components/motion/ParallaxPrimitives';
import { portfolioData } from '../data/portfolio';

export function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const copyValue = (field: 'email' | 'phone', value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section-padding relative bg-band border-t border-hairline overflow-hidden">
      <div className="relative max-w-content">
        <SectionHeader
          label="Get In Touch"
          title="Let's Build Something Great"
          description="Have a project in mind? Let's discuss how I can help bring your vision to life."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 max-w-4xl mx-auto">
          <ParallaxLayer offset={20} className="min-w-0">
            <SpotlightBentoCard maxTilt={4} className="p-5 sm:p-6 md:p-7 glass-elevated">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5">Name *</label>
                    <input
                      id="name"
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-chip border border-hairline text-ink placeholder-ink-muted/60 focus:outline-none focus:border-tuscan focus:ring-1 focus:ring-tuscan/40 transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5">Email *</label>
                    <input
                      id="email"
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-chip border border-hairline text-ink placeholder-ink-muted/60 focus:outline-none focus:border-tuscan focus:ring-1 focus:ring-tuscan/40 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="company" className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5">Company</label>
                    <input
                      id="company"
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-chip border border-hairline text-ink placeholder-ink-muted/60 focus:outline-none focus:border-tuscan focus:ring-1 focus:ring-tuscan/40 transition-all"
                      placeholder="Company name"
                    />
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5">Budget Range</label>
                    <select
                      id="budget"
                      className="w-full px-4 py-3 rounded-xl bg-chip border border-hairline text-ink focus:outline-none focus:border-tuscan focus:ring-1 focus:ring-tuscan/40 transition-all"
                    >
                      <option value="" className="bg-canvas text-ink">Select budget</option>
                      <option value="<10k" className="bg-canvas text-ink">&lt; $10K</option>
                      <option value="10k-25k" className="bg-canvas text-ink">$10K - $25K</option>
                      <option value="25k-50k" className="bg-canvas text-ink">$25K - $50K</option>
                      <option value="50k+" className="bg-canvas text-ink">$50K+</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-mono uppercase tracking-wider text-ink-muted mb-1.5">Message *</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-chip border border-hairline text-ink placeholder-ink-muted/60 focus:outline-none focus:border-tuscan focus:ring-1 focus:ring-tuscan/40 transition-all resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full justify-center"
                  icon={submitted ? <Check className="w-5 h-5" /> : <Send className="w-5 h-5" />}
                >
                  {submitted ? 'Message Sent!' : 'Send Message'}
                </Button>
              </form>
            </SpotlightBentoCard>
          </ParallaxLayer>

          <ParallaxLayer offset={-16} className="space-y-5 min-w-0">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-5"
            >
              <SpotlightBentoCard maxTilt={5} className="p-6">
                <h3 className="text-lg font-semibold text-ink mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <button onClick={() => copyValue('email', portfolioData.email)} className="flex items-center gap-4 group w-full text-left cursor-pointer">
                    <div className="w-10 h-10 rounded-xl bg-chip border border-tuscan/30 flex items-center justify-center group-hover:border-tuscan transition-colors">
                      <Mail className="w-5 h-5 text-accent-ink" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-ink-muted">Email</p>
                      <p className="text-sm text-ink truncate">{portfolioData.email}</p>
                    </div>
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-accent-ink shrink-0" />
                    ) : (
                      <Copy className="w-4 h-4 text-ink-muted group-hover:text-accent-ink shrink-0 transition-colors" />
                    )}
                  </button>

                  <div className="flex items-center gap-4 group">
                    <a
                      href={`tel:${portfolioData.phone}`}
                      className="w-10 h-10 rounded-xl bg-chip border border-tuscan/30 flex items-center justify-center group-hover:border-tuscan transition-colors shrink-0"
                      aria-label="Call phone number"
                    >
                      <Phone className="w-5 h-5 text-accent-ink" />
                    </a>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-ink-muted">Phone</p>
                      <a href={`tel:${portfolioData.phone}`} className="text-sm text-ink hover:text-accent-ink transition-colors">
                        {portfolioData.phone}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue('phone', portfolioData.phone)}
                      aria-label="Copy phone number"
                      className="cursor-pointer"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="w-4 h-4 text-accent-ink shrink-0" />
                      ) : (
                        <Copy className="w-4 h-4 text-ink-muted group-hover:text-accent-ink shrink-0 transition-colors" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-chip border border-hairline flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-ink-muted" />
                    </div>
                    <div>
                      <p className="text-xs text-ink-muted">Location</p>
                      <p className="text-sm text-ink">{portfolioData.location}</p>
                    </div>
                  </div>
                </div>
              </SpotlightBentoCard>

              <SpotlightBentoCard maxTilt={5} className="p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-ink mb-4">Connect Online</h3>
                <div className="flex flex-wrap sm:flex-nowrap gap-2.5 sm:gap-3">
                  <a href={portfolioData.social[1].url} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[96px] flex items-center justify-center gap-2 p-3 rounded-xl bg-chip border border-hairline text-ink-muted hover:text-accent-ink hover:border-tuscan/50 transition-all">
                    <Globe className="w-4 h-4" />
                    <span className="text-sm">LinkedIn</span>
                  </a>
                  <a href={portfolioData.social[2].url} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-chip border border-hairline text-ink-muted hover:text-accent-ink hover:border-tuscan/50 transition-all">
                    <Globe className="w-4 h-4" />
                    <span className="text-sm">GitHub</span>
                  </a>
                  <a href={portfolioData.social[0].url} className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-chip border border-hairline text-ink-muted hover:text-accent-ink hover:border-tuscan/50 transition-all">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">Email</span>
                  </a>
                </div>
              </SpotlightBentoCard>

              <SpotlightBentoCard maxTilt={5} className="p-6">
                <h3 className="text-lg font-semibold text-ink mb-2">Availability</h3>
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-tuscan animate-pulse" />
                  <span className="text-sm text-ink-muted">Open to opportunities and freelance projects</span>
                </div>
              </SpotlightBentoCard>
            </motion.div>
          </ParallaxLayer>
        </div>
      </div>
    </section>
  );
}
