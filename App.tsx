
import React, { useState, useEffect, useRef } from 'react';
import { TRANSLATIONS, CASE_STUDIES } from './constants';
import { Language, Translation } from './types';
import { ChatService } from './services/geminiService';

// --- Components ---

const Navbar: React.FC<{ lang: Language, setLang: (l: Language) => void }> = ({ lang, setLang }) => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0B1226]/80 backdrop-blur-md border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#1FA58A] rounded-lg flex items-center justify-center font-bold text-xl text-white">B</div>
          <span className="font-bold text-lg hidden sm:block tracking-tight text-white">Bilal Awan</span>
        </div>
        
        <div className="flex items-center gap-6">
          <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
            <li><a href="#services" className="hover:text-[#1FA58A] transition-colors">Services</a></li>
            <li><a href="#work" className="hover:text-[#1FA58A] transition-colors">Work</a></li>
            <li><a href="#demo" className="hover:text-[#1FA58A] transition-colors">AI Demo</a></li>
            <li><a href="#contact" className="hover:text-[#1FA58A] transition-colors">Contact</a></li>
          </ul>
          
          <button 
            onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
            className="px-4 py-1.5 border border-[#1FA58A]/30 rounded-full text-xs font-bold hover:bg-[#1FA58A]/10 transition-all uppercase text-white"
            aria-label="Toggle Language"
          >
            {lang === 'en' ? 'اردو (Urdu)' : 'English'}
          </button>
        </div>
      </div>
    </nav>
  );
};

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: "Assalam-o-Alaikum! I'm Bilal's AI assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const chatService = useRef(new ChatService());

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    const botMsg = await chatService.current.sendMessage(userMsg);
    setMessages(prev => [...prev, { role: 'bot', text: botMsg || "I'm experiencing a temporary glitch. Please reach out to Bilal on WhatsApp!" }]);
    setIsTyping(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="w-[350px] sm:w-[400px] h-[500px] bg-[#16203D] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
          <div className="bg-[#1FA58A] p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">🤖</div>
              <div>
                <p className="text-sm font-bold">Bilal AI Assistant</p>
                <p className="text-[10px] opacity-80">Available Now</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:opacity-70">✕</button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0B1226]/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-[#1FA58A] text-white rounded-tr-none' : 'bg-white/10 text-gray-200 rounded-tl-none'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-3 rounded-2xl text-[10px] text-gray-400">Typing...</div>
              </div>
            )}
          </div>

          <div className="p-4 bg-[#0B1226] border-t border-white/10 flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question..."
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-[#1FA58A]"
            />
            <button onClick={handleSend} className="w-10 h-10 bg-[#1FA58A] rounded-full flex items-center justify-center text-white font-bold">➤</button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 bg-[#1FA58A] rounded-full shadow-2xl flex items-center justify-center text-3xl hover:scale-110 transition-transform cursor-pointer group"
          aria-label="Open Chat"
        >
          💬
        </button>
      )}
    </div>
  );
};

