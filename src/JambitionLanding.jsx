import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, MessageSquare, Send, Zap, Cpu, 
  BarChart, ArrowRight, CheckCircle, Shield, 
  User, Linkedin, Mail, ChevronDown, Bot
} from 'lucide-react';

/* --- JAMBITION LOGO COMPONENT ---
  Ensure 'jambitionlogo.png' is in your public/assets folder.
  The image must be a PNG with a transparent background for the best effect.
*/
const JamLogo = ({ className = "h-10 w-auto" }) => (
  <img 
    src="jambitionlogo.png" 
    alt="Jambition Logo" 
    className={`object-contain ${className}`}
  />
);

/* --- NAVIGATION COMPONENT ---
*/
const Navbar = ({ setView, scrollToContact, currentView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = `fixed w-full z-50 transition-all duration-300 ${
    scrolled ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800 py-3' : 'bg-transparent py-5'
  }`;

  const handleNav = (view) => {
    setView(view);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          onClick={() => handleNav('home')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="transition-transform group-hover:scale-105">
            <JamLogo className="h-10 w-auto" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">
            JAMBITION
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => handleNav('home')} className={`text-sm font-medium hover:text-amber-400 transition-colors ${currentView === 'home' ? 'text-amber-400' : 'text-slate-300'}`}>Services</button>
          <button onClick={() => handleNav('about')} className={`text-sm font-medium hover:text-amber-400 transition-colors ${currentView === 'about' ? 'text-amber-400' : 'text-slate-300'}`}>About Me</button>
          <button 
            onClick={scrollToContact}
            className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold rounded-full transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)]"
          >
            Get Free Audit
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden text-white cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 p-6 flex flex-col gap-4 shadow-xl">
          <button onClick={() => handleNav('home')} className="text-left text-slate-300 hover:text-amber-400 text-lg">Services</button>
          <button onClick={() => handleNav('about')} className="text-left text-slate-300 hover:text-amber-400 text-lg">About Me</button>
          <button onClick={() => { scrollToContact(); setIsOpen(false); }} className="w-full py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-lg mt-2">Get Free Audit</button>
        </div>
      )}
    </nav>
  );
};

/* --- CHATBOT COMPONENT --- 
*/
const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! I\'m the Jambition Assistant. Ask me about our automation services or how we can help your agency scale.' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');

    // Simulated AI Delay
    setTimeout(() => {
      let botResponse = "That's a great question. I recommend scheduling a 30-minute consultation for a specific answer!";
      const lowerInput = userMsg.toLowerCase();

      if (lowerInput.includes('price') || lowerInput.includes('cost')) {
        botResponse = "We build custom solutions, so pricing varies based on complexity. However, our 30-minute consultation is completely free, as is our initial AI readiness audit.";
      } else if (lowerInput.includes('service') || lowerInput.includes('do')) {
        botResponse = "We specialize in no-code automations using n8n and Zapier, CRM integrations, and building custom AI agents to handle repetitive tasks.";
      } else if (lowerInput.includes('audit') || lowerInput.includes('consultation')) {
        botResponse = "The audit is the best way to start! We'll look at your current workflow and identify 3 immediate areas for automation. Fill out the form on this page to book it.";
      } else if (lowerInput.includes('who') || lowerInput.includes('founder')) {
        botResponse = "Jambition was founded by an industry veteran with 25+ years in IT and sales engineering (Oracle). He's passionate about turning chaos into clarity.";
      }

      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-80 sm:w-96 mb-4 overflow-hidden flex flex-col h-[400px]">
          <div className="bg-slate-800 p-4 border-b border-slate-700 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-amber-500" />
              <span className="font-bold text-white">Jambition AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white"><X size={18}/></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-900/95">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-br-none' 
                    : 'bg-slate-700 text-slate-200 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-3 bg-slate-800 border-t border-slate-700 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about automations..."
              className="flex-1 bg-slate-900 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-amber-500"
            />
            <button onClick={handleSend} className="bg-amber-500 hover:bg-amber-400 p-2 rounded-lg text-slate-900 transition-colors">
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white p-4 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all hover:scale-110"
      >
        <MessageSquare size={28} />
      </button>
    </div>
  );
};

