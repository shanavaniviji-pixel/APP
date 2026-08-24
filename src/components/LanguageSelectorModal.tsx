import React from 'react';
import { useApp } from '../context/AppContext';
import { LanguageCode } from '../types';
import { Languages, Check, X } from 'lucide-react';

export const LanguageSelectorModal: React.FC = () => {
  const { languageModalOpen, setLanguageModalOpen, language, setLanguage, showToast } = useApp();

  if (!languageModalOpen) return null;

  const languagesList: { code: LanguageCode; nativeName: string; englishName: string; sample: string }[] = [
    {
      code: 'en',
      nativeName: 'English',
      englishName: 'English',
      sample: 'Welcome to ARISE Grand Luxury Resort & Hotels',
    },
    {
      code: 'kn',
      nativeName: 'ಕನ್ನಡ',
      englishName: 'Kannada',
      sample: 'ಅರೈಸ್ ಗ್ರ್ಯಾಂಡ್ ಐಷಾರಾಮಿ ರೆಸಾರ್ಟ್‌ಗೆ ಸುಸ್ವಾಗತ',
    },
    {
      code: 'ta',
      nativeName: 'தமிழ்',
      englishName: 'Tamil',
      sample: 'அரைஸ் கிராண்ட் லக்ஷரி ரிசார்ட்டிற்கு நல்வரவு',
    },
    {
      code: 'hi',
      nativeName: 'हिन्दी',
      englishName: 'Hindi',
      sample: 'अराइज ग्रैंड लक्ज़री रिज़ॉर्ट में आपका स्वागत है',
    },
  ];

  const handleSelectLanguage = (code: LanguageCode, nativeName: string) => {
    setLanguage(code);
    setLanguageModalOpen(false);
    showToast(`Language set to ${nativeName} (${code.toUpperCase()})`, 'info');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-sm bg-[#15171C] rounded-t-3xl sm:rounded-3xl p-5 shadow-2xl border border-white/10 animate-in slide-in-from-bottom-6 duration-300 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#C5A059]/10 text-[#C5A059]">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-base text-white">
                Choose Language / ಭಾಷೆ / மொழி
              </h2>
              <p className="text-xs text-[#8E9299]">
                Select your preferred interface language
              </p>
            </div>
          </div>
          <button
            id="btn-close-lang-modal"
            onClick={() => setLanguageModalOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/10 text-[#8E9299] hover:text-white cursor-pointer"
            aria-label="Close language selector"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2 mt-4">
          {languagesList.map((lang) => {
            const isSelected = language === lang.code;
            return (
              <button
                key={lang.code}
                id={`btn-lang-${lang.code}`}
                onClick={() => handleSelectLanguage(lang.code, lang.nativeName)}
                className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#C5A059]/15 border-[#C5A059] text-white font-semibold'
                    : 'bg-[#0A0B0D] border-white/10 hover:border-[#C5A059]/40 text-[#8E9299] hover:text-white'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-base text-white">{lang.nativeName}</span>
                    <span className="text-xs text-[#8E9299]">
                      ({lang.englishName})
                    </span>
                  </div>
                  <p className="text-[11px] text-[#8E9299] mt-0.5 font-normal line-clamp-1">
                    {lang.sample}
                  </p>
                </div>
                {isSelected && (
                  <div className="w-6 h-6 rounded-full bg-[#C5A059] text-black flex items-center justify-center font-bold">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
