import React from 'react';
import { motion } from 'motion/react';
import { Quote, Globe, Users, Clock, Cpu, ArrowRight } from 'lucide-react';

/**
 * КОМПОНЕНТ СЕКЦИИ РЕЗУЛЬТАТОВ (Results Section)
 */
export const ResultsSection = () => {
  const testimonials = [
    {
      role: 'Новый партнер',
      text: 'Я не понимал, с чего начать, но благодаря пошаговой системе уже в первые дни включился в работу и перестал бояться сделать что-то не так.',
      author: 'Алексей К.'
    },
    {
      role: 'Партнер с опытом',
      text: 'Раньше я тратил много времени на одно и то же объяснение новичкам. Сейчас система берет на себя большую часть запуска и обучения.',
      author: 'Марина В.'
    },
    {
      role: 'Рост команды',
      text: 'Когда у людей есть понятный путь, они дольше остаются в процессе, быстрее включаются и начинают действовать увереннее.',
      author: 'Игорь С.'
    }
  ];

  const stats = [
    { label: 'партнеров в системе', value: '500+', icon: <Users size={20} /> },
    { label: 'стран в географии', value: '15', icon: <Globe size={20} /> },
    { label: 'до понятного старта', value: '72ч', icon: <Clock size={20} /> },
    { label: 'рутины автоматизировано', value: '80%', icon: <Cpu size={20} /> }
  ];

  return (
    <section id="results" className="py-24 md:py-32 bg-transparent text-white overflow-hidden relative">
      {/* Glossy Reflection */}
      <div className="mirror-line w-full h-[1px] top-[25%] left-[10%] opacity-10" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Content */}
        <div className="max-w-4xl mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif leading-tight mb-6 md:mb-8 font-light">
              Результаты, которые <br />
              <span className="italic text-[#00C98D] font-medium">говорят сами за себя</span>
            </h2>
            
            <p className="text-lg md:text-2xl text-white/50 font-extralight mb-8 max-w-2xl leading-relaxed tracking-wide">
              Мы не обещаем золотые горы. Мы показываем, как система помогает людям стартовать, расти и удерживаться в команде.
            </p>
            
            <div className="flex items-start space-x-4 max-w-xl">
              <div className="w-12 h-px bg-[#00C98D] mt-3 shrink-0" />
              <p className="text-[10px] md:text-xs text-white/40 leading-relaxed uppercase tracking-[0.2em]">
                Здесь важны не громкие слова, а понятная динамика: кто-то делает первые шаги, кто-то выходит на стабильный доход, кто-то впервые начинает строить команду без хаоса.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-20 md:mb-24">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-8 md:p-10 glass-card-hover flex flex-col group"
            >
              <Quote className="text-[#00C98D]/10 absolute top-6 right-6" size={40} />
              
              <div className="text-[9px] uppercase tracking-[0.4em] text-[#00C98D] font-bold mb-6">
                {item.role}
              </div>
              
              <p className="text-base md:text-xl text-white/40 font-extralight italic leading-relaxed mb-8 relative z-10 tracking-wide">
                «{item.text}»
              </p>
              
              <div className="mt-auto flex items-center space-x-3">
                <div className="w-8 h-px bg-white/20" />
                <span className="text-[10px] uppercase tracking-widest text-white/40">{item.author}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Block */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 py-12 md:py-16 border-y border-white/5">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center lg:text-left"
            >
              <div className="flex items-center justify-center lg:justify-start space-x-3 text-[#00C98D] mb-4">
                {stat.icon}
                <div className="w-8 h-px bg-[#00C98D]/30" />
              </div>
              <div className="text-3xl md:text-5xl font-serif text-white mb-2 tracking-tight">
                {stat.value}
              </div>
              <div className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold leading-relaxed">
                {stat.label}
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
          className="mt-20 md:mt-24 flex justify-center"
        >
          <a 
            href="#about"
            className="group flex flex-col items-center space-y-4"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold group-hover:text-[#00C98D] transition-colors">
              Познакомиться с лидером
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

export default ResultsSection;
