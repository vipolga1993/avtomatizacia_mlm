import React from 'react';
import { Layout, Send } from 'lucide-react';

/**
 * КОМПОНЕНТ ПОДВАЛА (Footer)
 */
export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Система', href: '#system' },
    { name: 'Результаты', href: '#results' },
    { name: 'Обо мне', href: '#about' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <footer className="bg-transparent text-white pt-20 pb-10 md:pt-24 md:pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Glossy Reflection */}
      <div className="mirror-line w-full h-[1px] top-[10%] left-[40%] opacity-10" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 mb-16 md:mb-20">
          
          {/* Brand & Description */}
          <div className="md:col-span-5">
            <div className="flex items-center space-x-3 mb-6 md:mb-8">
              <div className="w-10 h-10 bg-[#00C98D] flex items-center justify-center rounded-sm shadow-[0_0_15px_rgba(0,201,141,0.3)]">
                <Layout size={20} className="text-[#071511]" />
              </div>
              <span className="text-xl font-serif tracking-widest uppercase font-light">EDIA <span className="text-[#00C98D] italic font-medium">SYSTEM</span></span>
            </div>
            <p className="text-sm md:text-base text-white/30 font-extralight leading-relaxed max-w-sm mb-8 tracking-wide">
              Система для современного MLM-бизнеса: привлечение, запуск, обучение и рост команды без хаоса и ручной рутины.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#00C98D] font-bold mb-6 md:mb-8">Навигация</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-xs md:text-sm text-white/40 hover:text-[#00C98D] transition-colors duration-300 font-extralight tracking-[0.2em] uppercase"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div className="md:col-span-4">
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-[#00C98D] font-bold mb-6 md:mb-8">Связаться</h4>
            <div className="space-y-6">
              <a 
                href="https://t.me/edia_qwe" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center space-x-4"
              >
                <div className="w-12 h-12 rounded-full border border-white/10 glass-card flex items-center justify-center group-hover:border-[#00C98D] transition-all duration-500 shrink-0">
                  <Send size={18} className="text-white/40 group-hover:text-[#00C98D] transition-colors" />
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-widest text-white/20 mb-1 font-bold">Telegram</div>
                  <div className="text-sm text-white/60 group-hover:text-white transition-colors tracking-widest font-extralight">@edia_qwe</div>
                </div>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-10 md:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white/20 font-medium text-center md:text-left">
            © {currentYear} EDIA SYSTEM. Все права защищены.
          </div>
          
          <div className="flex items-center space-x-6 md:space-x-8">
            <a href="#" className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white/20 hover:text-[#00C98D] transition-colors">Политика конфиденциальности</a>
            <div className="hidden md:block w-1 h-1 bg-white/10 rounded-full" />
            <div className="hidden md:block text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white/10 italic">Systemic Business Model</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
