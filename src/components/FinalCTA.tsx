import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

/**
 * КОМПОНЕНТ ФИНАЛЬНОГО CTA (Final Call to Action)
 */
export const FinalCTA = () => {
  return (
    <section id="cta" className="py-24 md:py-40 bg-transparent text-white overflow-hidden relative">
      {/* Glossy Reflection */}
      <div className="mirror-line w-full h-[1px] top-[10%] left-[20%] opacity-15" />
      <div className="mirror-line w-full h-[1px] bottom-[20%] right-[20%] opacity-10" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-card mb-8 md:mb-10">
            <CheckCircle2 size={14} className="text-[#00C98D]" />
            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold text-white/50">Готовы к следующему шагу?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] mb-8 md:mb-10 tracking-tight font-light">
            Проверьте, подходит ли вам <br />
            <span className="italic text-[#00C98D] font-medium">этот формат работы</span>
          </h2>
          
          <p className="text-lg md:text-2xl text-white/50 font-extralight mb-8 max-w-3xl mx-auto leading-relaxed tracking-wide">
            Если вам близок системный подход без хаоса, спама и давления — сделайте следующий шаг и посмотрите, как можно стартовать именно в вашем случае.
          </p>
          
          <p className="text-[10px] md:text-xs text-white/30 font-extralight mb-12 md:mb-16 max-w-2xl mx-auto leading-relaxed uppercase tracking-[0.2em]">
            Мы не приглашаем в команду всех подряд. Нам важно, чтобы человек был готов работать по системе, учиться и доводить действия до результата.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-8 mb-12">
            <motion.a
              href="#quiz"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-10 py-5 md:px-12 md:py-6 glass-card border-[#00C98D] text-[#00C98D] font-black rounded-sm text-xs md:text-sm uppercase tracking-[0.2em] shadow-2xl shadow-[#00C98D]/10 hover:bg-[#00C98D] hover:text-[#071511] transition-all duration-300 text-center hover:shadow-[0_0_30px_rgba(0,201,141,0.4)]"
            >
              Пройти тест
            </motion.a>
            
            <motion.a
              href="https://t.me/edia_qwe"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 5 }}
              className="flex items-center space-x-4 text-white font-bold uppercase tracking-[0.2em] text-[10px] md:text-[11px] group py-4"
            >
              <span className="border-b border-white/20 group-hover:border-[#00C98D] transition-colors pb-1">Получить план запуска</span>
              <ArrowRight size={20} className="text-[#00C98D] group-hover:translate-x-2 transition-transform" />
            </motion.a>
          </div>

          <div className="flex flex-col items-center space-y-4">
            <div className="w-px h-12 bg-gradient-to-b from-[#00C98D]/50 to-transparent" />
            <p className="text-[9px] md:text-[10px] text-white/20 leading-relaxed uppercase tracking-[0.3em] max-w-sm">
              После этого шага вы попадаете в понятный сценарий: тест, контакт, разбор и старт без хаоса.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
