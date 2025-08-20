import React, { useState, useCallback } from 'react';
import ChatWindow from './components/ChatWindow';
import LanguageSelector from './components/LanguageSelector';
import { Language } from './types';
import LogoIcon from './components/icons/LogoIcon';
import SpeakerOnIcon from './components/icons/SpeakerOnIcon';
import SpeakerOffIcon from './components/icons/SpeakerOffIcon';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.English);
  const [chatKey, setChatKey] = useState<number>(0);
  const [isAudioEnabled, setIsAudioEnabled] = useState<boolean>(false);

  const handleLanguageChange = useCallback((newLanguage: Language) => {
    setLanguage(newLanguage);
    setChatKey(prevKey => prevKey + 1);
  }, []);

  const toggleAudio = useCallback(() => {
    setIsAudioEnabled(prev => !prev);
    if (isAudioEnabled) {
      window.speechSynthesis.cancel();
    }
  }, [isAudioEnabled]);

  return (
    <div className="relative flex flex-col h-screen bg-gray-900 text-white font-sans antialiased overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
              <div
                  key={i}
                  className="absolute bg-indigo-500/10 rounded-full"
                  style={{
                      width: `${Math.random() * 5 + 2}rem`,
                      height: `${Math.random() * 5 + 2}rem`,
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animation: `float ${Math.random() * 20 + 10}s linear infinite`,
                      animationDelay: `-${Math.random() * 10}s`,
                  }}
              />
          ))}
      </div>
      <style>{`
        @keyframes float {
          0% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20vh) translateX(10vw); }
          100% { transform: translateY(0) translateX(0); }
        }
      `}</style>
      
      <header className="bg-gray-800/80 backdrop-blur-sm shadow-lg z-10 p-4 border-b border-gray-700/50">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
             <LogoIcon />
             <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">DiGiKaSi AI Advisor</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleAudio}
              aria-label={isAudioEnabled ? 'Disable voice output' : 'Enable voice output'}
              className="text-gray-300 hover:text-white transition-colors duration-200"
            >
              {isAudioEnabled ? <SpeakerOnIcon /> : <SpeakerOffIcon />}
            </button>
            <LanguageSelector selectedLanguage={language} onLanguageChange={handleLanguageChange} />
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden z-10">
        <ChatWindow key={chatKey} language={language} isAudioEnabled={isAudioEnabled} />
      </main>

      <footer className="bg-gray-800/80 backdrop-blur-sm text-center p-2 text-xs text-gray-400 z-10 border-t border-gray-700/50">
        <p>&copy; {new Date().getFullYear()} DiGiKaSi. Empowering Township Entrepreneurs. AI responses may be inaccurate.</p>
      </footer>
    </div>
  );
};

export default App;