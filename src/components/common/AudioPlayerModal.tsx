import React, { useEffect } from 'react';
import { Volume2, VolumeX, X, Play, Pause, RotateCcw, Sparkles } from 'lucide-react';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';

interface AudioPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  textToRead: string;
  language: 'hi' | 'en';
  title?: string;
}

export const AudioPlayerModal: React.FC<AudioPlayerModalProps> = ({
  isOpen,
  onClose,
  textToRead,
  language,
  title = language === 'hi' ? 'ऑडियो सलाह (हिंदी में सुनें)' : 'Audio Guidance'
}) => {
  const { speak, stop, isPlaying } = useSpeechSynthesis();

  useEffect(() => {
    if (isOpen) {
      speak(textToRead, language);
    } else {
      stop();
    }
    return () => {
      stop();
    };
  }, [isOpen, textToRead, language, speak, stop]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-4 border-agri-600 relative overflow-hidden">
        {/* Background ambient glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-agri-100 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 relative">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-agri-100 flex items-center justify-center text-agri-700">
              <Volume2 className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-gray-900">{title}</h3>
              <p className="text-xs font-semibold text-agri-700">
                {language === 'hi' ? 'स्पष्ट आवाज में किसान मार्गदर्शन' : 'Clear Spoken Voice Guidance'}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              stop();
              onClose();
            }}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Audio Wave Visualizer Animation */}
        <div className="py-6 flex flex-col items-center justify-center space-y-4">
          <div className="flex items-end justify-center gap-1.5 h-16 w-full max-w-xs px-4">
            {[40, 75, 100, 60, 90, 45, 80, 100, 65, 95, 50, 85, 30].map((height, idx) => (
              <div
                key={idx}
                className={`w-2 rounded-full transition-all duration-300 ${
                  isPlaying ? 'bg-agri-600 animate-pulse' : 'bg-gray-300'
                }`}
                style={{
                  height: isPlaying ? `${Math.max(15, (height * (idx % 2 === 0 ? 1 : 0.7)))}%` : '20%',
                  animationDelay: `${idx * 0.1}s`
                }}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 text-sm font-bold text-agri-800 bg-agri-50 px-4 py-1.5 rounded-full border border-agri-200">
            <Sparkles className="w-4 h-4 text-saffron-500" />
            <span>{isPlaying ? (language === 'hi' ? 'सलाह सुनाई जा रही है...' : 'Playing voice advisory...') : (language === 'hi' ? 'रोक दिया गया' : 'Paused')}</span>
          </div>
        </div>

        {/* Transcript box */}
        <div className="bg-cream-100 rounded-2xl p-4 border border-cream-300 max-h-40 overflow-y-auto text-sm sm:text-base text-gray-800 leading-relaxed font-medium">
          {textToRead}
        </div>

        {/* Controls */}
        <div className="pt-6 flex items-center justify-center gap-4">
          <button
            onClick={() => speak(textToRead, language)}
            className="p-3 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition flex items-center gap-1.5"
            title="Restart"
          >
            <RotateCcw className="w-5 h-5" />
            <span className="text-xs">{language === 'hi' ? 'पुनः सुनें' : 'Replay'}</span>
          </button>

          <button
            onClick={() => {
              if (isPlaying) {
                stop();
              } else {
                speak(textToRead, language);
              }
            }}
            className="px-6 py-3.5 rounded-2xl bg-agri-700 hover:bg-agri-800 text-white font-extrabold shadow-lg shadow-agri-700/30 flex items-center gap-2 transition active:scale-95"
          >
            {isPlaying ? (
              <>
                <Pause className="w-5 h-5" />
                <span>{language === 'hi' ? 'रोकें' : 'Pause'}</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" />
                <span>{language === 'hi' ? 'चलाएं' : 'Play'}</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              stop();
              onClose();
            }}
            className="px-5 py-3.5 rounded-2xl bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold text-sm transition"
          >
            {language === 'hi' ? 'समझ गया' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};
