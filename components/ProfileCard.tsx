import React from 'react';
import { User } from '../types';
import { Icon } from './Icon';

interface ProfileCardProps {
  user: User;
  isInteractive?: boolean;
  hasBeenLikedBy?: boolean;
  onLike?: () => void;
  onInstantMatch?: () => void;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ user, isInteractive, hasBeenLikedBy, onLike, onInstantMatch }) => {
  const canInstantMatch = isInteractive && hasBeenLikedBy && onInstantMatch;
  const showChatButton = isInteractive && user.isOnline;

  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl bg-surface animate-fadeIn">
      <img src={user.image} alt={user.name} className="w-full h-full object-cover" />

      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/95 via-black/80 to-transparent p-6 flex flex-col justify-end">
        <div className="flex items-center gap-3">
          <h2 className="text-4xl font-bold text-white" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.7)' }}>
            {user.name}, <span className="font-light">{user.age}</span>
          </h2>
          {user.isOnline && (
              <span className="w-3.5 h-3.5 bg-green-500 rounded-full ring-2 ring-surface shrink-0" title="Online"></span>
          )}
        </div>
        <div className="flex items-center mt-1 text-text-secondary">
          <Icon path="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" className="w-5 h-5 mr-1.5 flex-shrink-0" />
          <p className="text-base">{user.country}</p>
        </div>
        <p className="text-text-secondary mt-2 text-base line-clamp-2 mb-4">{user.bio}</p>

        {showChatButton && (
          <button
            onClick={canInstantMatch ? onInstantMatch : onLike}
            aria-label={canInstantMatch ? "Instant Match" : "Like and start chat"}
            className={`w-full flex items-center justify-center gap-2 text-lg font-bold py-3 px-4 rounded-xl transition-all transform hover:scale-105 shadow-lg
                ${canInstantMatch 
                  ? 'bg-gradient-to-r from-accent to-teal-400 text-background animate-pulse' 
                  : 'bg-primary/80 backdrop-blur-md text-white hover:bg-primary'}`
            }
          >
            <Icon path="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.72.241c-1.12.072-2.247-.403-2.98-1.257l-1.554-1.748c-.933-1.05-2.236-1.684-3.628-1.684H6.75c-1.105 0-2-.895-2-2v-2.138c0-.97.716-1.798 1.684-1.957l3.486-.697c1.02-.204 2.074-.017 2.95.518l1.548.93c.897.54 1.96.733 2.98.517l3.72-.241z" className="w-6 h-6" />
            <span>{canInstantMatch ? 'Chat Now!' : 'Start Chat'}</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfileCard;
