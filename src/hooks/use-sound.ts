import { useCallback, useEffect, useState } from 'react';

export const useSound = (soundUrl: string, volume: number = 0.5) => {
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audioInstance = new Audio(soundUrl);
    audioInstance.volume = volume;
    setAudio(audioInstance);

    return () => {
      audioInstance.pause();
    };
  }, [soundUrl, volume]);

  const play = useCallback(() => {
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(error => console.error("Error playing sound:", error));
    }
  }, [audio]);

  return play;
};
