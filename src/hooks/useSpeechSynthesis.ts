import { useState, useEffect, useCallback } from 'react';

export function useSpeechSynthesis() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [supported, setSupported] = useState(false);
  const [currentUtterance, setCurrentUtterance] = useState<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSupported(true);
    }
  }, []);

  const speak = useCallback((text: string, lang: 'hi' | 'en' = 'hi') => {
    if (typeof window === 'undefined') return;

    if (window.speechSynthesis) {
      window.speechSynthesis.cancel(); // cancel any active speech

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
      utterance.rate = 0.9; // slightly measured pace for clear comprehension
      utterance.pitch = 1.0;

      // Try to find native Hindi / Indian English voice
      const voices = window.speechSynthesis.getVoices();
      const targetVoice = voices.find(v => 
        (lang === 'hi' && (v.lang.includes('hi') || v.name.toLowerCase().includes('hindi') || v.name.toLowerCase().includes('india'))) ||
        (lang === 'en' && (v.lang === 'en-IN' || v.name.toLowerCase().includes('india')))
      );
      if (targetVoice) {
        utterance.voice = targetVoice;
      }

      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);

      setCurrentUtterance(utterance);
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);

      // Safety timeout in case onend doesn't trigger on some mobile browsers
      const estimatedDurationMs = Math.max(3000, (text.split(' ').length / 2.5) * 1000);
      setTimeout(() => {
        setIsPlaying(false);
      }, estimatedDurationMs + 1000);
    } else {
      // Simulated playback fallback
      setIsPlaying(true);
      setTimeout(() => setIsPlaying(false), 5000);
    }
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, []);

  return {
    speak,
    stop,
    isPlaying,
    supported
  };
}

export function useSpeechRecognition() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      setSupported(true);
    }
  }, []);

  const startListening = useCallback((lang: 'hi' | 'en' = 'hi', onResult?: (text: string) => void) => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (event: any) => {
          const resultText = event.results[0][0].transcript;
          setTranscript(resultText);
          if (onResult) onResult(resultText);
          setIsListening(false);
        };
        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);

        recognition.start();
      } catch (err) {
        console.error('Speech recognition error:', err);
        setIsListening(false);
      }
    } else {
      // Mock simulation for dev
      setIsListening(true);
      setTimeout(() => {
        const simulatedText = lang === 'hi' 
          ? 'कल शाम को बारिश हुई थी, कुछ टमाटरों पर हल्के काले धब्बे दिख रहे हैं।'
          : 'It rained yesterday evening, some tomatoes have small dark spots.';
        setTranscript(simulatedText);
        if (onResult) onResult(simulatedText);
        setIsListening(false);
      }, 3000);
    }
  }, []);

  const stopListening = useCallback(() => {
    setIsListening(false);
  }, []);

  return {
    isListening,
    transcript,
    setTranscript,
    startListening,
    stopListening,
    supported
  };
}
