import React, { useState } from 'react';
import { Send, Plus, Minus, ArrowRight, Sparkles } from 'lucide-react';
import GreekPattern from './GreekPattern';

const Contact: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const faqs = [
    {
      id: "I",
      question: "What is the timeline for a digital monument?",
      answer: "Like Rome, digital empires are not built in a day. A standard artifact takes 4-8 weeks to forge, depending on the complexity of the rites and the depth of the archives."
    },
    {
      id: "II",
      question: "Do you offer ongoing temple maintenance?",
      answer: "Ideally, a monument stands eternal. Practically, code requires care. We offer monthly rituals (maintenance packages) to ensure your platform remains pristine against the eroding winds of the web."
    },
    {
      id: "III",
      question: "What currency do you accept?",
      answer: "We trade in all major mortal currencies (USD, EUR) and select crypto-drachmas (ETH, BTC). Value is exchanged for value; the oracle does not work for free."
    },
    {
      id: "IV",
      question: "How do we begin the collaboration?",
      answer: "Inscribe your details in the form to the left. Our scribes will review your request and send a raven (email) within 24 solar hours to schedule a consultation."
    }
  ];

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <section className="relative min-h-screen bg-myth-black py-24 px-6 md:px-12 flex items-center justify-center overflow-hidden border-t border-myth-gold/10">
      
      {/* --- BACKGROUND LAYERS --- */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#1a1a1c_0%,_#050505_60%)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-noise opacity-15 mix-blend-overlay pointer-events-none"></div>
      
      {/* Giant Background Typography */}
      <div className="absolute top-0 left-0 text-[20vw] leading-none font-cinzel font-black text-myth-gold/5 select-none pointer-events-none z-0">
          Ω
      </div>
      <div className="absolute bottom-0 right-0 text-[20vw] leading-none font-cinzel font-black text-white/5 select-none pointer-events-none z-0 translate-y-1/3">
          Σ
      </div>

      {/* Floating Constellation Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 z-0">
          <line x1="10%" y1="10%" x2="30%" y2="30%" stroke="#d4af37" strokeWidth="1" strokeDasharray="5 5" />
          <circle cx="10%" cy="10%" r="2" fill="#d4af37" />
          <circle cx="30%" cy="30%" r="2" fill="#d4af37" />
          
          <line x1="80%" y1="60%" x2="60%" y2="80%" stroke="#fff" strokeWidth="1" strokeDasharray="5 5" />
          <circle cx="80%" cy="60%" r="2" fill="#fff" />
          <circle cx="60%" cy="80%" r="2" fill="#fff" />
      </svg>


      {/* --- MAIN CONTAINER: The Tablet of Destinies --- */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-24">
          
          {/* --- LEFT COLUMN: THE FORM --- */}
          <div className="relative group">
              {/* Form Header */}
              <div className="mb-12">
                  <div className="flex items-center gap-4 mb-4">
                      <Sparkles className="w-5 h-5 text-myth-gold animate-pulse" />
                      <span className="font-mono text-myth-gold text-xs tracking-[0.3em] uppercase">Transmission</span>
                  </div>
                  <h2 className="text-5xl md:text-6xl font-cinzel text-myth-cream">
                      INITIATE <br/> <span className="text-myth-gold">CONTACT</span>
                  </h2>
              </div>

              {/* The Input Fields */}
              <form className="space-y-12">
                  
                  {/* Name Input */}
                  <div className="relative">
                      <input 
                        type="text" 
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                        className="w-full bg-transparent border-b border-white/20 py-4 text-2xl font-cormorant text-myth-cream focus:outline-none focus:border-myth-gold transition-colors peer placeholder-transparent"
                        placeholder="Your Name"
                        id="name"
                      />
                      <label 
                        htmlFor="name"
                        className={`absolute left-0 transition-all duration-300 pointer-events-none uppercase tracking-widest text-xs font-mono
                            ${formState.name ? '-top-6 text-myth-gold' : 'top-4 text-white/40 peer-focus:-top-6 peer-focus:text-myth-gold'}
                        `}
                      >
                          Identify Yourself
                      </label>
                  </div>

                  {/* Email Input */}
                  <div className="relative">
                      <input 
                        type="email" 
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                        className="w-full bg-transparent border-b border-white/20 py-4 text-2xl font-cormorant text-myth-cream focus:outline-none focus:border-myth-gold transition-colors peer placeholder-transparent"
                        placeholder="Your Email"
                        id="email"
                      />
                      <label 
                        htmlFor="email"
                        className={`absolute left-0 transition-all duration-300 pointer-events-none uppercase tracking-widest text-xs font-mono
                            ${formState.email ? '-top-6 text-myth-gold' : 'top-4 text-white/40 peer-focus:-top-6 peer-focus:text-myth-gold'}
                        `}
                      >
                          Return Coordinates
                      </label>
                  </div>

                  {/* Message Input */}
                  <div className="relative">
                      <textarea 
                        rows={1}
                        value={formState.message}
                        onChange={(e) => setFormState({...formState, message: e.target.value})}
                        className="w-full bg-transparent border-b border-white/20 py-4 text-2xl font-cormorant text-myth-cream focus:outline-none focus:border-myth-gold transition-colors peer placeholder-transparent resize-none overflow-hidden"
                        placeholder="Your Message"
                        id="message"
                        onInput={(e) => {
                            const target = e.target as HTMLTextAreaElement;
                            target.style.height = 'auto';
                            target.style.height = target.scrollHeight + 'px';
                        }}
                      ></textarea>
                      <label 
                        htmlFor="message"
                        className={`absolute left-0 transition-all duration-300 pointer-events-none uppercase tracking-widest text-xs font-mono
                            ${formState.message ? '-top-6 text-myth-gold' : 'top-4 text-white/40 peer-focus:-top-6 peer-focus:text-myth-gold'}
                        `}
                      >
                          The Prophecy
                      </label>
                  </div>

                  {/* Submit Button */}
                  <button type="button" className="group relative inline-flex items-center gap-4 py-4 px-8 overflow-hidden bg-transparent border border-myth-gold/30 hover:border-myth-gold transition-all duration-500">
                      {/* Hover Fill Effect */}
                      <div className="absolute inset-0 w-full h-full bg-myth-gold/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                      
                      <span className="relative font-cinzel font-bold text-myth-gold tracking-[0.2em]">TRANSMIT</span>
                      <ArrowRight className="relative w-5 h-5 text-myth-gold group-hover:translate-x-2 transition-transform duration-300" />
                  </button>

              </form>

              {/* Decorative Corner */}
              <div className="absolute -left-8 -top-8 w-16 h-16 border-t border-l border-myth-gold/20 pointer-events-none"></div>
          </div>


          {/* --- RIGHT COLUMN: THE FAQ ARCHIVE --- */}
          <div className="relative mt-20 lg:mt-0">
              {/* FAQ Header */}
              <div className="mb-12 flex flex-col items-start">
                  <span className="font-mono text-white/40 text-xs tracking-[0.3em] uppercase mb-4">The Archives</span>
                  <h3 className="text-4xl md:text-5xl font-cinzel text-myth-cream">
                      COMMON <br/> QUERIES
                  </h3>
              </div>

              {/* Accordion List */}
              <div className="space-y-6">
                  {faqs.map((faq, index) => {
                      const isActive = activeFaq === index;
                      return (
                        <div 
                            key={index}
                            className={`group relative border-b ${isActive ? 'border-myth-gold' : 'border-white/10'} transition-colors duration-500 cursor-pointer`}
                            onClick={() => toggleFaq(index)}
                        >
                            <div className="py-6 flex items-start gap-6">
                                {/* Roman Numeral ID */}
                                <span className={`font-cinzel text-sm transition-colors duration-300 pt-1 ${isActive ? 'text-myth-gold' : 'text-white/30 group-hover:text-myth-gold'}`}>
                                    {faq.id}.
                                </span>
                                
                                <div className="flex-1">
                                    <h4 className={`font-cinzel text-xl md:text-2xl transition-colors duration-300 ${isActive ? 'text-myth-cream' : 'text-myth-cream/60 group-hover:text-myth-cream'}`}>
                                        {faq.question}
                                    </h4>
                                    
                                    {/* Answer Panel */}
                                    <div 
                                        className={`grid transition-all duration-500 ease-in-out ${isActive ? 'grid-rows-[1fr] opacity-100 mt-4 pb-2' : 'grid-rows-[0fr] opacity-0'}`}
                                    >
                                        <div className="overflow-hidden">
                                            <p className="font-cormorant text-lg text-myth-cream/80 leading-relaxed italic border-l border-myth-gold/30 pl-4">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Toggle Icon */}
                                <div className={`pt-1 transition-transform duration-500 ${isActive ? 'rotate-180' : 'rotate-0'}`}>
                                    {isActive ? (
                                        <Minus className="w-5 h-5 text-myth-gold" />
                                    ) : (
                                        <Plus className="w-5 h-5 text-white/30 group-hover:text-myth-gold" />
                                    )}
                                </div>
                            </div>
                        </div>
                      );
                  })}
              </div>
              
              {/* Decorative Corner */}
              <div className="absolute -right-8 -bottom-8 w-16 h-16 border-b border-r border-myth-gold/20 pointer-events-none"></div>
          </div>

      </div>

      {/* --- BOTTOM DECOR --- */}
      <div className="absolute bottom-8 left-0 w-full flex justify-center opacity-30">
          <GreekPattern className="w-64 h-4 text-myth-gold" />
      </div>

    </section>
  );
};

export default Contact;