const Footer: React.FC = () => (
  <footer className="bg-[#050A18] py-16 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="col-span-2 text-white">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-10 h-10 bg-[#1FA58A] rounded flex items-center justify-center font-bold text-xl">B</div>
          <span className="font-bold text-xl">Bilal Awan</span>
        </div>
        <p className="text-gray-400 text-sm max-w-sm mb-8 leading-relaxed">
          Quetta-based Website & AI Chatbot Specialist delivering international-grade digital experiences for high-growth brands.
        </p>
        <div className="flex gap-6">
          {['YouTube', 'Instagram', 'LinkedIn'].map(social => (
            <a key={social} href="#" className="text-gray-500 hover:text-[#1FA58A] transition-colors text-sm font-medium">{social}</a>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-bold mb-6 text-xs uppercase tracking-[0.2em] text-gray-500">Navigation</h4>
        <ul className="space-y-4 text-sm text-gray-400">
          <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
          <li><a href="#work" className="hover:text-white transition-colors">Portfolio</a></li>
          <li><a href="#demo" className="hover:text-white transition-colors">AI Demo</a></li>
          <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-6 text-xs uppercase tracking-[0.2em] text-gray-500">Get in Touch</h4>
        <p className="text-sm text-gray-400 mb-2">Quetta, Balochistan, PK</p>
        <a href="tel:03360680787" className="text-lg font-bold text-white mb-2 block hover:text-[#1FA58A] transition-colors">03360680787</a>
        <a href="mailto:awanb2571@gmail.com" className="text-sm text-[#1FA58A] font-medium hover:underline">awanb2571@gmail.com</a>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[11px] text-gray-600 gap-4">
      <p>© 2024 Bilal Awan — The Content Creator. All rights reserved.</p>
      <div className="flex gap-6 uppercase tracking-widest">
        <a href="#" className="hover:text-gray-400">Privacy</a>
        <a href="#" className="hover:text-gray-400">Terms</a>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const t = TRANSLATIONS[lang];
  const isUrdu = lang === 'ur';

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`bg-[#0B1226] min-h-screen text-white selection:bg-[#1FA58A]/30 ${isUrdu ? 'urdu-font' : ''}`} dir={isUrdu ? 'rtl' : 'ltr'}>
      <Navbar lang={lang} setLang={setLang} />
      
      {/* Hero Section */}
      <section id="hero" className="pt-40 pb-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Side: Text Content */}
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1FA58A]/10 border border-[#1FA58A]/20 rounded-full text-[#1FA58A] text-[10px] font-black mb-8 tracking-[0.2em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1FA58A] animate-pulse"></span>
              SMIT & NAVTTC Certified
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-bold mb-8 leading-[1.05] tracking-tight">
              {t.hero.headline}
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              {t.hero.subheadline}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-8 items-center justify-center lg:justify-start">
              <button 
                onClick={scrollToContact}
                className="group relative px-10 py-5 bg-[#1FA58A] hover:bg-[#198d76] rounded-2xl font-bold text-lg transition-all shadow-2xl shadow-[#1FA58A]/30 active:scale-95 flex items-center gap-3 overflow-hidden"
              >
                <span className="relative z-10">{t.hero.primaryCTA}</span>
                <span className="relative z-10 text-xl group-hover:translate-x-1 transition-transform">→</span>
              </button>
              
              <a href="tel:03360680787" className="flex flex-col items-center lg:items-start group">
                <p className="text-[10px] uppercase font-black text-gray-500 tracking-[0.3em] mb-1 group-hover:text-[#1FA58A] transition-colors">Direct Support</p>
                <p className="text-2xl font-bold text-white group-hover:text-[#1FA58A] transition-colors tracking-tight">03360680787</p>
              </a>
            </div>

            <div className="mt-16 flex items-center justify-center lg:justify-start gap-4 text-xs text-gray-500 font-bold uppercase tracking-widest">
              <div className="flex -space-x-3">
                {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0B1226] bg-gray-700"></div>)}
              </div>
              {t.hero.trust}
            </div>
          </div>

          {/* Right Side: Primary Image (Updated with provided user image) */}
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-[3rem] overflow-hidden border-[12px] border-white/5 shadow-3xl float-animation aspect-square max-w-lg mx-auto lg:max-w-none bg-[#16203D]">
              <img 
                src="https://raw.githubusercontent.com/stackblitz/stackblitz-images/main/bilal-awan.jpg" 
                alt="Bilal Awan — Professional Portrait" 
                className="w-full h-full object-cover transition-all duration-1000 ease-in-out" 
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/1200/1200?random=10";
                }}
              />
            </div>
            {/* Background Aesthetic Orbs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-[#1FA58A]/10 blur-[120px] rounded-full -z-10"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#1FA58A]/20 blur-3xl rounded-full -z-10"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">{t.services.title}</h2>
            <div className="w-32 h-2 bg-[#1FA58A] mx-auto rounded-full shadow-lg shadow-[#1FA58A]/20"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {t.services.items.map((service, i) => (
              <div key={i} className="group bg-[#16203D] border border-white/5 p-12 rounded-[3.5rem] hover:border-[#1FA58A]/50 transition-all hover:bg-[#1b2646] flex flex-col shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 text-8xl font-black italic select-none">0{i+1}</div>
                <div className="w-20 h-20 bg-[#1FA58A]/10 rounded-[2rem] flex items-center justify-center text-5xl mb-10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  {i === 0 ? '🤖' : i === 1 ? '🎬' : '🎨'}
                </div>
                <h3 className="text-3xl font-bold mb-6 tracking-tight leading-tight">{service.title}</h3>
                <p className="text-gray-400 text-base mb-10 leading-relaxed flex-1">
                  {service.description}
                </p>
                <div className="space-y-4 mb-12 border-t border-white/10 pt-8">
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 text-sm font-medium text-gray-300">
                      <div className="w-5 h-5 rounded-full bg-[#1FA58A]/20 flex items-center justify-center text-[10px] text-[#1FA58A] font-bold">✓</div>
                      {item}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center bg-black/40 px-6 py-5 rounded-[2rem] border border-white/5">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">Duration</span>
                    <span className="text-xs font-bold text-white uppercase">{service.timeline}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">Investment</span>
                    <span className="text-xl font-black text-[#1FA58A]">{service.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="work" className="py-32 px-6 bg-[#080E1E] scroll-mt-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10">
            <div className="max-w-3xl">
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">Elite Portfolio</h2>
              <p className="text-gray-400 text-xl font-medium leading-relaxed">Showcasing measurable growth and high-performance digital solutions across continents.</p>
            </div>
            <a href="#contact" className="px-8 py-4 border-2 border-white/10 rounded-2xl font-bold hover:bg-white/5 transition-all text-sm uppercase tracking-widest">Explore Full Deck</a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {CASE_STUDIES.map((study) => (
              <div key={study.id} className="bg-[#16203D] border border-white/10 p-12 rounded-[4rem] hover:shadow-3xl hover:shadow-[#1FA58A]/5 transition-all flex flex-col group relative">
                <div className="flex items-center justify-between mb-10">
                  <span className="px-5 py-2 bg-white/5 rounded-full text-[10px] uppercase font-black text-gray-400 border border-white/5 tracking-widest">{study.clientType}</span>
                  <div className="w-4 h-4 rounded-full bg-[#1FA58A] shadow-lg shadow-[#1FA58A]/40"></div>
                </div>
                <h3 className="text-3xl font-bold mb-8 leading-[1.2] group-hover:text-[#1FA58A] transition-colors">{study.title}</h3>
                <div className="space-y-8 mb-12 flex-1">
                  <div className="p-6 bg-black/40 rounded-3xl border border-white/5">
                    <p className="text-[10px] uppercase font-black text-[#1FA58A] mb-3 tracking-[0.2em]">The Objective</p>
                    <p className="text-gray-400 text-sm leading-relaxed font-medium">{study.challenge}</p>
                  </div>
                  <div className="p-6 bg-black/40 rounded-3xl border border-white/5">
                    <p className="text-[10px] uppercase font-black text-[#1FA58A] mb-3 tracking-[0.2em]">The Execution</p>
                    <p className="text-gray-400 text-sm leading-relaxed font-medium">{study.solution}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {study.metrics.map((metric, midx) => (
                    <div key={midx} className="bg-[#1FA58A]/5 p-5 rounded-[2.5rem] text-center border border-[#1FA58A]/10">
                      <p className="text-4xl font-black text-[#1FA58A] tracking-tighter">{metric.value}</p>
                      <p className="text-[9px] text-gray-500 uppercase font-black mt-2 tracking-widest opacity-80">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Demo Section */}
      <section id="demo" className="py-32 px-6 scroll-mt-24">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-[#1FA58A]/20 via-[#16203D] to-[#0B1226] p-16 md:p-24 rounded-[5rem] border border-white/10 text-center shadow-inner relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
             <div className="grid grid-cols-10 h-full w-full gap-4">
               {Array.from({length: 100}).map((_, i) => <div key={i} className="border border-white/10 rounded-full"></div>)}
             </div>
          </div>
          <div className="relative z-10">
            <div className="w-28 h-28 bg-[#1FA58A] rounded-[2.5rem] flex items-center justify-center text-6xl mx-auto mb-12 shadow-3xl shadow-[#1FA58A]/50">🤖</div>
            <h2 className="text-4xl md:text-6xl font-bold mb-10 tracking-tight">Experience Intelligence</h2>
            <p className="text-gray-300 text-xl md:text-2xl mb-16 leading-relaxed max-w-3xl mx-auto font-medium">
              Don't just take my word for it. Launch my specialized AI agent below to see how I integrate custom LLM logic into user workflows.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              {['Gemini 3 Flash', 'Zero Latency', 'Multi-Modal', 'RAG Native'].map(tag => (
                <span key={tag} className="px-8 py-4 bg-white/5 rounded-3xl text-sm font-black border border-white/10 tracking-widest uppercase text-gray-400">{tag}</span>
              ))}
            </div>
            <button 
              onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })}
              className="mt-16 px-12 py-5 bg-white text-[#0B1226] rounded-2xl font-black text-lg hover:scale-105 transition-transform"
            >
              Start Chat Demo
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-[#080E1E] scroll-mt-24">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24 lg:gap-32">
          
          <div className="flex-1 lg:pt-16">
            <h2 className="text-6xl lg:text-[6.5rem] font-bold mb-10 leading-none tracking-tighter">{t.contact.title}</h2>
            <p className="text-gray-400 text-2xl mb-16 leading-relaxed font-medium">
              Turning visionary ideas into digital reality. Reach out today and let's start the conversation.
            </p>
            
            <div className="space-y-8">
              <a href="tel:03360680787" className="flex items-center gap-10 p-10 bg-white/5 rounded-[3rem] border border-white/5 group hover:border-[#1FA58A]/30 transition-all">
                <div className="w-20 h-20 bg-[#1FA58A]/10 rounded-[2rem] flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">📞</div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-black tracking-[0.4em] mb-2">Primary Line</p>
                  <p className="text-3xl font-bold text-white tracking-tight">03360680787</p>
                </div>
              </a>
              <a href="mailto:awanb2571@gmail.com" className="flex items-center gap-10 p-10 bg-white/5 rounded-[3rem] border border-white/5 group hover:border-[#1FA58A]/30 transition-all">
                <div className="w-20 h-20 bg-[#1FA58A]/10 rounded-[2rem] flex items-center justify-center text-4xl group-hover:scale-110 transition-transform">📧</div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-black tracking-[0.4em] mb-2">Direct Mail</p>
                  <p className="text-3xl font-bold text-white tracking-tight">awanb2571@gmail.com</p>
                </div>
              </a>
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-[#16203D] p-12 lg:p-20 rounded-[5rem] border border-white/10 shadow-4xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#1FA58A]/10 blur-3xl -z-0"></div>
              <form className="relative z-10 space-y-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="group">
                    <label className="block text-[11px] font-black uppercase text-gray-500 mb-4 tracking-[0.3em] group-focus-within:text-[#1FA58A] transition-colors">{t.contact.form.name}</label>
                    <input type="text" placeholder="John Doe" className="w-full bg-[#0B1226] border border-white/10 rounded-2xl px-8 py-5 text-base text-white focus:outline-none focus:border-[#1FA58A] transition-all placeholder:text-gray-700" />
                  </div>
                  <div className="group">
                    <label className="block text-[11px] font-black uppercase text-gray-500 mb-4 tracking-[0.3em] group-focus-within:text-[#1FA58A] transition-colors">{t.contact.form.company}</label>
                    <input type="text" placeholder="Acme Inc." className="w-full bg-[#0B1226] border border-white/10 rounded-2xl px-8 py-5 text-base text-white focus:outline-none focus:border-[#1FA58A] transition-all placeholder:text-gray-700" />
                  </div>
                </div>
                <div className="group">
                  <label className="block text-[11px] font-black uppercase text-gray-500 mb-4 tracking-[0.3em] group-focus-within:text-[#1FA58A] transition-colors">{t.contact.form.email}</label>
                  <input type="email" placeholder="john@company.com" className="w-full bg-[#0B1226] border border-white/10 rounded-2xl px-8 py-5 text-base text-white focus:outline-none focus:border-[#1FA58A] transition-all placeholder:text-gray-700" />
                </div>
                <div className="group">
                  <label className="block text-[11px] font-black uppercase text-gray-500 mb-4 tracking-[0.3em] group-focus-within:text-[#1FA58A] transition-colors">{t.contact.form.message}</label>
                  <textarea rows={5} placeholder="What can we build together?" className="w-full bg-[#0B1226] border border-white/10 rounded-2xl px-8 py-5 text-base text-white focus:outline-none focus:border-[#1FA58A] transition-all placeholder:text-gray-700 resize-none"></textarea>
                </div>
                <button type="submit" className="w-full py-6 bg-[#1FA58A] hover:bg-[#198d76] rounded-2xl font-black text-xl transition-all shadow-3xl shadow-[#1FA58A]/40 active:scale-[0.98] uppercase tracking-[0.2em]">
                  {t.contact.form.submit}
                </button>
                <div className="text-center">
                   <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Typical response time: &lt; 4 Hours</p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatWidget />
    </div>
  );
}
