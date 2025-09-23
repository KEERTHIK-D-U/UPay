'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLanguage } from './use-language';

const languageToLocale: Record<string, string> = {
  en: 'en-US',
  hi: 'hi-IN',
  kn: 'kn-IN',
};

export const useSpeech = () => {
  const [isSupported, setIsSupported] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSupported(true);
    }
  }, []);

  const speak = useCallback(
    (text: string, langOverride?: string) => {
      if (!isSupported) {
        console.warn('Speech synthesis not supported by this browser.');
        return;
      }
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = languageToLocale[langOverride || language] || 'en-US';
      window.speechSynthesis.cancel(); // Cancel any previous speech
      window.speechSynthesis.speak(utterance);
    },
    [isSupported, language]
  );

  return { speak, isSpeechSupported: isSupported };
};
