import { useCallback, useEffect, useRef, useState } from 'react';

export type SpeechStatus = 'idle' | 'playing' | 'paused';

export interface SpeechReaderState {
  isSupported: boolean;
  status: SpeechStatus;
  activeId: string | null;
  errorNotice: string | null;
  play: (id: string, text: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

function selectEnglishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;
  const preferredLangs = ['en-IN', 'en-GB', 'en-US'];
  for (const lang of preferredLangs) {
    const match = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
    if (match) return match;
  }
  const anyEnglish = voices.find((v) => v.lang.toLowerCase().startsWith('en'));
  return anyEnglish ?? voices[0];
}

export function useSpeechReader(): SpeechReaderState {
  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const stop = useCallback(() => {
    if (!isSupported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore browser cancel errors
    }
    utteranceRef.current = null;
    setStatus('idle');
    setActiveId(null);
  }, [isSupported]);

  useEffect(() => {
    return () => {
      if (isSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore cleanup errors
        }
      }
    };
  }, [isSupported]);

  const play = useCallback(
    (id: string, rawText: string) => {
      if (!isSupported) {
        setErrorNotice(
          'Voice read-aloud is not supported on this browser or device. All written content remains available to read below.'
        );
        return;
      }

      const cleaned = rawText.replace(/\s+/g, ' ').trim();
      if (!cleaned) return;

      setErrorNotice(null);

      try {
        window.speechSynthesis.cancel();

        const utterance = new window.SpeechSynthesisUtterance(cleaned);
        utterance.lang = 'en-IN';
        utterance.rate = 0.98;
        utterance.pitch = 1;

        const voices = window.speechSynthesis.getVoices();
        const chosenVoice = selectEnglishVoice(voices);
        if (chosenVoice) {
          utterance.voice = chosenVoice;
        }

        utterance.onstart = () => {
          setActiveId(id);
          setStatus('playing');
        };

        utterance.onpause = () => {
          setStatus('paused');
        };

        utterance.onresume = () => {
          setStatus('playing');
        };

        utterance.onend = () => {
          utteranceRef.current = null;
          setStatus('idle');
          setActiveId(null);
        };

        utterance.onerror = (event) => {
          // 'canceled' and 'interrupted' occur during normal user Stop/Play switching
          if (event.error !== 'canceled' && event.error !== 'interrupted') {
            setErrorNotice(
              'Audio playback could not start on this device. Written guidance remains fully visible.'
            );
          }
          utteranceRef.current = null;
          setStatus('idle');
          setActiveId(null);
        };

        utteranceRef.current = utterance;
        setActiveId(id);
        setStatus('playing');
        window.speechSynthesis.speak(utterance);
      } catch {
        setErrorNotice(
          'Voice read-aloud is unavailable in this browser session. Written guidance remains fully visible.'
        );
        setStatus('idle');
        setActiveId(null);
      }
    },
    [isSupported]
  );

  const pause = useCallback(() => {
    if (!isSupported) return;
    try {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause();
        setStatus('paused');
      }
    } catch {
      // ignore if browser lacks pause support
    }
  }, [isSupported]);

  const resume = useCallback(() => {
    if (!isSupported) return;
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setStatus('playing');
      }
    } catch {
      // ignore
    }
  }, [isSupported]);

  return {
    isSupported,
    status,
    activeId,
    errorNotice,
    play,
    pause,
    resume,
    stop
  };
}