/* --- SECTIONS & PAGES ---
*/

const Hero = ({ scrollToContact }) => (
  <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
    {/* Background Elements - Updated to Warm Tones */}
    <div className="absolute inset-0 bg-slate-950">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-900/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-900/20 rounded-full blur-[120px]" />
    </div>

    <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          Accepting New Clients
        </div>
        
        <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
          Jamming with <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-600">Ambition</span>
        </h1>
        
        <p className="text-xl text-slate-400 max-w-lg leading-relaxed border-l-2 border-amber-500/50 pl-6">
          A fusion of creative problem solving and relentless drive. I create no-code automations that clear your workload, capture every lead, and give you back time to focus on what actually grows your business.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button 
            onClick={scrollToContact}
            className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold text-lg rounded-xl transition-all shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] flex items-center justify-center gap-2 group"
          >
            Claim Free Audit
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <div className="flex items-center gap-4 px-6 py-4 text-slate-400 text-sm">
            <CheckCircle className="w-5 h-5 text-amber-500" />
            <span>Results in weeks, not months</span>
          </div>
        </div>
      </div>

      {/* Hero Graphic - Reverted to Original JSON Card */}
      <div className="relative hidden lg:block">
        <div className="relative z-10 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
          <div className="flex items-center justify-between mb-6 border-b border-slate-800 pb-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="text-xs text-slate-500 font-mono">workflow_automation.json</div>
          </div>
          <div className="space-y-4 font-mono text-sm">
            <div className="flex items-center gap-3 text-slate-300">
              <Zap className="text-yellow-400 w-4 h-4" /> 
              <span>Trigger: New Lead (Webform)</span>
            </div>
            <div className="h-6 w-0.5 bg-slate-700 ml-2" />
            <div className="flex items-center gap-3 text-slate-300">
              <Cpu className="text-orange-400 w-4 h-4" />
              <span>Action: AI Agent Qualify</span>
            </div>
            <div className="h-6 w-0.5 bg-slate-700 ml-2" />
             <div className="flex items-center gap-3 text-slate-300">
              <Mail className="text-amber-400 w-4 h-4" />
              <span>Action: Draft Personalized Email</span>
            </div>
            <div className="h-6 w-0.5 bg-slate-700 ml-2" />
            <div className="p-3 bg-green-900/20 border border-green-900/50 rounded text-green-400 flex items-center gap-2">
              <CheckCircle size={16} />
              <span>Status: Efficiency +400%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ServiceCard = ({ icon: Icon, title, desc }) => (
  <div className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800 hover:border-amber-500/50 transition-all hover:-translate-y-1 group">
    <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-500/20 transition-colors">
      <Icon className="w-6 h-6 text-amber-500" />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </div>
);

const Services = () => (
  <section className="py-24 bg-slate-950 relative">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Systems that scale.</h2>
        <p className="text-slate-400 max-w-2xl mx-auto">Stop drowning in manual data entry. We deploy intelligent systems that work 24/7.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <ServiceCard 
          icon={Cpu}
          title="Workflow Automation"
          desc="Custom workflows using Zapier and n8n that connect your disconnected apps. We turn chaos into linear, logical processes."
        />
        <ServiceCard 
          icon={Bot}
          title="AI Agents"
          desc="Deploy LLM-powered agents that can handle customer inquiries, draft content, and qualify leads while you sleep."
        />
        <ServiceCard 
          icon={BarChart}
          title="CRM Optimization"
          desc="Clean data is king. We integrate your CRM to ensure every touchpoint is captured and actionable insights are generated automatically."
        />
      </div>
    </div>
  </section>
);

