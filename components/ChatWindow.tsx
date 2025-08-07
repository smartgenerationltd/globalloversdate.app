import React, { useState, useRef, useEffect } from 'react';
import { Match, User, Message } from '../types';
import { CURRENT_USER_ID } from '../constants';
import { generateIcebreaker } from '../services/geminiService';
import { Icon } from './Icon';

interface ChatWindowProps {
  match: Match;
  currentUser: User;
  matchedUser: User;
  onSendMessage: (matchId: string, text: string) => void;
  onBack: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ match, currentUser, matchedUser, onSendMessage, onBack }) => {
  const [newMessage, setNewMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [match.messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(match.id, newMessage);
      setNewMessage('');
    }
  };

  const handleGenerateIcebreaker = async () => {
    setIsGenerating(true);
    const icebreaker = await generateIcebreaker(currentUser.name, matchedUser.name);
    setNewMessage(icebreaker);
    setIsGenerating(false);
  };

  return (
    <div className="flex flex-col h-full bg-background animate-fadeIn">
      <header className="flex items-center p-4 bg-surface/80 backdrop-blur-md shadow-md z-10 sticky top-0">
        <button onClick={onBack} className="text-text-secondary hover:text-white mr-4 p-2 rounded-full hover:bg-white/10 transition-colors">
            <Icon path="M15.75 19.5L8.25 12l7.5-7.5" className="w-6 h-6" />
        </button>
        <div className="relative mr-4 shrink-0">
            <img src={matchedUser.image} alt={matchedUser.name} className="w-12 h-12 rounded-full object-cover"/>
            {matchedUser.isOnline && (
                <span className="absolute bottom-0 right-0 block h-3.5 w-3.5 rounded-full bg-green-500 ring-2 ring-surface" title="Online"></span>
            )}
        </div>
        <h2 className="text-xl font-bold text-text-primary">{matchedUser.name}</h2>
      </header>

      <main className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {match.messages.map((message) => (
            <div key={message.id} className={`flex items-end gap-3 ${message.senderId === CURRENT_USER_ID ? 'justify-end' : 'justify-start'}`}>
              {message.senderId !== CURRENT_USER_ID && <img src={matchedUser.image} className="w-8 h-8 rounded-full object-cover self-start" alt={matchedUser.name} />}
              <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl text-base ${
                  message.senderId === CURRENT_USER_ID
                    ? 'bg-gradient-to-br from-primary to-secondary text-white rounded-br-lg'
                    : 'bg-surface text-text-primary rounded-bl-lg'
                }`}>
                <p>{message.text}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="p-4 bg-transparent sticky bottom-0">
        {match.messages.length === 0 && (
          <div className="text-center mb-3">
            <button
              onClick={handleGenerateIcebreaker}
              disabled={isGenerating}
              className="bg-accent/10 border border-accent/30 text-accent px-4 py-2 rounded-full text-sm font-semibold hover:bg-accent/20 transition-all disabled:opacity-50 disabled:cursor-wait flex items-center justify-center mx-auto"
            >
              <Icon path="M9.978 12.355a.75.75 0 01-1.29-1.01L12 6l3.312 5.345a.75.75 0 11-1.29 1.01L12 9.498l-2.022 2.857zM12 13.5a.75.75 0 01.75.75v4.5a.75.75 0 11-1.5 0v-4.5a.75.75 0 01.75-.75z" className="w-4 h-4 mr-2" />
              {isGenerating ? 'Generating...' : 'AI Icebreaker'}
            </button>
          </div>
        )}
        <form onSubmit={handleSendMessage} className="flex items-center gap-3 bg-surface p-2 rounded-full shadow-lg">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-transparent py-2 px-4 text-text-primary focus:outline-none"
          />
          <button type="submit" className="bg-gradient-to-r from-primary to-secondary text-white rounded-full p-3 hover:opacity-90 transition-opacity transform hover:scale-105 disabled:opacity-50" disabled={!newMessage.trim()}>
            <Icon path="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" className="w-6 h-6"/>
          </button>
        </form>
      </footer>
    </div>
  );
};

export default ChatWindow;