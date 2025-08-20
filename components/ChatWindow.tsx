import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Message, Language } from '../types';
import { CATEGORIES, WELCOME_MESSAGES, LANGUAGE_CODE_MAP } from '../constants';
import { getAiChatResponse } from '../services/geminiService';
import MessageBubble from './MessageBubble';
import CategoryButton from './CategoryButton';
import SendIcon from './icons/SendIcon';
import MicrophoneIcon from './icons/MicrophoneIcon';

const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const isSpeechRecognitionSupported = !!SpeechRecognition;

interface ChatWindowProps {
  language: Language;
  isAudioEnabled: boolean;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ language, isAudioEnabled }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const speak = useCallback((text: string) => {
    if (!isAudioEnabled || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANGUAGE_CODE_MAP[language];
    window.speechSynthesis.speak(utterance);
  }, [isAudioEnabled, language]);

  useEffect(() => {
    const welcomeMessage = WELCOME_MESSAGES[language];
    setMessages([{ id: 'initial-welcome', text: welcomeMessage, sender: 'ai' }]);
    speak(welcomeMessage);
  }, [language, speak]);
  
  useEffect(() => {
    if (!isSpeechRecognitionSupported) {
      console.log("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = LANGUAGE_CODE_MAP[language];
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event: any) => {
      let interimTranscript = '';
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      setUserInput(finalTranscript + interimTranscript);
    };

    recognition.onend = () => {
      setIsListening(false);
    };
    
    recognition.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
    }

    recognitionRef.current = recognition;

    return () => {
        recognition.stop();
    };
  }, [language]);
  
  const handleToggleListening = () => {
    if (!recognitionRef.current) return;
    
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setUserInput('');
      recognitionRef.current.start();
    }
    setIsListening(!isListening);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    window.speechSynthesis.cancel();
    if (isListening) {
        recognitionRef.current?.stop();
        setIsListening(false);
    }

    const userMessage: Message = { id: Date.now().toString(), text, sender: 'user' };
    setMessages((prev) => [...prev, userMessage]);
    setUserInput('');
    setIsListening(false);
    setIsLoading(true);

    try {
      const aiResponseText = await getAiChatResponse(language, [...messages, userMessage]);
      const aiMessage: Message = { id: (Date.now() + 1).toString(), text: aiResponseText, sender: 'ai' };
      setMessages((prev) => [...prev, aiMessage]);
      speak(aiResponseText);
    } catch (error) {
      console.error("Error getting AI response:", error);
      const errorText = "I'm sorry, I'm having trouble connecting. Please try again later.";
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: errorText,
        sender: 'ai'
      };
      setMessages((prev) => [...prev, errorMessage]);
      speak(errorText);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, language, messages, isListening, speak]);

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleSend(userInput);
  };
  
  const handleCategoryClick = (category: string) => {
    handleSend(`Tell me more about ${category}`);
  };

  return (
    <div className="flex flex-col h-full bg-gray-900/50">
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto">
        <div className="space-y-6">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          {isLoading && (
            <div className="flex justify-start items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-indigo-600 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div className="bg-gray-700 rounded-lg p-3 max-w-lg">
                    <div className="animate-pulse flex space-x-2">
                        <div className="rounded-full bg-gray-500 h-2 w-2"></div>
                        <div className="rounded-full bg-gray-500 h-2 w-2"></div>
                        <div className="rounded-full bg-gray-500 h-2 w-2"></div>
                    </div>
                </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
      </div>

       {messages.length <= 1 && !isLoading && (
         <div className="px-4 pb-2">
           <div className="flex flex-wrap gap-2 justify-center">
             {CATEGORIES.map((cat) => (
               <CategoryButton key={cat} category={cat} onClick={handleCategoryClick} />
             ))}
           </div>
         </div>
       )}

      <div className="p-4 sm:p-6 bg-gray-800/80 backdrop-blur-sm border-t border-gray-700/50">
        <form onSubmit={handleFormSubmit} className="flex items-center space-x-3">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder={isListening ? "Listening..." : "Ask a question in your language..."}
            className="flex-1 w-full bg-gray-700 border border-gray-600 rounded-full py-3 px-5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-300"
            disabled={isLoading}
          />
          {isSpeechRecognitionSupported && (
             <button
                type="button"
                onClick={handleToggleListening}
                disabled={isLoading}
                className={`${isListening ? 'text-red-500' : 'text-white'} bg-gray-700 rounded-full p-3 hover:bg-gray-600 disabled:bg-gray-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition duration-300`}
                aria-label={isListening ? 'Stop listening' : 'Start listening'}
              >
                <MicrophoneIcon isListening={isListening} />
              </button>
          )}
          <button
            type="submit"
            disabled={isLoading || !userInput.trim()}
            className="bg-indigo-600 text-white rounded-full p-3 hover:bg-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition duration-300"
            aria-label="Send message"
          >
            <SendIcon />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;