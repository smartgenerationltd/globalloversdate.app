
import React from 'react';
import { User } from '../types';
import { Icon } from './Icon';

interface UserRowProps {
    user: User;
    onLike: (userId: number) => void;
}

const UserRow: React.FC<UserRowProps> = ({ user, onLike }) => {
    return (
        <div className="flex items-center p-3 bg-surface rounded-2xl gap-4 animate-fadeIn transition-shadow hover:shadow-lg">
            <img src={user.image} alt={user.name} className="w-20 h-20 rounded-xl object-cover shrink-0"/>
            <div className="flex-grow overflow-hidden">
                <div className="flex items-center gap-2">
                     <h3 className="text-lg font-bold text-text-primary truncate">{user.name}, {user.age}</h3>
                     {user.isOnline && <span className="w-2.5 h-2.5 bg-green-500 rounded-full shrink-0 ring-2 ring-surface" title="Online"></span>}
                </div>
                <p className="text-sm text-text-secondary truncate">{user.country}</p>
                <p className="text-sm text-text-secondary mt-1 line-clamp-1">{user.bio}</p>
            </div>
            <button
                onClick={() => onLike(user.id)}
                aria-label={`Like ${user.name}`}
                className="p-3 self-center rounded-full bg-primary/20 text-primary hover:bg-primary hover:text-white transition-all transform hover:scale-110"
            >
                <Icon path="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" className="w-7 h-7" />
            </button>
        </div>
    );
};

export default UserRow;
