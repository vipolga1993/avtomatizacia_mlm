import React from 'react';
import { motion } from 'motion/react';
import { Clock, FileText, MessageCircle, HeartHandshake, ArrowRight } from 'lucide-react';

/**
 * КОМПОНЕНТ СЕКЦИИ ДЛЯ НОВИЧКА (Newbie Section)
 */
export const NewbieSection = () => {
  const steps = [
    {
      title: 'План на 72 часа',
      description: 'Пошагово понимаете, что делать в первый, второй и третий день.',
      icon: <Clock size={24} className="text-[#00C98D]" />,
    },
    {
      title: 'Готовые материалы',
      description: 'Получаете шаблоны постов, сторис, сообщений и базовые материалы для старта.',
      icon: <FileText size={24} className="text-[#00C98D]" />,
    },
    {
      title: 'Скрипты общения',
      description: 'Понимаете, что отвечать на вопросы и как вести диалог без давления и неловкости.',
      icon: <MessageCircle size={24} className="text-[#00C98D]" />,
    },
    {
      title: 'Поддержка и сопровождение',
      description: 'Не остаетесь один на один с задачами. У вас есть система, наставник и понятная следующая точка.',
      icon: <HeartHandshake size={24} className="text-[#00C98D]" />,
    },
  ];

  return (
    <section id="newbie" className="py-24 md:py-32 bg-transparent text-white overflow-hidden relative">
      {/* Glossy Reflection */}
      <div className="mirror-line w-full h-[1px] top-[40%] -left-[10%] opacity-10" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Content Left */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif leading-tight mb-8 font-light">
                У вас получится, даже если это <br />
                <span className="italic text-[#00C98D] font-medium">ваш первый опыт</span> в бизнесе
              </h2>
              
              <p className="text-lg md:text-2xl text-white/50 font-extralight mb-8 max-w-2xl leading-relaxed tracking-wide">
                Мы подготовили понятный старт, чтобы вы не тратили недели на хаос, ошибки и бесконечные вопросы.
              </p>
              
              <p className="text-sm md:text-base text-white/30 leading-relaxed max-w-xl mb-12 font-extralight tracking-wide">
                Вам не нужно быть технарем, продавцом или экспертом по соцсетям. Вы получаете готовый маршрут, материалы и поддержку, чтобы быстро включиться в процесс.
              </p>

              {/* Grid of Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                {steps.map((step, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-6 md:p-8 glass-card-hover"
                  >
                    <div className="mb-6">{step.icon}</div>
                    <h3 className="text-lg font-serif mb-3 text-white font-medium">{step.title}</h3>
                    <p className="text-sm text-white/40 leading-relaxed font-extralight tracking-wide">{step.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Accent Right */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:sticky lg:top-32"
            >
              <div className="relative p-10 md:p-12 glass-card rounded-sm overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <Clock size={120} className="text-[#00C98D]" />
                </div>
                
                <div className="relative z-10">
                  <div className="text-[10px] uppercase tracking-[0.4em] text-[#00C98D] font-bold mb-6">
                    Быстрый запуск
                  </div>
                  <div className="text-6xl md:text-8xl font-serif italic text-white mb-4">
                    72 <span className="text-2xl md:text-3xl not-italic uppercase tracking-tighter text-white/40">часа</span>
                  </div>
                  <p className="text-base md:text-lg text-white/60 font-extralight leading-relaxed mb-10 tracking-wide">
                    до понятного старта и первых целевых действий в системе.
                  </p>
                  
                  <div className="space-y-4">
                    {['Без спама', 'Без навязчивости', 'С поддержкой 24/7'].map((item, i) => (
                      <div key={i} className="flex items-center space-x-3 text-[10px] uppercase tracking-widest text-white/60">
                        <div className="w-1 h-1 bg-[#00C98D] rounded-full" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-10 md:mt-12">
                <a 
                  href="#pro"
                  className="group flex items-center space-x-6"
                >
                  <div className="w-14 h-14 rounded-full bg-[#00C98D] flex items-center justify-center group-hover:bg-[#00E7A3] transition-all duration-300 shadow-lg shadow-[#00C98D]/20 shrink-0 group-hover:shadow-[0_0_20px_rgba(0,201,141,0.4)]">
                    <ArrowRight size={24} className="text-[#1E594F]" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold mb-1">Следующий шаг</div>
                    <div className="text-sm uppercase tracking-widest text-white group-hover:text-[#00C98D] transition-colors">
                      Показать инструменты для роста
                    </div>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default NewbieSection;
