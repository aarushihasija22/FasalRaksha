import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAppData } from '../context/AppDataContext';
import { analyzeCropPostHarvest } from '../lib/cropRiskModel';
import { useSpeechRecognition } from '../hooks/useSpeechSynthesis';
import { PrototypeBadge } from '../components/common/PrototypeBadge';
import {
  Camera,
  Upload,
  Mic,
  MicOff,
  Sparkles,
  ShieldAlert,
  Loader2,
  CheckCircle2,
  Image as ImageIcon,
  ArrowRight,
  Info
} from 'lucide-react';

export const ScanPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { farmer, addCropBatch } = useAppData();
  const navigate = useNavigate();
  const isHi = language === 'hi';

  const [selectedPreset, setSelectedPreset] = useState<'spoiledTomato' | 'healthyTomato' | 'potatoBatch'>('spoiledTomato');
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState<number>(0);

  const { startListening, stopListening, isListening } = useSpeechRecognition();

  const presets = [
    {
      id: 'spoiledTomato' as const,
      name: t.scan.demoPresets.spoiledTomato,
      img: '/demo-crops/spoiled-tomato.svg',
      desc: isHi ? 'सुनीता देवी का 100 किग्रा टमाटर बैच (फंगल जोखिम)' : 'Sunita Devi’s 100 kg Tomato Batch (High Risk)'
    },
    {
      id: 'healthyTomato' as const,
      name: t.scan.demoPresets.healthyTomato,
      img: '/demo-crops/healthy-tomato.svg',
      desc: isHi ? 'ताजा व सुरक्षित टमाटर' : 'Fresh Grade A Tomato'
    },
    {
      id: 'potatoBatch' as const,
      name: t.scan.demoPresets.potatoBatch,
      img: '/demo-crops/potato-batch.svg',
      desc: isHi ? 'क्योर्ड आलू खेप' : 'Cured Potato Storage Batch'
    },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVoiceNote = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening(language, (recognizedText) => {
        setNotes((prev) => (prev ? `${prev} ${recognizedText}` : recognizedText));
      });
    }
  };

  const startAnalysis = () => {
    setIsScanning(true);
    setScanStep(1);

    // Step 1: Checking crop condition...
    setTimeout(() => {
      setScanStep(2);
      // Step 2: Estimating safe storage window...
      setTimeout(() => {
        setScanStep(3);
        // Step 3: Finding suitable storage...
        setTimeout(() => {
          // Retrieve draft or use defaults
          let cropType = selectedPreset === 'potatoBatch' ? 'Potato' : 'Tomato';
          let quantity = 100;

          try {
            const savedDraft = sessionStorage.getItem('fasalraksha_current_draft');
            if (savedDraft) {
              const parsed = JSON.parse(savedDraft);
              cropType = parsed.cropType || cropType;
              quantity = parsed.quantityKg || quantity;
            }
          } catch {}

          const newBatch = analyzeCropPostHarvest({
            cropType: cropType as any,
            quantityKg: quantity,
            imagePreset: customImage ? 'custom' : selectedPreset,
            imageUrl: customImage || presets.find(p => p.id === selectedPreset)?.img,
            notes,
            farmerId: farmer.id,
            farmerName: farmer.name,
          });

          addCropBatch(newBatch);
          setIsScanning(false);
          navigate(`/result/${newBatch.id}`);
        }, 1200);
      }, 1200);
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 bg-agri-100 text-agri-900 px-4 py-1 rounded-full text-xs font-extrabold">
          <Camera className="w-4 h-4 text-agri-700" />
          <span>{isHi ? 'चरण 2: फसल दृश्य जांच' : 'Step 2: Crop Vision Assessment'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-gray-950">{t.scan.title}</h1>
        <p className="text-sm sm:text-base text-gray-600 font-medium max-w-xl mx-auto">
          {t.scan.subtitle}
        </p>
      </div>

      {/* Main Scan Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-gray-200 shadow-rural space-y-8">
        {/* Photo Upload & Camera Option */}
        <div className="space-y-4">
          <label className="block text-sm font-extrabold text-gray-900 pb-1 border-b border-gray-100">
            {t.scan.uploadPrompt}
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Camera / File upload box */}
            <label className="relative flex flex-col items-center justify-center p-8 rounded-3xl border-3 border-dashed border-gray-300 hover:border-agri-500 bg-cream-50/50 hover:bg-cream-50 cursor-pointer transition text-center group">
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileUpload}
                className="sr-only"
              />
              <div className="w-16 h-16 rounded-2xl bg-agri-100 text-agri-700 flex items-center justify-center mb-3 group-hover:scale-110 transition transform">
                <Camera className="w-8 h-8 stroke-[2.2]" />
              </div>
              <span className="font-extrabold text-base text-gray-900">
                {isHi ? 'कैमरा से फोटो लें' : 'Take Crop Photo'}
              </span>
              <span className="text-xs text-gray-500 mt-1">
                {isHi ? 'या गैलरी से फाइल चुनें' : 'or choose from device storage'}
              </span>
            </label>

            {/* Custom preview or current selected demo */}
            <div className="relative rounded-3xl border-2 border-gray-200 overflow-hidden bg-gray-50 flex items-center justify-center min-h-[180px]">
              <img
                src={customImage || presets.find((p) => p.id === selectedPreset)?.img}
                alt="Selected crop preview"
                className="w-full h-full object-cover max-h-56"
              />
              <div className="absolute bottom-2 right-2">
                <PrototypeBadge size="sm" />
              </div>
            </div>
          </div>
        </div>

        {/* Demo Preset Samples Selector */}
        <div className="space-y-4">
          <label className="block text-sm font-extrabold text-gray-900 pb-1 border-b border-gray-100">
            {t.scan.demoTitle}
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {presets.map((p) => {
              const isSelected = selectedPreset === p.id && !customImage;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedPreset(p.id);
                    setCustomImage(null);
                  }}
                  className={`p-4 rounded-2xl border-3 text-left transition-all duration-200 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-agri-50 border-agri-600 ring-4 ring-agri-600/20 shadow-md'
                      : 'bg-white border-gray-200 hover:border-agri-300'
                  }`}
                >
                  <div>
                    <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3 bg-gray-100">
                      <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <p className="font-extrabold text-sm text-gray-900">{p.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{p.desc}</p>
                  </div>
                  {isSelected && (
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-agri-700 bg-agri-100 px-2 py-0.5 rounded-full self-start">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isHi ? 'चयनित' : 'Active'}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Voice or Text Condition Notes */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-extrabold text-gray-900">
              {t.scan.notesLabel}
            </label>
            <button
              type="button"
              onClick={handleVoiceNote}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition active:scale-95 ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-amber-100 text-amber-900 hover:bg-amber-200 border border-amber-300'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{isListening ? (isHi ? 'सुन रहे हैं...' : 'Listening...') : t.scan.voiceBtn}</span>
            </button>
          </div>

          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t.scan.notesPlaceholder}
            className="w-full p-4 rounded-2xl border-2 border-gray-200 focus:border-agri-600 focus:ring-4 focus:ring-agri-600/10 text-sm font-medium text-gray-900 outline-none transition"
          />
        </div>

        {/* Disclaimer */}
        <div className="p-4 bg-amber-50 rounded-2xl border border-amber-300 flex items-start gap-3 text-xs text-amber-900 font-bold">
          <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <span>{t.scan.disclaimer}</span>
        </div>

        {/* Analyze Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={startAnalysis}
            disabled={isScanning}
            className="w-full inline-flex items-center justify-center gap-3 bg-saffron-500 hover:bg-saffron-600 text-white font-extrabold text-lg py-4 px-8 rounded-2xl shadow-xl shadow-saffron-500/25 active:scale-95 transition"
          >
            {isScanning ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                <span>{t.scan.analyzingTitle}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6" />
                <span>{isHi ? 'फसल जोखिम का विश्लेषण करें' : 'Run Crop Risk Analysis'}</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Realistic Scanning Progress Modal */}
      {isScanning && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border-4 border-agri-600 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-agri-100 text-agri-800 flex items-center justify-center mx-auto animate-bounce">
              <Sparkles className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black text-gray-950">{t.scan.analyzingTitle}</h3>
              <p className="text-xs font-bold text-gray-500">{t.prototypeBadge}</p>
            </div>

            {/* 3 Step progress display */}
            <div className="space-y-3 text-left">
              <div className={`p-3.5 rounded-2xl flex items-center gap-3 transition-all ${
                scanStep >= 1 ? 'bg-agri-50 border-2 border-agri-500 text-agri-950 font-extrabold' : 'bg-gray-100 text-gray-400 font-medium'
              }`}>
                {scanStep > 1 ? <CheckCircle2 className="w-5 h-5 text-agri-600" /> : <Loader2 className="w-5 h-5 text-agri-600 animate-spin" />}
                <span className="text-sm">{t.scan.step1}</span>
              </div>

              <div className={`p-3.5 rounded-2xl flex items-center gap-3 transition-all ${
                scanStep >= 2 ? 'bg-agri-50 border-2 border-agri-500 text-agri-950 font-extrabold' : 'bg-gray-100 text-gray-400 font-medium'
              }`}>
                {scanStep > 2 ? <CheckCircle2 className="w-5 h-5 text-agri-600" /> : scanStep === 2 ? <Loader2 className="w-5 h-5 text-agri-600 animate-spin" /> : <div className="w-5 h-5 rounded-full border-2 border-gray-300" />}
                <span className="text-sm">{t.scan.step2}</span>
              </div>

              <div className={`p-3.5 rounded-2xl flex items-center gap-3 transition-all ${
                scanStep >= 3 ? 'bg-agri-50 border-2 border-agri-500 text-agri-950 font-extrabold' : 'bg-gray-100 text-gray-400 font-medium'
              }`}>
                {scanStep === 3 ? <Loader2 className="w-5 h-5 text-agri-600 animate-spin" /> : <div className="w-5 h-5 rounded-full border-2 border-gray-300" />}
                <span className="text-sm">{t.scan.step3}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
