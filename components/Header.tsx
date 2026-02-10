
import React, { useState, useCallback } from 'react';
import { refineSearchQuery } from '../services/geminiService';

interface HeaderProps {
  onReset: () => void;
  onProfile: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onReset, onProfile, searchQuery, setSearchQuery }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const handleVoiceSearch = useCallback(async () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;
      setIsSearchOpen(true);
      setSearchQuery('Refining intent...');
      
      try {
        const refined = await refineSearchQuery(transcript);
        setSearchQuery(refined);
      } catch (e) {
        setSearchQuery(transcript);
      }
    };

    recognition.start();
  }, [setSearchQuery]);

  return (
    <header className="sticky top-0 z-40 w-full bg-brand-sand/80 dark:bg-slate-950/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between gap-4">
        {!isSearchOpen ? (
          <div 
            className="flex items-center gap-2 cursor-pointer shrink-0" 
            onClick={onReset}
          >
            <div className="w-8 h-8 rounded-xl bg-brand-blue flex items-center justify-center shadow-lg shadow-brand-blue/20">
              <i className="fas fa-brain text-white text-xs"></i>
            </div>
            <span className="text-xl font-bold tracking-tight text-brand-charcoal dark:text-white">
              Market<span className="text-brand-blue">Lens</span>
            </span>
          </div>
        ) : (
          <div className="flex-1 relative animate-in slide-in-from-right-2 duration-300">
             <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-brand-warmgrey text-xs"></i>
             <input 
               autoFocus
               type="text" 
               placeholder="Search stocks, indices, IPOs..."
               className="w-full bg-white dark:bg-slate-800 border border-black/10 dark:border-white/10 rounded-xl py-2 pl-9 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accentBlue/20 transition-all dark:text-white"
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
             />
             <button 
               onClick={handleVoiceSearch}
               className={`absolute right-3 top-1/2 -translate-y-1/2 transition-all ${isListening ? 'text-brand-accentBlue scale-125' : 'text-brand-warmgrey hover:text-brand-accentBlue'}`}
             >
                <i className={`fas ${isListening ? 'fa-microphone animate-pulse' : 'fa-microphone'} text-xs`}></i>
             </button>
          </div>
        )}

        <div className="flex items-center gap-2 shrink-0">
           {!isSearchOpen && (
             <button 
               onClick={handleVoiceSearch}
               className={`w-10 h-10 flex items-center justify-center rounded-full transition-all ${isListening ? 'bg-brand-accentBlue/10 text-brand-accentBlue' : 'text-brand-warmgrey hover:text-brand-accentBlue'}`}
             >
                <i className={`fas fa-microphone ${isListening ? 'animate-pulse' : ''} text-sm`}></i>
             </button>
           )}
           <button 
             onClick={() => {
               if (isSearchOpen) setSearchQuery('');
               setIsSearchOpen(!isSearchOpen);
             }}
             className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${isSearchOpen ? 'text-brand-accentBlue bg-brand-accentBlue/10' : 'text-brand-warmgrey dark:text-slate-400 hover:text-brand-charcoal dark:hover:text-white'}`}
           >
              <i className={`fas ${isSearchOpen ? 'fa-times' : 'fa-search'} text-sm`}></i>
           </button>
           <button 
             onClick={onProfile}
             className="w-10 h-10 rounded-full bg-brand-ivory dark:bg-slate-800 border border-black/5 dark:border-slate-700 flex items-center justify-center text-brand-warmgrey dark:text-slate-400 hover:text-brand-charcoal dark:hover:text-white transition-all shadow-sm"
           >
              <i className="fas fa-user text-xs"></i>
           </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
