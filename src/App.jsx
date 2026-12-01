import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import clientConfig from './data/clientConfig.js';
import EnvelopeCover from './components/EnvelopeCover.jsx';
import EnvelopeOpen from './components/EnvelopeOpen.jsx';
import LetterPage from './components/LetterPage.jsx';
import VideoPage from './components/VideoPage.jsx';
import PhotoCollage from './components/PhotoCollage.jsx';
import BirthdayPage from './components/BirthdayPage.jsx';
import FinalPage from './components/FinalPage.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';

// Ordered list of steps — index also drives forward/back direction if extended later.
const STEPS = ['cover', 'envelopeOpen', 'letter', 'birthday', 'collage', 'finale', 'video'];

function App() {
  const [stepIndex, setStepIndex] = useState(0);
  const [musicStarted, setMusicStarted] = useState(false);

  // دوال التنقل بين الصفحات
const goNext = () => setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
const openCover = () => {
  setMusicStarted(true);
  goNext();
};
  const goBack = () => setStepIndex((i) => Math.max(i - 1, 0));
  const goToStart = () => setStepIndex(0);

  const currentStep = STEPS[stepIndex];

  return (
<div className="relative min-h-screen pb-20 bg-cream overflow-hidden">
      <AnimatePresence mode="wait">
        {currentStep === 'cover' && (
<EnvelopeCover key="cover" config={clientConfig} onOpen={openCover} />
        )}
        
        {currentStep === 'envelopeOpen' && (
          <EnvelopeOpen key="envelopeOpen" config={clientConfig} onContinue={goNext} />
        )}
        
        {/* تمرير دالة onBack للرسالة */}
        {currentStep === 'letter' && (
          <LetterPage key="letter" config={clientConfig} onNext={goNext} onBack={goBack} />
        )}
        
        {/* تمرير دالة onBack للفيديو */}
        {currentStep === 'video' && (
          <VideoPage key="video" config={clientConfig} onNext={goNext} onBack={goBack} />
        )}
        
        {/* تمرير دالة onBack للألبوم (القلب) */}
        {currentStep === 'collage' && (
          <PhotoCollage key="collage" config={clientConfig} onNext={goNext} onBack={goBack} />
        )}

        {currentStep === 'birthday' && (
          <BirthdayPage key="birthday" config={clientConfig} onNext={goNext} onBack={goBack} />
        )}
        
{currentStep === 'finale' && (
<FinalPage
  key="finale"
  config={clientConfig}
  onNext={goNext}
  onBack={goBack}
  onRestart={goToStart}
/>
)}
      </AnimatePresence>
<MusicPlayer
  started={musicStarted}
  src={clientConfig.video.src}
/>
    </div>
  );
}

export default App; 