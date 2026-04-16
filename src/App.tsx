import React from 'react';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { SystemSection } from './components/SystemSection';
import { NewbieSection } from './components/NewbieSection';
import { ProSection } from './components/ProSection';
import { ResultsSection } from './components/ResultsSection';
import { AboutSection } from './components/AboutSection';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { QuizSection } from './components/QuizSection';
import { Footer } from './components/Footer';

/**
 * ГЛАВНЫЙ КОМПОНЕНТ СТРАНИЦЫ (Landing Page)
 * Собирает все секции в единый маршрут с сохранением иерархии и якорной навигации.
 */
export default function App() {
  return (
    <main className="min-h-screen selection:bg-[#00C98D]/30 selection:text-[#00C98D] antialiased relative overflow-x-hidden">
      {/* Background Decor Orbs */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#00C98D]/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#00C98D]/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed top-[40%] right-[-20%] w-[30%] h-[30%] bg-[#00ffaa]/5 rounded-full blur-[100px] pointer-events-none z-0" />
      
      <div className="relative z-10">
        {/* 1. Главный экран (Hero) */}
        <Hero />

        {/* 2. Блок проблематики (Problem) */}
        <ProblemSection />

        {/* 3. Описание системы (System) */}
        <SystemSection />

        {/* 4. Блок для новичков (Newbie) */}
        <NewbieSection />

        {/* 5. Блок для действующих партнеров (Pro) */}
        <ProSection />

        {/* 6. Результаты и отзывы (Results) */}
        <ResultsSection />

        {/* 7. Об авторе (About) */}
        <AboutSection />

        {/* 8. Ответы на вопросы (FAQ) */}
        <FAQSection />

        {/* 9. Финальный призыв к действию (CTA) */}
        <FinalCTA />

        {/* 10. Квиз для отбора (Quiz) */}
        <QuizSection />

        {/* 11. Подвал сайта (Footer) */}
        <Footer />
      </div>
    </main>
  );
}
