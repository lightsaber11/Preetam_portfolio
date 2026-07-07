import { useEffect, useRef } from 'react';
import { LiquidGlassFilterDefs } from './filters/LiquidGlassFilterDefs';
import { Hero } from './components/Hero/Hero';
import { HorizontalSections } from './components/HorizontalSections';
import { useAutoplayAudio } from './hooks/useAutoplayAudio';
import { applyEngineFallbackClass } from './hooks/useEngineFallback';

function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  useAutoplayAudio(audioRef);

  useEffect(() => {
    applyEngineFallbackClass();
  }, []);

  return (
    <>
      <LiquidGlassFilterDefs />

      {/* Continuous background loop, no `controls` attribute, no other
          pause/mute affordance anywhere in the UI — required by the brief. */}
      <audio ref={audioRef} src="/assets/music.mp3" loop preload="auto" />

      <main>
        <Hero />
        <HorizontalSections />
      </main>
    </>
  );
}

export default App;
