import { useCallback } from 'react';

export const useSound = (soundUrl: string, volume: number = 0.5) => {
  const play = useCallback(() => {
    // We create a new Audio object on each play call.
    // This is safer for handling user interaction requirements in modern browsers.
    const audio = new Audio(soundUrl);
    audio.volume = volume;
    audio.play().catch(error => {
      // Autoplay was prevented. This can happen if the user hasn't interacted with the page yet.
      // We can safely ignore this error as it's a browser policy, not a code bug.
      console.warn("Sound play was prevented:", error);
    });
  }, [soundUrl, volume]);

  return play;
};
