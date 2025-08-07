import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { generateMatchDescription } from '../services/geminiService';
import { Icon } from './Icon';

interface MatchModalProps {
  currentUser: User;
  matchedUser: User;
  onClose: () => void;
  onStartChat: () => void;
}

const MatchModal: React.FC<MatchModalProps> = ({ currentUser, matchedUser, onClose, onStartChat }) => {
  const [description, setDescription] = useState('Generating match analysis...');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDescription = async () => {
      setIsLoading(true);
      const desc = await generateMatchDescription(currentUser, matchedUser);
      setDescription(desc);
      setIsLoading(false);
    };
    fetchDescription();
  }, [currentUser, matchedUser]);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-lg flex justify-center items-center z-50 animate-fadeIn p-4">
      <div className="bg-surface/80 border border-white/10 rounded-3xl w-full max-w-md p-8 text-center relative transform transition-all animate-slideInUp">
        <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-white transition-colors">
          <Icon path="M6 18L18 6M6 6l12 12" />
        </button>
        <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-4">
          It's a Match!
        </h2>
        <p className="text-text-secondary mb-8">You and {matchedUser.name} have liked each other.</p>
        <div className="flex justify-center items-center space-x-[-2.5rem] mb-8">
          <img src={currentUser.image} alt={currentUser.name} className="w-36 h-36 rounded-full border-4 border-primary object-cover shadow-lg ring-4 ring-primary/20" />
          <img src={matchedUser.image} alt={matchedUser.name} className="w-36 h-36 rounded-full border-4 border-secondary object-cover shadow-lg ring-4 ring-secondary/20" />
        </div>

        <div className="bg-background/50 p-4 rounded-xl mb-8 min-h-[100px]">
          <h3 className="text-sm font-semibold text-accent mb-2 flex items-center justify-center">
             <Icon path="M9.978 12.355a.75.75 0 01-1.29-1.01L12 6l3.312 5.345a.75.75 0 11-1.29 1.01L12 9.498l-2.022 2.857zM12 13.5a.75.75 0 01.75.75v4.5a.75.75 0 11-1.5 0v-4.5a.75.75 0 01.75-.75z" className="w-5 h-5 mr-2" />
            AI Compatibility Read
          </h3>
          {isLoading ? (
            <div className="animate-pulse flex space-x-4">
              <div className="flex-1 space-y-3 py-1">
                <div className="h-2 bg-slate-700 rounded"></div>
                <div className="space-y-2">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-2 bg-slate-700 rounded col-span-2"></div>
                    <div className="h-2 bg-slate-700 rounded col-span-1"></div>
                  </div>
                  <div className="h-2 bg-slate-700 rounded"></div>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-text-primary text-sm">{description}</p>
          )}
        </div>
        
        <div className="flex flex-col space-y-3">
          <button
            onClick={onStartChat}
            className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-all transform hover:scale-105"
          >
            Send a Message
          </button>
          <button
            onClick={onClose}
            className="w-full bg-surface text-text-secondary font-semibold py-3 px-4 rounded-xl hover:bg-white/10 transition-colors"
          >
            Keep Swiping
          </button>
        </div>
      </div>
    </div>
  );
};

export default MatchModal;