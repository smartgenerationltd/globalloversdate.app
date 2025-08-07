
import React from 'react';
import { Icon } from './Icon';
import { RoomCategory } from '../types';

interface PremiumModalProps {
  onClose: () => void;
  onSubscribe: () => void;
  room: Exclude<RoomCategory, 'BASIC'>;
}

const roomPrices: Record<Exclude<RoomCategory, 'BASIC'>, number> = {
    SILVER: 10,
    VIP: 30,
    ELEGANCY: 40,
    LEGACY: 50,
};

const PremiumModal: React.FC<PremiumModalProps> = ({ onClose, onSubscribe, room }) => {
  const price = roomPrices[room];
  const roomName = room.charAt(0).toUpperCase() + room.slice(1).toLowerCase();

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-lg flex justify-center items-center z-50 animate-fadeIn p-4">
      <div className="bg-surface/80 border border-white/10 rounded-3xl w-full max-w-sm p-8 text-center relative transform transition-all animate-slideInUp">
        <button onClick={onClose} className="absolute top-4 right-4 text-text-secondary hover:text-white transition-colors">
          <Icon path="M6 18L18 6M6 6l12 12" />
        </button>
        <div className="mb-4">
            <Icon path="M15.75 5.25a3 3 0 013 3m3 0a3 3 0 01-3 3m0-3h-3m3 0l-3.75-3.75M15.75 8.25v-3m0 3v3m-6-3a3 3 0 013-3m-3 3a3 3 0 01-3-3m3 3h-3m3 3l-3.75 3.75M8.25 8.25v-3m0 3v3m-3.75-3.75a3 3 0 013-3m-3 3a3 3 0 01-3-3m3 3h-3m6 6a3 3 0 013-3m-3 3a3 3 0 01-3-3m3 3h-3m-3-3.75a3 3 0 013-3m-3 3a3 3 0 01-3-3m3 3h-3m3 3l-3.75 3.75M8.25 15.75v-3m0 3v3" className="w-16 h-16 mx-auto text-accent"/>
        </div>
        <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary mb-3">
          Go Premium!
        </h2>
        <p className="text-text-secondary mb-6">Upgrade to access the <span className="font-bold text-white">{roomName}</span> room and unlock all premium benefits.</p>
        
        <ul className="text-left space-y-3 mb-8 text-text-primary">
            <li className="flex items-center"><Icon path="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" className="w-6 h-6 mr-3 text-accent"/> Access ALL exclusive rooms</li>
            <li className="flex items-center"><Icon path="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" className="w-6 h-6 mr-3 text-accent"/> Stand out with a Premium badge</li>
            <li className="flex items-center"><Icon path="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" className="w-6 h-6 mr-3 text-accent"/> Unlimited likes & priority matching</li>
        </ul>

        <div className="flex flex-col space-y-3">
          <button
            onClick={onSubscribe}
            className="w-full bg-gradient-to-r from-accent to-secondary text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-all transform hover:scale-105"
          >
            Upgrade for ${price}/month
          </button>
          <button
            onClick={onClose}
            className="w-full bg-surface text-text-secondary font-semibold py-2 px-4 rounded-xl hover:bg-white/10 transition-colors"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
};

export default PremiumModal;
