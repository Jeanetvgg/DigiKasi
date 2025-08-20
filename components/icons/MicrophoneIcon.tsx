import React from 'react';

interface MicrophoneIconProps {
  isListening?: boolean;
}

const MicrophoneIcon: React.FC<MicrophoneIconProps> = ({ isListening = false }) => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    {isListening && <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" fill="none" className="animate-ping absolute opacity-75" />}
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path>
  </svg>
);

export default MicrophoneIcon;