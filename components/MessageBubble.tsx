
import React from 'react';
import { Message } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === 'user';
  const isAI = message.sender === 'ai';

  const handleHelpClick = () => {
    alert("Lead generation simulated! A consultant will contact you shortly to discuss your needs.");
  };

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {isAI && (
        <div className="w-10 h-10 rounded-full bg-indigo-600 flex-shrink-0 flex items-center justify-center">
          <BotIcon />
        </div>
      )}

      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`rounded-2xl p-4 max-w-md md:max-w-lg text-white ${isUser ? 'bg-blue-600 rounded-br-none' : 'bg-gray-700 rounded-bl-none'}`}>
            <p className="text-base whitespace-pre-wrap">{message.text}</p>
        </div>
        {isAI && (
            <div className="mt-2">
                <button
                    onClick={handleHelpClick}
                    className="bg-green-600 text-white text-sm font-semibold py-2 px-4 rounded-full hover:bg-green-500 transition duration-300 ease-in-out transform hover:scale-105 shadow-md">
                    Get Professional Help
                </button>
            </div>
        )}
      </div>

      {isUser && (
        <div className="w-10 h-10 rounded-full bg-gray-600 flex-shrink-0 flex items-center justify-center">
          <UserIcon />
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
