
import React from 'react';
import { User } from '../types';
import ProfileCard from './ProfileCard';
import { Icon } from './Icon';

interface ProfileViewProps {
  user: User;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user }) => (
  <div className="p-4 pt-40 flex flex-col items-center animate-fadeIn h-full">
    <div className="flex items-center justify-between w-full max-w-sm mb-6">
      <div className="flex items-center gap-3">
        <h1 className="text-3xl font-bold text-text-primary">Your Profile</h1>
        {user.isPremium && (
            <span className="bg-gradient-to-r from-accent to-secondary text-background font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider">
              Premium
            </span>
        )}
      </div>
       <button className="flex items-center gap-1.5 text-text-secondary hover:text-white transition-colors p-2 rounded-lg hover:bg-surface">
            <Icon path="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" className="w-5 h-5"/>
            <span>Edit</span>
        </button>
    </div>
    <div className="w-full max-w-sm h-full max-h-[600px]">
      <ProfileCard user={user} />
    </div>
  </div>
);

export default ProfileView;