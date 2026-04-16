import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, ArrowRight, User, Briefcase, Clock, Target, Loader2 } from 'lucide-react';

// ВСТАВЬТЕ СЮДА ВАШ WEBHOOK URL ИЗ GOOGLE APPS SCRIPT ПОСЛЕ ПУБЛИКАЦИИ
const WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwrrr1h8oiUnxdY2uTuJaWpEEhwL6YQPAP50xPhgzUGrqQWO7e3PIRa8e7qsRXclscaiw/exec';

/**
 * КОМПОНЕНТ КВИЗА (Selection Quiz)
 */
export const QuizSection = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    experience: '',
    time: '',
    interest: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOptionSelect = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          experience: formData.experience,
          time: formData.time,
          interest: formData.interest
        }),
      });

      // При использовании mode: 'no-cors' ответ является непрозрачным (opaque),
      // поэтому мы не проверяем response.ok и сразу переходим к экрану успеха.
      setIsSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Произошла непредвиденная ошибка');
    } finally {
      setIsLoading(false);
    }
  };

  const telegramUrl = "https://t.me/edia_qwe";

  return (
    <section id="quiz" className="py-24 md:py-32 bg-transparent text-white overflow-hidden relative">
      {/* Glossy Reflection */}
      <div className="mirror-line w-full h-[1px] top-[10%] left-[5%] opacity-15" />
      <div className="mirror-line w-full h-[1px] bottom-[15%] right-[5%] opacity-10" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mx-auto">
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="quiz-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="glass-card p-8 md:p-12 rounded-sm"
              >
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-5xl font-serif mb-6 font-light">
                    Анкета для <span className="italic text-[#00C98D] font-medium">отбора в команду</span>
                  </h2>
                  <p className="text-white/40 font-extralight max-w-xl mx-auto tracking-wide">
                    Заполните короткую анкету, чтобы мы понимали ваш запрос и могли предложить лучший формат взаимодействия.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-10">
                  {/* Question 1: Name */}
                  <div className="space-y-4">
                    <label className="flex items-center space-x-3 text-[10px] uppercase tracking-[0.3em] text-[#00C98D] font-bold">
                      <User size={14} />
                      <span>1. Как вас зовут?</span>
                    </label>
                    <input
                      required
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ваше имя"
                      className="w-full bg-transparent border-b border-white/10 py-4 text-lg md:text-xl font-extralight focus:outline-none focus:border-[#00C98D] transition-colors placeholder:text-white/10"
                    />
                  </div>

                  {/* Question 2: Experience */}
                  <div className="space-y-6">
                    <label className="flex items-center space-x-3 text-[10px] uppercase tracking-[0.3em] text-[#00C98D] font-bold">
                      <Briefcase size={14} />
                      <span>2. Есть ли у вас опыт в MLM?</span>
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      {['Да', 'Нет'].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleOptionSelect('experience', option)}
                          className={`py-4 px-6 rounded-sm border text-sm uppercase tracking-widest transition-all duration-300 ${
                            formData.experience === option
                              ? 'bg-[#00C98D] border-[#00C98D] text-[#071511] font-bold shadow-[0_0_20px_rgba(0,201,141,0.2)]'
                              : 'glass-card border-white/10 text-white/40 hover:border-[#00C98D]/50 font-extralight'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Question 3: Time */}
                  <div className="space-y-6">
                    <label className="flex items-center space-x-3 text-[10px] uppercase tracking-[0.3em] text-[#00C98D] font-bold">
                      <Clock size={14} />
                      <span>3. Сколько времени готовы уделять в день?</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {['До 1 часа', '1–2 часа', '2+ часа'].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleOptionSelect('time', option)}
                          className={`py-4 px-6 rounded-sm border text-[10px] uppercase tracking-widest transition-all duration-300 ${
                            formData.time === option
                              ? 'bg-[#00C98D] border-[#00C98D] text-[#071511] font-bold shadow-[0_0_20px_rgba(0,201,141,0.2)]'
                              : 'glass-card border-white/10 text-white/40 hover:border-[#00C98D]/50 font-extralight'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Question 4: Interest */}
                  <div className="space-y-6">
                    <label className="flex items-center space-x-3 text-[10px] uppercase tracking-[0.3em] text-[#00C98D] font-bold">
                      <Target size={14} />
                      <span>4. Что вам сейчас интереснее?</span>
                    </label>
                    <div className="space-y-3">
                      {[
                        'Дополнительный доход',
                        'Построение команды',
                        'Автоматизация текущего MLM-бизнеса'
                      ].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleOptionSelect('interest', option)}
                          className={`w-full py-4 px-6 rounded-sm border text-left text-[10px] uppercase tracking-widest transition-all duration-300 flex justify-between items-center ${
                            formData.interest === option
                              ? 'bg-[#00C98D] border-[#00C98D] text-[#071511] font-bold shadow-[0_0_20px_rgba(0,201,141,0.2)]'
                              : 'glass-card border-white/10 text-white/40 hover:border-[#00C98D]/50 font-extralight'
                          }`}
                        >
                          <span>{option}</span>
                          {formData.interest === option && <CheckCircle2 size={16} />}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6">
                    <button
                      type="submit"
                      disabled={isLoading || !formData.name || !formData.experience || !formData.time || !formData.interest}
                      className="w-full py-6 bg-white/5 border border-[#00C98D] text-[#00C98D] font-black uppercase tracking-[0.3em] text-sm rounded-sm shadow-2xl shadow-[#00C98D]/10 hover:bg-[#00C98D] hover:text-[#071511] transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center space-x-3 hover:shadow-[0_0_30px_rgba(0,201,141,0.4)]"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>Отправка...</span>
                        </>
                      ) : (
                        <>
                          <span>Отправить</span>
                          <Send size={18} />
                        </>
                      )}
                    </button>
                    {error && (
                      <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-[10px] uppercase tracking-widest text-center mt-4 font-bold"
                      >
                        {error}
                      </motion.p>
                    )}
                  </div>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="quiz-success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="glass-card p-12 md:p-20 rounded-sm text-center"
              >
                <div className="w-20 h-20 bg-[#00C98D]/10 rounded-full flex items-center justify-center mx-auto mb-8">
                  <CheckCircle2 size={40} className="text-[#00C98D]" />
                </div>
                <h2 className="text-3xl md:text-5xl font-serif mb-6 font-light">
                  Данные <span className="italic text-[#00C98D] font-medium">успешно приняты</span>
                </h2>
                <p className="text-white/40 font-extralight mb-12 max-w-md mx-auto leading-relaxed tracking-wide">
                  Спасибо за ответы! Теперь переходите в Telegram, чтобы получить результаты теста и план запуска.
                </p>
                
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-4 px-12 py-6 glass-card hover:bg-[#00C98D] hover:text-[#071511] text-[#00C98D] border-[#00C98D] font-black uppercase tracking-[0.3em] text-sm rounded-sm shadow-2xl shadow-[#00C98D]/10 hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,201,141,0.4)]"
                >
                  <span>Перейти в Telegram</span>
                  <ArrowRight size={20} />
                </a>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
};

export default QuizSection;