const Contact = ({ formRef }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // In a real app, this would be an API call to ambition@jambition.io
  };

  return (
    <section ref={formRef} id="contact" className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-900">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-[80px]" />

          <div className="relative z-10 text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-4">Start Your Free AI Audit</h2>
            <p className="text-slate-400">
              Includes a 30-minute consultation with me. We'll identify your bottlenecks and propose a roadmap.
            </p>
          </div>

          {submitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Request Received!</h3>
              <p className="text-slate-400">Thanks for your interest. I'll be in touch shortly to schedule your session.</p>
              <button onClick={() => setSubmitted(false)} className="mt-8 text-amber-400 hover:text-amber-300 font-medium">Send another request</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Name</label>
                  <input required type="text" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Email Address</label>
                  <input required type="email" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" placeholder="john@company.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Company Name</label>
                <input required type="text" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" placeholder="Acme Inc." />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Ideas / Current Pain Points</label>
                <textarea rows="4" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors" placeholder="We spend too much time copying data from emails to spreadsheets..." />
              </div>
              
              <button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white font-bold py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] flex items-center justify-center gap-2">
                Book My Free Consultation
                <Send className="w-5 h-5" />
              </button>
              
              <p className="text-xs text-center text-slate-500 mt-4">
                Your data is secure. By submitting, you agree to our privacy policy.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const AboutPage = ({ scrollToContact }) => (
  <div className="pt-32 pb-20 min-h-screen bg-slate-950">
    <div className="max-w-4xl mx-auto px-6">
      <div className="mb-12">
        <span className="text-amber-500 font-bold tracking-wider uppercase text-sm">The Founder</span>
        <h1 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-8">Driving Innovation</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-6 text-lg text-slate-300 leading-relaxed">
          <p>
            I help businesses unlock efficiency through AI automation that actually works. With over 25 years in IT communications—including 11 years in carrier networks and another 11 as a sales engineer at Oracle—I've seen firsthand how the right systems can turn chaos into clarity.
          </p>
          <p>
            I build custom automations using tools like Zapier, n8n, and no-code workflows, often integrating CRMs and LLM agents to eliminate repetitive tasks and deliver fast, reliable results. My clients appreciate that I don't just design automations—I solve real problems quickly and explain them in plain language.
          </p>
          <div className="bg-slate-900 border-l-4 border-amber-500 p-6 my-8 rounded-r-xl">
            <p className="text-white font-medium italic">
              "This philosophy is at the core of Jambition, which stands for 'Jamming with Ambition' — a fusion of creative problem solving and relentless drive."
            </p>
          </div>
          <p>
            When I'm not mapping workflows, you'll usually find me cooking something experimental, sailing when the wind allows, or tending to my ever-growing collection of plants while my cat supervises. Technology drives me, but creating balance (and good food) keeps me sharp.
          </p>
        </div>

        <div className="space-y-6">
          {/* Headshot added here */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
            <img 
              src="headshotfiltered.jpg" 
              alt="Founder Headshot" 
              className="relative rounded-2xl shadow-2xl w-full object-cover border border-slate-800"
            />
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2">
              <User className="text-amber-500" size={20}/> Connect
            </h3>
            <div className="space-y-3">
              <a href="https://www.linkedin.com/in/joshua-mcclain-2162485/" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                <Linkedin size={18} /> LinkedIn Profile
              </a>
              <a href="mailto:ambition@jambition.io" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                <Mail size={18} /> ambition@jambition.io
              </a>
            </div>
          </div>

           <div className="bg-gradient-to-br from-amber-900/20 to-orange-900/20 p-6 rounded-2xl border border-amber-500/20">
            <h3 className="text-white font-bold mb-2">Ready to Jam?</h3>
            <p className="text-slate-400 text-sm mb-4">Let's discuss your automation needs.</p>
            <button 
              onClick={scrollToContact}
              className="w-full py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold rounded-lg hover:from-amber-400 hover:to-orange-500 transition-colors"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const LegalContent = ({ title, content }) => (
  <div className="pt-32 pb-20 min-h-screen bg-slate-950">
    <div className="max-w-3xl mx-auto px-6">
      <h1 className="text-4xl font-bold text-white mb-8">{title}</h1>
      <div className="prose prose-invert prose-slate">
        {content}
      </div>
    </div>
  </div>
);

const ConsentBanner = ({ setView }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('jambition-consent');
    if (!consent) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem('jambition-consent', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-slate-900 border-t border-slate-800 p-4 md:p-6 z-50 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      <div className="text-sm text-slate-300 max-w-2xl">
        We use cookies to ensure you get the best experience on our website. By continuing to visit this site you agree to our use of cookies.
        <button onClick={() => setView('privacy')} className="text-amber-400 hover:underline ml-2">Privacy Policy</button>
      </div>
      <div className="flex gap-3">
        <button onClick={accept} className="px-6 py-2 bg-white text-slate-950 font-bold rounded-lg hover:bg-slate-200 transition-colors">
          Accept
        </button>
      </div>
    </div>
  );
};

/* --- MAIN APP COMPONENT ---
*/
const App = () => {
  const [currentView, setView] = useState('home');
  const contactRef = useRef(null);

  const scrollToContact = () => {
    if (currentView !== 'home') {
      setView('home');
      setTimeout(() => {
        contactRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      contactRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const privacyContent = (
    <div className="space-y-4 text-slate-300">
      <p>Last updated: December 2025</p>
      <h3 className="text-xl font-bold text-white mt-6">1. Information We Collect</h3>
      <p>We collect information you provide directly to us via our contact forms, specifically your name, email address, and company details.</p>
      <h3 className="text-xl font-bold text-white mt-6">2. How We Use Information</h3>
      <p>We use the information we collect to communicate with you about our services, schedule consultations, and provide the requested audits.</p>
      <h3 className="text-xl font-bold text-white mt-6">3. Data Security</h3>
      <p>We implement reasonable security measures to protect your personal information.</p>
    </div>
  );

  const legalContent = (
    <div className="space-y-4 text-slate-300">
      <p>Jambition LLC.</p>
      <h3 className="text-xl font-bold text-white mt-6">Terms of Service</h3>
      <p>By accessing this website, you agree to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.</p>
      <h3 className="text-xl font-bold text-white mt-6">Disclaimer</h3>
      <p>The materials on Jambition's website are provided on an 'as is' basis. Jambition makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability.</p>
    </div>
  );

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 font-sans selection:bg-amber-500/30">
      <Navbar setView={setView} scrollToContact={scrollToContact} currentView={currentView} />

      <main>
        {currentView === 'home' && (
          <>
            <Hero scrollToContact={scrollToContact} />
            <Services />
            <div className="py-12 bg-slate-950 flex justify-center">
              <div className="bg-slate-900/50 px-8 py-4 rounded-full border border-slate-800 text-slate-500 text-sm">
                Trusted by forward-thinking founders
              </div>
            </div>
            <Contact formRef={contactRef} />
          </>
        )}
        
        {currentView === 'about' && (
          <AboutPage scrollToContact={scrollToContact} />
        )}

        {currentView === 'privacy' && (
          <LegalContent title="Privacy Policy" content={privacyContent} />
        )}

        {currentView === 'legal' && (
          <LegalContent title="Legal & Terms" content={legalContent} />
        )}
      </main>

      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <JamLogo className="h-8 w-auto" />
            <span className="text-slate-500 font-bold">JAMBITION LLC</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-500">
            <button onClick={() => setView('privacy')} className="hover:text-amber-400 transition-colors">Privacy Policy</button>
            <button onClick={() => setView('legal')} className="hover:text-amber-400 transition-colors">Legal</button>
            <span>© {new Date().getFullYear()} Jambition.io</span>
          </div>
        </div>
      </footer>

      <AIChatbot />
      <ConsentBanner setView={setView} />
    </div>
  );
};

export default App;