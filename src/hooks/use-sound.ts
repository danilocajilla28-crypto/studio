import { useCallback, useEffect, useRef } from 'react';

// A browser can block autoplay if the user hasn't interacted with the page yet.
// We keep a global flag to know if we can play sounds.
let canPlaySound = false;
const setCanPlaySound = () => {
  canPlaySound = true;
  window.removeEventListener('click', setCanPlaySound);
  window.removeEventListener('keydown', setCanPlaySound);
  window.removeEventListener('touchstart', setCanPlaySound);
};
if (typeof window !== 'undefined') {
  window.addEventListener('click', setCanPlaySound);
  window.addEventListener('keydown', setCanPlaySound);
  window.addEventListener('touchstart', setCanPlaySound);
}

export const useSound = (soundUrl: string, volume: number = 0.5) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // We create the audio element once and reuse it.
    const audio = new Audio(soundUrl);
    audio.volume = volume;
    audioRef.current = audio;
  }, [soundUrl, volume]);

  const play = useCallback(() => {
    if (!canPlaySound) {
      console.warn("Sound play was prevented. User has not interacted with the page yet.");
      return;
    }
    
    if (audioRef.current) {
      // Play from the beginning
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(error => {
        console.warn("Sound play was prevented:", error);
      });
    }
  }, []);

  return play;
};
