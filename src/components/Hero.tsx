import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ArrowRight, Menu, X, Layout } from 'lucide-react';

/**
 * КОМПОНЕНТ НАВИГАЦИИ (Sticky Navbar)
 */
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Система', href: '#system' },
    { name: 'Об авторе', href: '#about' },
    { name: 'Результаты', href: '#results' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/[0.03] backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-6 md:py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo Placeholder */}
        <a href="#" className="flex items-center space-x-2 group">
          <div className="w-8 h-8 bg-[#00C98D] flex items-center justify-center rounded-sm group-hover:rotate-12 transition-transform duration-300 group-hover:shadow-[0_0_15px_rgba(0,201,141,0.4)]">
            <Layout size={18} className="text-[#1E594F]" />
          </div>
          <div className="text-lg font-serif font-semibold tracking-tighter text-white uppercase">
            Your<span className="text-[#00C98D] font-medium italic translate-x-1 inline-block">Brand</span>
          </div>
        </a>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-[#00C98D] transition-colors duration-300">
              {link.name}
            </a>
          ))}
          <a 
            href="#quiz" 
            className="px-6 py-2.5 border border-[#00C98D] text-[#00C98D] hover:bg-[#00C98D] hover:text-[#16433B] transition-all duration-500 rounded-sm text-[10px] hover:shadow-[0_0_15px_rgba(0,201,141,0.3)]"
          >
            Начать тест
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2 -mr-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 right-0 bg-[#1E594F] border-b border-white/10 overflow-hidden md:hidden shadow-2xl"
          >
            <div className="flex flex-col p-8 space-y-6 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium uppercase tracking-[0.2em] text-white/80 hover:text-[#00C98D]"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#quiz" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-5 bg-[#16433B] border border-[#00C98D] text-[#00C98D] font-bold uppercase tracking-[0.2em] text-xs rounded-sm shadow-lg shadow-[#00C98D]/10"
              >
                Пройти отбор
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

/**
 * ГЛАВНЫЙ КОМПОНЕНТ HERO SECTION
 */
export const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-transparent text-white font-sans">
      <Navbar />
      
      {/* Glossy Reflections */}
      <div className="mirror-line w-full h-[1px] top-[20%] -left-[20%] opacity-20" />
      <div className="mirror-line w-full h-[1px] top-[40%] -left-[30%] opacity-10" />
      <div className="mirror-line w-full h-[1px] top-[60%] -left-[10%] opacity-15" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Content Left */}
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full glass-card mb-6 md:mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00C98D] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00C98D]"></span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/60">Система запущена 2024</span>
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif leading-[1.05] mb-6 md:mb-8 tracking-tight text-balance font-light">
                Бизнес на <span className="italic text-[#00C98D] font-medium">входящих</span> заявках, <span className="font-extralight opacity-60">а не на звонках друзьям</span>
              </h1>
              
              <p className="text-base md:text-lg lg:text-xl text-white/50 max-w-2xl mb-10 md:mb-14 leading-relaxed font-extralight tracking-wide">
                Постройте доходную команду с помощью готовой системы автоматизации и прозрачной партнерской модели. 
                Результат зависит от ваших действий, но вы получаете проверенный путь и поддержку.
              </p>

              {/* Benefits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-10 md:mb-12">
                {[
                  'Входящие вместо спама',
                  'Запуск за 72 часа',
                  'Автоматизация 80%'
                ].map((text, i) => (
                  <div key={i} className="flex items-center space-x-3 group">
                    <CheckCircle2 size={18} className="text-[#00C98D] shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] uppercase tracking-widest font-bold text-white/80">{text}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 mb-10">
                <a 
                  href="#quiz"
                  className="px-10 py-5 md:px-12 md:py-6 bg-white/5 backdrop-blur-md border border-[#00C98D] text-[#00C98D] font-black rounded-sm text-sm uppercase tracking-widest shadow-2xl shadow-[#00C98D]/10 hover:bg-[#00C98D] hover:text-[#071511] hover:-translate-y-1 transition-all duration-300 text-center hover:shadow-[0_0_25px_rgba(0,201,141,0.4)]"
                >
                  Пройти тест
                </a>
                
                <a 
                  href="https://t.me/edia_qwe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-4 text-white font-bold uppercase tracking-widest text-[11px] group py-4"
                >
                  <span className="border-b border-white/20 group-hover:border-[#00C98D] transition-colors pb-1">Получить план запуска</span>
                  <ArrowRight size={18} className="text-[#00C98D] group-hover:translate-x-2 transition-transform" />
                </a>
              </div>

              {/* Disclaimer */}
              <div className="flex items-start space-x-4 max-w-md">
                <div className="w-px h-10 bg-white/10 mt-1" />
                <p className="text-[10px] text-white/30 leading-relaxed uppercase tracking-widest">
                  Мы не приглашаем всех подряд. Нам важно, чтобы человек был готов работать по системе и доводить действия до результата.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Visual: Portrait/Mockup Placeholder */}
          <div className="hidden lg:col-span-5 xl:col-span-4 lg:flex justify-end relative">
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative w-full max-w-[360px]"
            >
              {/* Main Frame */}
              <div className="aspect-[3/4] border border-white/10 rounded-t-[160px] relative overflow-hidden glass-card p-1">
                <div className="absolute inset-0 bg-gradient-to-b from-[#00C98D]/10 to-transparent" />
                
                {/* Placeholder Content: Mockup Dashboard Style */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="space-y-4 mb-12">
                    <div className="h-2 w-24 bg-white/10 rounded-full" />
                    <div className="h-2 w-32 bg-white/10 rounded-full" />
                    <div className="h-2 w-20 bg-[#00C98D]/20 rounded-full" />
                  </div>
                  <div className="w-full h-48 glass-card rounded-xl flex items-center justify-center">
                     <Layout size={48} className="text-white/10" />
                  </div>
                </div>

                {/* Portrait Placeholder Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-full h-full bg-gradient-to-t from-[#071511] via-transparent to-transparent z-10" />
                   <div className="text-[200px] font-serif italic text-white/5 absolute -bottom-10 select-none">
                     P
                   </div>
                </div>
              </div>
              
              {/* Floating Stats Badge */}
              <motion.div 
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -left-16 glass-card p-8 rounded-sm shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] z-20"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#00C98D]/10 rounded-full flex items-center justify-center">
                    <CheckCircle2 size={24} className="text-[#00C98D]" />
                  </div>
                  <div>
                    <div className="text-3xl font-serif text-white mb-0.5">100%</div>
                    <div className="text-[9px] uppercase tracking-[0.2em] text-[#00C98D] font-bold">Автоматизация</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
