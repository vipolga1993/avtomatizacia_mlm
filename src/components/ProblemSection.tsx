import React from 'react';
import { motion } from 'motion/react';
import { PhoneOff, MessageSquareOff, BatteryLow, Users, ArrowRight } from 'lucide-react';

/**
 * КОМПОНЕНТ СЕКЦИИ ПРОБЛЕМ (Problem Section)
 */
export const ProblemSection = () => {
  const problems = [
    {
      title: 'Звонки знакомым',
      description: 'Постоянные попытки писать и звонить людям, которым это неинтересно.',
      icon: <PhoneOff size={24} className="text-[#00C98D]" />,
    },
    {
      title: 'Спам в соцсетях',
      description: 'Массовые одинаковые сообщения, которые убивают доверие и репутацию.',
      icon: <MessageSquareOff size={24} className="text-[#00C98D]" />,
    },
    {
      title: 'Отказы и выгорание',
      description: 'Много действий вручную, мало результата и постоянное эмоциональное давление.',
      icon: <BatteryLow size={24} className="text-[#00C98D]" />,
    },
    {
      title: 'Хаос в команде',
      description: 'Новички не понимают, что делать, а лидер тратит время на одно и то же обучение.',
      icon: <Users size={24} className="text-[#00C98D]" />,
    },
  ];

  return (
    <section id="problem" className="py-24 md:py-32 bg-transparent text-white overflow-hidden relative">
      {/* Glossy Reflection */}
      <div className="mirror-line w-full h-[1px] top-[30%] -right-[10%] opacity-10" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Content */}
        <div className="max-w-4xl mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif leading-tight mb-6 md:mb-8 font-light">
              Старый MLM-подход <br />
              <span className="italic text-[#00C98D] font-medium">больше не работает</span>
            </h2>
            
            <p className="text-lg md:text-2xl text-white/50 font-extralight mb-8 md:mb-10 max-w-2xl leading-relaxed tracking-wide">
              Большинство людей выгорают не из-за бизнеса, а из-за хаотичных и устаревших способов работы.
            </p>
            
            <div className="flex items-start space-x-4 max-w-xl">
              <div className="w-12 h-px bg-[#00C98D] mt-3 shrink-0" />
              <p className="text-[10px] md:text-xs text-white/40 leading-relaxed uppercase tracking-[0.2em]">
                Мы убрали навязчивость, спам и ручную рутину. Вместо этого — понятная система, в которой каждый следующий шаг ясен заранее.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Problems Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {problems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card-hover p-8 md:p-10 flex flex-col h-full group"
            >
              <div className="mb-8 w-12 h-12 flex items-center justify-center border border-[#00C98D]/30 rounded-full group-hover:border-[#00C98D] transition-colors duration-500 group-hover:shadow-[0_0_15px_rgba(0,201,141,0.2)]">
                {item.icon}
              </div>
              
              <h3 className="text-xl font-serif mb-4 group-hover:text-[#00C98D] transition-colors duration-500 font-medium">
                {item.title}
              </h3>
              
              <p className="text-sm text-white/40 leading-relaxed font-extralight tracking-wide">
                {item.description}
              </p>
              
              <div className="mt-auto pt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-8 h-px bg-[#00C98D]" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 md:mt-24 flex justify-center"
        >
          <a 
            href="#system"
            className="group flex flex-col items-center space-y-4"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold group-hover:text-[#00C98D] transition-colors">
              Перейти к решению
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

export default ProblemSection;
