import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * FinalPage.jsx  —  Screen 6
 * ------------------------------------------------------------------
 * تم ضبط الإحداثيات (left/right) بدقة لضمان ظهور الصورتين 
 * بجانب بعضهما (Side-by-side) مع تداخل بسيط، تماماً كالصورة المرجعية.
 * ------------------------------------------------------------------
 */
const FinalPage = ({ config, onNext, onBack, onRestart }) => {
  const { finale } = config;
  const [elapsed, setElapsed] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const updateCounter = () => {
      const difference = Math.max(0, Date.now() - new Date(finale.startDate).getTime());
      const totalSeconds = Math.floor(difference / 1000);
      setElapsed({
        days: Math.floor(totalSeconds / 86400),
        hours: Math.floor((totalSeconds % 86400) / 3600),
        minutes: Math.floor((totalSeconds % 3600) / 60),
        seconds: totalSeconds % 60,
      });
    };

    updateCounter();
    const timer = window.setInterval(updateCounter, 1000);
    return () => window.clearInterval(timer);
  }, [finale.startDate]);

  return (
    <motion.section
      key="finale"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 text-center bg-[#fbfbfb] overflow-hidden"
    >
      {finale.image && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-[260px] sm:max-w-[320px] mb-8 z-10"
        >
          <p className="mb-3 font-script text-2xl sm:text-3xl text-[#0d162a]">
            {finale.loveCaption}
          </p>
          <div className="overflow-hidden rounded-md bg-[#0a0f1d] p-2 shadow-[0_15px_35px_rgba(0,0,0,0.25)]">
            <img
              src={finale.image.src}
              alt={finale.image.alt || 'Our memory'}
              className="block max-h-[38vh] w-full object-contain rounded-sm"
            />
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-4 gap-2 sm:gap-3 mb-6 z-20"
      >
        {[
          ['Days', elapsed.days],
          ['Hours', elapsed.hours],
          ['Minutes', elapsed.minutes],
          ['Seconds', elapsed.seconds],
        ].map(([label, value]) => (
          <div key={label} className="min-w-[64px] rounded-lg border border-[#0d162a]/10 bg-white px-2 py-3 shadow-sm sm:min-w-[82px]">
            <strong className="block text-xl sm:text-2xl text-[#0d162a]">{value}</strong>
            <span className="text-xs sm:text-sm text-[#0d162a]/70">{label}</span>
          </div>
        ))}
      </motion.div>

      <div className="flex items-center justify-center gap-8 z-20">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="underline underline-offset-4 font-serif text-[#0d162a]/70 hover:text-[#0d162a] transition-colors focus-visible:outline-none text-sm sm:text-base"
          >
            Back
          </button>
        )}
        {onNext && (
          <button
            type="button"
            onClick={onNext}
            className="underline underline-offset-4 font-serif text-[#0d162a] hover:text-[#cf9f53] transition-colors focus-visible:outline-none text-sm sm:text-base font-semibold"
          >
            Next
          </button>
        )}
      </div>

    </motion.section>
  );
};

export default FinalPage;