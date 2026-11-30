import { useRef, useState } from 'react';

const MusicPlayer = ({ src, started }) => {
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef(null);

  const toggle = () => {
    if (!playerRef.current) return;
    if (playing) {
      playerRef.current.pause();
    } else {
      playerRef.current.play().catch((error) => {
        console.error('Unable to play the local song file.', error);
      });
    }
  };

  const seekBackward = () => {
    if (playerRef.current) playerRef.current.currentTime = 0;
  };

  if (!started) return null;

  return (
    <>
      <video
        ref={playerRef}
        className="fixed left-0 top-0 h-px w-px opacity-0"
        src={src}
        autoPlay={started}
        playsInline
        preload="auto"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
      <div className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/90 bg-[#8fbadd]/95 px-2 py-2 shadow-[0_8px_24px_rgba(38,92,150,0.22)] backdrop-blur-md sm:gap-3">
        <button
          type="button"
          onClick={seekBackward}
          className="flex h-8 w-8 items-center justify-center rounded-full text-lg text-[#0d162a] transition hover:bg-white/60"
          aria-label="Restart song"
        >
          ◀
        </button>
        <button
          type="button"
          onClick={toggle}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2f74b4] text-base font-bold text-white shadow-md transition hover:bg-[#2469a8]"
          aria-label={playing ? 'Pause music' : 'Play music'}
        >
          {playing ? 'Ⅱ' : '▶'}
        </button>
        <span className="hidden min-w-[92px] text-xs font-semibold tracking-wide text-[#0d162a] sm:block">
          {playing ? 'Now playing' : 'Music paused'}
        </span>
        <span className="mr-1 h-1 w-10 overflow-hidden rounded-full bg-white/80 sm:w-16" aria-hidden="true">
          <span className="block h-full w-1/3 rounded-full bg-[#2469a8]" />
        </span>
      </div>
    </>
  );
};

export default MusicPlayer;
