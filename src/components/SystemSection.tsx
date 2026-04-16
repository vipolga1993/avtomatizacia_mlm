import React from 'react';
import { motion } from 'motion/react';
import { Target, Filter, Zap, TrendingUp, ArrowRight } from 'lucide-react';

/**
 * КОМПОНЕНТ СЕКЦИИ СИСТЕМЫ (System Section)
 */
export const SystemSection = () => {
  const steps = [
    {
      number: '01',
      title: 'Привлечение',
      description: 'Вы используете современные каналы трафика, где люди сами проявляют интерес к продукту или бизнесу.',
      icon: <Target size={24} className="text-[#00C98D]" />,
    },
    {
      number: '02',
      title: 'Фильтрация',
      description: 'Система отсеивает случайных людей и оставляет тех, кто реально готов разбираться и действовать.',
      icon: <Filter size={24} className="text-[#00C98D]" />,
    },
    {
      number: '03',
      title: 'Быстрый старт',
      description: 'Новый партнер получает понятный план запуска, материалы и пошаговый onboarding на первые 72 часа.',
      icon: <Zap size={24} className="text-[#00C98D]" />,
    },
    {
      number: '04',
      title: 'Масштабирование',
      description: 'Обучение, шаблоны и инструменты помогают партнерам повторять систему без постоянного ручного контроля.',
      icon: <TrendingUp size={24} className="text-[#00C98D]" />,
    },
  ];

  return (
    <section id="system" className="py-24 md:py-32 bg-transparent text-white overflow-hidden relative">
      {/* Glossy Reflection */}
      <div className="mirror-line w-full h-[1px] top-[15%] left-[5%] opacity-15" />
      <div className="mirror-line w-full h-[1px] bottom-[15%] right-[5%] opacity-10" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Content */}
        <div className="max-w-4xl mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif leading-tight mb-6 md:mb-8 font-light">
              Как работает система: <br />
              <span className="italic text-[#00C98D] font-medium">4 шага до результата</span>
            </h2>
            
            <p className="text-lg md:text-2xl text-white/50 font-extralight mb-8 md:mb-10 max-w-2xl leading-relaxed tracking-wide">
              Мы заменили хаотичные действия на понятный маршрут, где каждый шаг ведет к следующему.
            </p>
            
            <div className="flex items-start space-x-4 max-w-xl">
              <div className="w-12 h-px bg-[#00C98D] mt-3 shrink-0" />
              <p className="text-[10px] md:text-xs text-white/40 leading-relaxed uppercase tracking-[0.2em]">
                Вам не нужно уговаривать людей или изобретать свой путь с нуля. Вы просто идете по готовой системе, в которой уже продуманы привлечение, отбор, запуск и рост команды.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Steps Grid / Timeline */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-[4.5rem] left-0 w-full h-px bg-white/10" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group p-6 rounded-sm glass-card-hover"
              >
                {/* Step Number Background */}
                <div className="absolute top-2 -left-2 text-6xl font-serif italic text-white/[0.03] select-none group-hover:text-[#00C98D]/5 transition-colors duration-500">
                  {step.number}
                </div>

                <div className="relative z-10">
                  <div className="mb-8 w-16 h-16 flex items-center justify-center glass-card border border-white/10 rounded-full group-hover:border-[#00C98D] transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(0,201,141,0.1)]">
                    {step.icon}
                  </div>
                  
                  <h3 className="text-2xl font-serif mb-4 group-hover:text-[#00C98D] transition-colors duration-500 font-medium">
                    {step.title}
                  </h3>
                  
                  <p className="text-sm text-white/40 leading-relaxed font-extralight tracking-wide">
                    {step.description}
                  </p>
                </div>

                {/* Arrow (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-8 -right-4 z-20 items-center justify-center text-white/20">
                    <ArrowRight size={20} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 md:mt-24 flex justify-center"
        >
          <a 
            href="#newbie"
            className="group flex flex-col items-center space-y-4"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold group-hover:text-[#00C98D] transition-colors">
              Показать старт для новичка
            </span>
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[#00C98D] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(0,201,141,0.2)]">
              <ArrowRight size={24} className="text-white group-hover:text-[#00C98D] transition-colors" />
            </div>
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default SystemSection;
