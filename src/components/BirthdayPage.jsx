import { motion } from 'framer-motion';
import WatercolorFlower from './decorations/WatercolorFlower.jsx';

const BirthdayPage = ({ config, onNext, onBack }) => {
  const { birthday } = config;

  return (
    <motion.section
      key="birthday"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative min-h-screen flex flex-col items-center justify-center px-4 py-12 text-center bg-[#fbfbfb] overflow-hidden"
    >
      <div className="relative w-full max-w-[360px] sm:max-w-[480px] aspect-[5/4] mx-auto mb-8 z-10 mt-8">
        <WatercolorFlower className="absolute top-[-10%] right-[15%] w-32 sm:w-44 opacity-90 z-0 rotate-[15deg]" />
        <WatercolorFlower className="absolute bottom-[-15%] left-[-10%] w-40 sm:w-52 opacity-100 z-30 rotate-[-10deg]" />

        {birthday.images[0] && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -15, x: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: -5, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="absolute top-[5%] left-[8%] w-[55%] aspect-[4/5] p-1 sm:p-1.5 bg-[#0a0f1d] rounded-sm shadow-[0_10px_25px_rgba(0,0,0,0.3)] z-10 overflow-hidden"
          >
            <img
              src={birthday.images[0].src}
              alt={birthday.images[0].alt || 'Memory 1'}
              className="w-full h-full object-cover rounded-sm"
            />
          </motion.div>
        )}

        {birthday.images[1] && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 15, x: 20 }}
            animate={{ opacity: 1, scale: 1, rotate: 7, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute top-[25%] right-[2%] w-[48%] aspect-[4/5] p-1 sm:p-1.5 bg-[#0a0f1d] rounded-sm shadow-[0_15px_30px_rgba(0,0,0,0.4)] z-20 overflow-hidden"
          >
            <img
              src={birthday.images[1].src}
              alt={birthday.images[1].alt || 'Memory 2'}
              className="w-full h-full object-cover rounded-sm"
            />
          </motion.div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="relative z-20 mt-4"
      >
        <p className="font-serif text-2xl sm:text-3xl text-[#0d162a] tracking-wide mb-0">
          {birthday.heading || 'Happy'}
        </p>
        <h1 className="font-script text-6xl sm:text-7xl text-[#0d162a] leading-tight -mt-4">
          {birthday.headingScript || 'Birthday'}
        </h1>
      </motion.div>

      <div className="mt-8 flex items-center justify-center gap-8 z-20">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="underline underline-offset-4 font-serif text-[#0d162a]/70 hover:text-[#0d162a] transition-colors focus-visible:outline-none"
          >
            {birthday.backLabel || 'Back'}
          </button>
        )}
        {onNext && (
          <button
            type="button"
            onClick={onNext}
            className="underline underline-offset-4 font-serif text-[#0d162a] hover:text-[#cf9f53] transition-colors focus-visible:outline-none font-semibold"
          >
            {birthday.nextLabel || 'Next'}
          </button>
        )}
      </div>
    </motion.section>
  );
};

export default BirthdayPage;
