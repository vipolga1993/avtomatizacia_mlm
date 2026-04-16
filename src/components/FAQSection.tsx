import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ArrowRight } from 'lucide-react';

/**
 * КОМПОНЕНТ СЕКЦИИ FAQ
 */
export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Мне придется навязываться людям?',
      answer: 'Нет. Мы строим работу так, чтобы вам не приходилось писать всем подряд и уговаривать. Система помогает выстраивать интерес со стороны тех, кому это действительно подходит.'
    },
    {
      question: 'Сколько времени нужно на старт?',
      answer: 'Для старта достаточно 1,5–2 часов в день. Это можно совмещать с основной работой, семьей и текущими делами.'
    },
    {
      question: 'А если я вообще не разбираюсь в маркетинге?',
      answer: 'Это нормально. Вы получаете готовые материалы, понятные шаги, шаблоны и поддержку. Вам не нужно изобретать путь с нуля.'
    },
    {
      question: 'Какие здесь риски?',
      answer: 'Мы работаем с реальным продуктом и прозрачной партнерской моделью. Как и в любом бизнесе, результат зависит от действий, но вы получаете систему, поддержку и понятный путь запуска.'
    }
  ];

  return (
    <section id="faq" className="py-24 md:py-32 bg-transparent text-white overflow-hidden relative">
      {/* Glossy Reflection */}
      <div className="mirror-line w-full h-[1px] top-[40%] -left-[10%] opacity-10" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Header (Left) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif leading-tight mb-6 md:mb-8 tracking-tight font-light">
                Ответы на вопросы, <br />
                <span className="italic text-[#00C98D] font-medium">которые возникают чаще всего</span>
              </h2>
              
              <p className="text-lg md:text-xl text-white/50 font-extralight mb-10 md:mb-12 leading-relaxed tracking-wide">
                Лучше сразу закрыть сомнения и показать, как это работает на практике.
              </p>

              <div className="hidden lg:block">
                <div className="w-24 h-px bg-[#00C98D]/30 mb-8" />
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 leading-relaxed font-extralight">
                  Если у вас остались другие вопросы, <br /> вы сможете задать их лично после теста.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Accordion (Right) */}
          <div className="lg:col-span-7">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card-hover rounded-sm overflow-hidden"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full px-6 py-6 md:px-8 md:py-7 flex items-center justify-between text-left group transition-colors"
                  >
                    <span className={`text-base md:text-xl font-serif transition-colors duration-300 pr-4 font-medium ${openIndex === index ? 'text-[#00C98D]' : 'text-white'}`}>
                      {faq.question}
                    </span>
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 shrink-0 ${openIndex === index ? 'border-[#00C98D] bg-[#00C98D] text-[#071511]' : 'border-white/10 text-white'}`}>
                      {openIndex === index ? <Minus size={14} /> : <Plus size={14} className="group-hover:text-[#00C98D]" />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 md:px-8 md:pb-8 text-white/40 font-extralight leading-relaxed text-sm md:text-lg border-t border-white/5 pt-6 tracking-wide">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 md:mt-16"
            >
              <a 
                href="#quiz"
                className="group flex items-center space-x-6"
              >
                <div className="w-14 h-14 rounded-full bg-[#00C98D] flex items-center justify-center group-hover:bg-[#00E7A3] transition-all duration-300 shadow-lg shadow-[#00C98D]/20 shrink-0 group-hover:shadow-[0_0_20px_rgba(0,201,141,0.4)]">
                  <ArrowRight size={24} className="text-[#071511]" />
                </div>
                <div>
                  <div className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold mb-1">Готовы начать?</div>
                  <div className="text-xs md:text-sm uppercase tracking-widest text-white group-hover:text-[#00C98D] transition-colors font-bold">
                    Перейти к старту
                  </div>
                </div>
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQSection;
