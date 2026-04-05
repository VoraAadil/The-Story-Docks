import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Users, Zap, Target, Mail, Phone, Instagram, Linkedin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CALENDLY_URL = "https://calendly.com/padmajad/121";
const LOGO_URL = "https://thestorydocks.com/wp-content/uploads/2026/03/TSD-LOGO-NEW-e1774531669191.jpeg";

const FadeUp = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number, key?: React.Key }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'ZAZ Reset', href: '#zaz-reset' },
    { name: 'How We Work', href: '#how-we-work' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Section 1 — Navigation Bar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md py-3 border-b border-brand-red/10' 
          : 'bg-white py-4'
      }`}>
        <div className="container-custom flex justify-between items-center">
          <a href="#" className="flex items-center">
            <img 
              src={LOGO_URL} 
              alt="The Story Docks" 
              className="h-10 md:h-12 w-auto object-contain" 
              referrerPolicy="no-referrer" 
            />
          </a>

          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-brand-grey hover:text-brand-red transition-colors font-medium text-sm">
                {link.name}
              </a>
            ))}
            <a 
              href={CALENDLY_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary py-2 px-5 text-sm"
            >
              Book a Call
            </a>
          </div>

          <button className="md:hidden text-brand-grey" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 bg-white border-b border-brand-red/10 shadow-xl md:hidden"
            >
              <div className="flex flex-col p-6 space-y-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    className="text-brand-grey text-lg font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href={CALENDLY_URL} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  Book a Call
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Section 2 — Hero */}
      <section className="relative min-h-[80vh] bg-near-black pt-28 pb-16 flex items-center overflow-hidden">
        <div className="container-custom grid md:grid-cols-12 gap-10 items-center relative z-10">
          <div className="md:col-span-7 space-y-6">
            <FadeUp>
              <span className="inline-block px-3 py-1 bg-brand-red/10 border border-brand-red/20 text-brand-red text-[11px] font-bold tracking-widest rounded-full uppercase">
                Mumbai · India · Global Reach
              </span>
            </FadeUp>
            
            <FadeUp delay={0.1}>
              <h1 className="text-white">
                Hire Right.<br />
                <span className="text-brand-red italic">Lead Better.</span><br />
                Grow Boldly.
              </h1>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="text-brand-grey text-lg max-w-lg leading-relaxed">
                Strategic HR consulting, leadership development, and founder advisory — all under one roof. Built for founders who are done guessing.
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <div className="flex flex-wrap gap-4 pt-2">
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Book a 20-Min Discovery Call
                </a>
                <a href="#services" className="btn-secondary">
                  See Our Services
                </a>
              </div>
            </FadeUp>

            <FadeUp delay={0.4}>
              <div className="flex flex-wrap gap-x-10 gap-y-4 pt-6 border-t border-white/10">
                {[
                  { label: "Double MBA", sub: "HR & IT" },
                  { label: "ISB Goldman Sachs", sub: "10,000 Women" },
                  { label: "5 Expert", sub: "Service lines" }
                ].map((stat, i) => (
                  <div key={i}>
                    <span className="block text-xl font-serif text-white">{stat.label}</span>
                    <span className="text-brand-grey text-[10px] uppercase tracking-widest font-bold">{stat.sub}</span>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          <div className="md:col-span-5 hidden md:block relative">
            <div className="space-y-4">
              <FadeUp delay={0.5}>
                <div className="glass-card-premium p-6 border-l-4 border-brand-red">
                  <span className="text-brand-red text-[10px] font-bold uppercase tracking-widest mb-1 block">⚡ Featured — Fastest ROI</span>
                  <h3 className="text-xl text-white mb-2 font-serif">ZAZ Corporate Reset Session</h3>
                  <p className="text-brand-grey text-sm leading-relaxed">For leadership teams that need clarity, not just a workshop. Book a call to explore fit.</p>
                </div>
              </FadeUp>
              <FadeUp delay={0.6}>
                <div className="glass-card-premium p-6 border-l-4 border-white/20 opacity-90">
                  <span className="text-brand-grey text-[10px] font-bold uppercase tracking-widest mb-1 block">Brand Narrative Sprint</span>
                  <h3 className="text-xl text-white mb-2 font-serif">Your Story, Sharpened</h3>
                  <p className="text-brand-grey text-sm leading-relaxed">A focused sprint to craft the brand narrative that makes clients say yes before your pitch.</p>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — About / Founder */}
      <section id="about" className="section-padding bg-warm-cream">
        <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
          <FadeUp>
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-brand-red text-[11px] font-bold uppercase tracking-widest block">The Founder</span>
                <h2>Someone who's been in the room where the decisions actually get made</h2>
              </div>
              
              <div className="card-premium p-8 border-t-4 border-brand-red">
                <h3 className="text-2xl text-near-black mb-1 font-serif">Padmaja</h3>
                <p className="text-brand-red font-bold text-xs tracking-wide mb-6 uppercase">Founder & Principal Consultant</p>
                <ul className="space-y-3">
                  {[
                    "Double MBA — HR & IT",
                    "ISB Goldman Sachs 10,000 Women Alumna",
                    "International Quality Crown Award Recipient",
                    "Certified Business Coach",
                    "Author, The Hustler's Heartbeat"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-brand-grey group">
                      <ArrowRight size={14} className="text-brand-red mt-1 flex-shrink-0" />
                      <span className="text-near-black/80 font-medium text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-brand-red/5 p-5 border border-brand-red/10 rounded-[10px] flex items-center gap-4">
                <div className="text-2xl">📖</div>
                <div>
                  <p className="text-near-black font-bold text-sm">Upcoming: The CEO's Success Prison</p>
                  <p className="text-brand-grey text-xs">Padmaja's second book, in progress</p>
                </div>
              </div>
            </div>
          </FadeUp>

          <div className="space-y-8">
            <FadeUp delay={0.2}>
              <div className="border-l-4 border-brand-red pl-6 py-2">
                <p className="text-2xl md:text-3xl font-serif italic text-brand-red leading-tight">
                  "Most hiring fails before the interview begins. Most leadership fails before the pressure arrives."
                </p>
              </div>
            </FadeUp>
            
            <FadeUp delay={0.3}>
              <div className="space-y-4 text-near-black/70">
                <p>The Story Docks exists because Padmaja spent years watching smart organisations make expensive mistakes — hiring for skills instead of fit, training for knowledge instead of capability, and building brands that couldn't explain their own value.</p>
                <p>We don't deliver programmes. We deliver perspective — and then we help you act on it. Every engagement is rooted in real-world experience, not consulting theory.</p>
              </div>
            </FadeUp>

            <FadeUp delay={0.4}>
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
                Start with a Conversation <ArrowRight size={18} />
              </a>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Section 4 — Services */}
      <section id="services" className="section-padding bg-white">
        <div className="container-custom">
          <FadeUp>
            <div className="grid md:grid-cols-2 gap-8 mb-12 items-end">
              <div>
                <span className="text-brand-red text-[11px] font-bold uppercase tracking-widest block mb-2">What We Do</span>
                <h2>Five ways we make your business work <span className="text-brand-red italic">better</span></h2>
              </div>
              <p className="text-brand-grey text-base">
                From your first hire to your leadership culture — The Story Docks covers every layer of building an organisation that actually performs.
              </p>
            </div>
          </FadeUp>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                id: '01',
                title: 'ZAZ Corporate Reset ★ FEATURED',
                desc: 'When your leadership team is moving fast but going nowhere, a Reset session cuts through the noise and restores strategic clarity — fast.',
                featured: true
              },
              {
                id: '02',
                title: 'Brand Narrative Sprint',
                desc: 'A focused, project-based engagement to uncover and sharpen your brand\'s true story — the one that makes the right clients lean in.'
              },
              {
                id: '03',
                title: 'Recruitment & Talent',
                desc: 'End-to-end recruitment support — from job design to final offer. We help you hire people who stay, perform, and grow with you.'
              },
              {
                id: '04',
                title: 'Leadership Development',
                desc: 'Bespoke programmes that develop leaders at every level — not off-the-shelf content, but training calibrated to your real challenges.'
              },
              {
                id: '05',
                title: 'Peer Advisory Board',
                desc: 'A confidential, structured board of founder peers — honest feedback, strategic challenge, and accountability from people who get it.'
              },
              {
                id: '?',
                title: 'Not sure which fits?',
                desc: 'Let\'s talk for 20 minutes. You\'ll know exactly where to start.',
                link: CALENDLY_URL,
                isCTA: true
              }
            ].map((service, i) => (
              <FadeUp key={i} delay={i * 0.05}>
                <div className={`card-premium p-8 h-full flex flex-col ${
                  service.featured ? 'border-brand-red/30 bg-brand-red/[0.01]' : ''
                }`}>
                  <span className={`text-2xl font-serif mb-4 block ${service.featured ? 'text-brand-red' : 'text-gray-300'}`}>{service.id}</span>
                  <h3 className="text-xl text-near-black mb-3 font-serif">{service.title}</h3>
                  <p className="text-brand-grey text-sm leading-relaxed mb-6 flex-grow">{service.desc}</p>
                  {service.isCTA && (
                    <a href={service.link} target="_blank" rel="noopener noreferrer" className="text-brand-red font-bold flex items-center gap-2 text-sm group">
                      calendly.com/padmajad/121 <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  )}
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 — ZAZ Reset Spotlight */}
      <section id="zaz-reset" className="section-padding bg-near-black text-white">
        <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
          <FadeUp>
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-brand-red text-[11px] font-bold uppercase tracking-widest block">Sub-Brand Spotlight</span>
                <h2 className="text-white">When the team is <span className="text-brand-red italic">exhausted</span> by the pace of their own ambition</h2>
                <p className="text-brand-grey text-base">
                  Zen After Zoom is the leadership clarity programme for founders and corporate teams who are technically succeeding — but privately running on empty.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: <Users className="text-brand-red" size={20} />,
                    title: "Designed for corporate teams",
                    sub: "High perceived value, short sales cycle — ideal for L&D budgets"
                  },
                  {
                    icon: <Zap className="text-brand-red" size={20} />,
                    title: "Founder Reset Programme",
                    sub: "A longer-arc engagement for founders who need more than a day off"
                  },
                  {
                    icon: <Target className="text-brand-red" size={20} />,
                    title: "Strategic clarity, not just wellbeing",
                    sub: "We integrate emotional reset with decision-making and leadership direction"
                  }
                ].map((feature, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="w-10 h-10 bg-white/5 rounded-[8px] flex items-center justify-center flex-shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-serif mb-1 text-white">{feature.title}</h4>
                      <p className="text-brand-grey text-xs">{feature.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="glass-card-premium p-8 border-t-4 border-brand-red">
              <span className="text-brand-red text-[11px] font-bold uppercase tracking-widest block mb-2">Book Your Call</span>
              <h3 className="text-2xl mb-3 font-serif">Your 20-Minute Discovery Call</h3>
              <p className="text-brand-grey text-sm mb-8">No pitch. No pressure. One honest conversation to figure out if — and how — we can help you.</p>
              
              <div className="space-y-5 mb-8">
                {[
                  { num: "1", text: "You share your biggest challenge right now" },
                  { num: "2", text: "We tell you honestly what we'd recommend" },
                  { num: "3", text: "We agree on a next step — or we don't." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <span className="w-7 h-7 rounded-full border border-brand-red/40 text-brand-red flex items-center justify-center text-xs font-bold">{step.num}</span>
                    <p className="text-white/90 text-sm">{step.text}</p>
                  </div>
                ))}
              </div>

              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-primary w-full block">
                Request Your Discovery Call <ArrowRight className="inline-block ml-2" size={18} />
              </a>
              <p className="text-center text-brand-grey text-[10px] mt-4 uppercase tracking-widest">padmaja@thestorydocks.com · +91 88505 50395</p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Section 6 — How We Work */}
      <section id="how-we-work" className="section-padding bg-warm-cream">
        <div className="container-custom text-center">
          <FadeUp>
            <div className="max-w-2xl mx-auto mb-12">
              <span className="text-brand-red text-[11px] font-bold uppercase tracking-widest block mb-2">How We Work</span>
              <h2>From first message to real results</h2>
              <p className="text-brand-grey text-base">Simple, fast, and built around your schedule.</p>
            </div>
          </FadeUp>

          <div className="relative grid md:grid-cols-4 gap-8">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-brand-red/20 z-0" />
            
            {[
              { num: "1", title: "Discovery Call", desc: "20-min conversation. You talk, we listen." },
              { num: "2", title: "Tailored Proposal", desc: "Specific scope, timeline, and investment." },
              { num: "3", title: "Delivery", desc: "We work with you — not at you." },
              { num: "4", title: "Outcomes", desc: "A sharper team, clearer story, or reset culture." }
            ].map((step, i) => (
              <FadeUp key={i} delay={i * 0.05}>
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 bg-white border border-brand-red/20 text-brand-red rounded-full flex items-center justify-center text-xl font-serif font-bold mb-5 shadow-md">
                    {step.num}
                  </div>
                  <h4 className="text-lg text-near-black mb-2 font-serif">{step.title}</h4>
                  <p className="text-brand-grey text-xs leading-relaxed max-w-[180px] mx-auto">{step.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 — Final CTA Strip */}
      <section className="section-padding bg-brand-red text-white text-center">
        <div className="container-custom max-w-3xl space-y-6">
          <FadeUp>
            <h2 className="text-white">Ready to stop guessing and <span className="italic">start building?</span></h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-white/90 text-lg">One conversation is all it takes to get clarity. Let's have it.</p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-brand-red px-10 py-4 rounded-[6px] font-bold text-lg hover:translate-y-[-2px] transition-all shadow-xl">
              Book a 20-Min Discovery Call
            </a>
          </FadeUp>
          <FadeUp delay={0.3}>
            <p className="text-white/70 text-xs tracking-widest uppercase">
              WhatsApp: <a href="https://wa.me/918850550395" className="underline hover:text-white transition-colors">+91 88505 50395</a>
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-near-black py-10 text-white border-t border-white/5">
        <div className="container-custom grid md:grid-cols-3 gap-10">
          <div className="space-y-4">
            <img src={LOGO_URL} alt="The Story Docks" className="h-10 brightness-0 invert opacity-80" referrerPolicy="no-referrer" />
            <p className="text-brand-grey text-sm leading-relaxed max-w-xs">
              Strategic HR consulting, leadership development, and founder advisory. Based in Mumbai.
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/zenafterzoom" target="_blank" rel="noopener noreferrer" className="text-brand-grey hover:text-brand-red transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-brand-grey hover:text-brand-red transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-brand-red">Services</h4>
            <ul className="space-y-2 text-sm">
              {['ZAZ Corporate Reset', 'Brand Narrative Sprint', 'Recruitment & Talent', 'Leadership Development', 'Peer Advisory Board'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-brand-grey hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-brand-red">Contact</h4>
            <div className="space-y-3 text-sm">
              <a href="mailto:padmaja@thestorydocks.com" className="flex items-center gap-3 text-brand-grey hover:text-white transition-colors">
                <Mail size={16} className="text-brand-red" /> padmaja@thestorydocks.com
              </a>
              <a href="tel:+918850550395" className="flex items-center gap-3 text-brand-grey hover:text-white transition-colors">
                <Phone size={16} className="text-brand-red" /> +91 88505 50395
              </a>
            </div>
          </div>
        </div>

        <div className="container-custom mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-brand-grey">
          <p>© 2026 The Story Docks · All Rights Reserved</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
