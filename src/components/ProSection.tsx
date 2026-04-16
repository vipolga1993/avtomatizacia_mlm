import React from 'react';
import { motion } from 'motion/react';
import { Repeat, BarChart3, Briefcase, Users2, ArrowRight } from 'lucide-react';

/**
 * КОМПОНЕНТ СЕКЦИИ ДЛЯ ДЕЙСТВУЮЩИХ ПАРТНЕРОВ (Pro Section)
 */
export const ProSection = () => {
  const benefits = [
    {
      title: 'Автодупликация',
      description: 'Новые партнеры проходят единый путь запуска и обучения без постоянного ручного сопровождения.',
      icon: <Repeat size={24} className="text-[#00C98D]" />,
    },
    {
      title: 'Аналитика роста',
      description: 'Вы видите, на каком этапе находится каждый партнер и где нужна точечная помощь.',
      icon: <BarChart3 size={24} className="text-[#00C98D]" />,
    },
    {
      title: 'Готовые инструменты',
      description: 'Шаблоны, материалы, сценарии и контент уже собраны в одной системе.',
      icon: <Briefcase size={24} className="text-[#00C98D]" />,
    },
    {
      title: 'Лидерская среда',
      description: 'Вы развиваетесь в окружении людей, которые тоже строят команду системно и надолго.',
      icon: <Users2 size={24} className="text-[#00C98D]" />,
    },
  ];

  return (
    <section id="pro" className="py-24 md:py-32 bg-transparent text-white overflow-hidden relative">
      {/* Glossy Reflection */}
      <div className="mirror-line w-full h-[1px] top-[10%] right-[10%] opacity-15" />
      <div className="mirror-line w-full h-[1px] bottom-[20%] left-[20%] opacity-10" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 md:gap-12 mb-16 md:mb-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif leading-tight mb-6 md:mb-8 font-light">
                Перестаньте быть <br />
                <span className="italic text-[#00C98D] font-medium">службой поддержки</span> для своей команды
              </h2>
              
              <p className="text-lg md:text-2xl text-white/50 font-extralight mb-6 leading-relaxed tracking-wide">
                Если у вас уже есть партнеры, система помогает обучать, дублицировать и масштабировать результат без постоянного ручного контроля.
              </p>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:max-w-xs"
          >
            <p className="text-[10px] md:text-xs text-white/30 leading-relaxed uppercase tracking-[0.2em] border-l border-[#00C98D]/30 pl-6 font-extralight">
              Вы не тратите время на одно и то же объяснение каждому новичку. Платформа берет на себя рутину, а вы фокусируетесь на лидерстве.
            </p>
          </motion.div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-20 md:mb-24">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 md:p-10 glass-card-hover"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-6 md:gap-8">
                <div className="w-14 h-14 shrink-0 flex items-center justify-center border border-white/10 rounded-full glass-card group-hover:border-[#00C98D] transition-colors duration-500 group-hover:shadow-[0_0_15px_rgba(0,201,141,0.2)]">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-serif mb-4 group-hover:text-[#00C98D] transition-colors duration-500 font-medium">
                    {benefit.title}
                  </h3>
                  <p className="text-sm md:text-base text-white/40 font-extralight leading-relaxed tracking-wide">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scalability Visual / CTA */}
        <div className="relative p-10 md:p-20 glass-card rounded-sm text-center overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#00C98D]/10 rounded-full blur-3xl opacity-20" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <div className="text-[10px] uppercase tracking-[0.5em] text-[#00C98D] font-bold mb-8">
              Масштабирование результата
            </div>
            <h3 className="text-2xl md:text-5xl font-serif mb-12 max-w-3xl mx-auto leading-tight font-light">
              Система работает на глубину команды, <br className="hidden md:block" />
              <span className="italic font-medium">высвобождая ваше время</span>
            </h3>
            
            <div className="flex justify-center">
              <a 
                href="#results"
                className="group flex flex-col items-center space-y-6"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-[#00C98D] flex items-center justify-center group-hover:bg-[#00C98D] transition-all duration-500 group-hover:shadow-[0_0_20px_rgba(0,201,141,0.4)]">
                  <ArrowRight size={32} className="text-[#00C98D] group-hover:text-[#071511] transition-colors" />
                </div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold group-hover:text-white transition-colors">
                  Показать результаты команды
                </span>
              </a>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default ProSection;
