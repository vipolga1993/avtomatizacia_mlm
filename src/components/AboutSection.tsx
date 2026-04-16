import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Target, Heart, ArrowRight } from 'lucide-react';

/**
 * КОМПОНЕНТ СЕКЦИИ ОБ АВТОРЕ (About Section)
 */
export const AboutSection = () => {
  const facts = [
    {
      title: 'Системный подход вместо хаоса',
      icon: <Target size={20} className="text-[#00C98D]" />,
    },
    {
      title: 'Фокус на результате партнера, а не на пустых обещаниях',
      icon: <ShieldCheck size={20} className="text-[#00C98D]" />,
    },
    {
      title: 'Обучение и поддержка, которые помогают двигаться без перегруза',
      icon: <Heart size={20} className="text-[#00C98D]" />,
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-transparent text-white overflow-hidden relative">
      {/* Glossy Reflection */}
      <div className="mirror-line w-full h-[1px] top-[15%] right-[5%] opacity-10" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Photo Zone / Placeholder */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              {/* Main Image Frame */}
              <div className="aspect-[4/5] glass-card rounded-sm relative overflow-hidden group">
                <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity duration-700">
                   <div className="text-[180px] md:text-[240px] font-serif italic text-white select-none">A</div>
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#071511] via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 p-6 glass-card border border-[#00C98D]/20 rounded-sm">
                  <div className="text-[8px] md:text-[9px] uppercase tracking-[0.4em] text-[#00C98D] font-bold mb-1 opacity-80">Основатель системы</div>
                  <div className="text-xl md:text-2xl font-serif text-white font-light tracking-wide">Ваше Имя Фамилия</div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -left-6 md:-top-10 md:-left-10 w-24 h-24 md:w-40 md:h-40 border-t border-l border-[#00C98D]/30 rounded-tl-3xl -z-10" />
              <div className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 w-24 h-24 md:w-40 md:h-40 border-b border-r border-[#00C98D]/30 rounded-br-3xl -z-10" />
            </motion.div>
          </div>

          {/* Content Zone */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif leading-[1.1] mb-8 tracking-tight font-light">
                За системой всегда <br />
                <span className="italic text-[#00C98D] font-medium">стоит человек</span>
              </h2>
              
              <p className="text-lg md:text-2xl text-white/50 font-extralight mb-8 md:mb-10 leading-relaxed tracking-wide">
                Я не про хаос, давление и навязчивость. <br className="hidden md:block" />
                Я за понятный, экологичный и системный рост команды.
              </p>
              
              <div className="space-y-6 text-white/40 font-extralight leading-relaxed mb-10 md:mb-12 text-sm md:text-lg tracking-wide">
                <p>
                  Я прошел путь от ручного, утомительного формата работы к системе, где многие процессы можно выстроить заранее. 
                </p>
                <p>
                  Для меня важно не просто пригласить человека в команду, а помочь ему быстро включиться, понять, что делать, и не потеряться в первые недели. Поэтому я строю работу через понятные инструменты, обучение и поддержку.
                </p>
              </div>

              {/* Facts List */}
              <div className="space-y-4 md:space-y-6 mb-10 md:mb-12">
                {facts.map((fact, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center space-x-4 group"
                  >
                    <div className="w-10 h-10 rounded-full border border-[#00C98D]/20 flex items-center justify-center group-hover:border-[#00C98D] transition-colors duration-500 shrink-0 group-hover:shadow-[0_0_15px_rgba(0,201,141,0.1)]">
                      {fact.icon}
                    </div>
                    <span className="text-[11px] md:text-sm uppercase tracking-widest text-white/80 font-medium group-hover:text-white transition-colors">
                      {fact.title}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <a 
                  href="#faq"
                  className="inline-flex flex-col sm:flex-row sm:items-center gap-6 group"
                >
                  <div className="px-8 py-5 bg-transparent border border-[#00C98D] text-[#00C98D] font-bold uppercase tracking-widest text-[10px] rounded-sm group-hover:bg-[#00C98D] group-hover:text-[#1E594F] transition-all duration-500 text-center group-hover:shadow-[0_0_20px_rgba(0,201,141,0.3)]">
                    Перейти к вопросам и ответам
                  </div>
                  <div className="hidden sm:flex w-12 h-12 rounded-full border border-white/10 items-center justify-center group-hover:border-[#00C98D] transition-all duration-500 group-hover:shadow-[0_0_15px_rgba(0,201,141,0.1)]">
                    <ArrowRight size={20} className="text-white group-hover:text-[#00C98D] transition-colors" />
                  </div>
                </a>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
