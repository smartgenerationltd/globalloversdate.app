import React, { useState } from 'react';
import { Icon } from './Icon';

interface ProfileSetupProps {
    onComplete: (country: string) => void;
}

const ProfileSetup: React.FC<ProfileSetupProps> = ({ onComplete }) => {
    const [country, setCountry] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (country.trim()) {
            onComplete(country.trim());
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-[#1E1B2E] text-text-primary flex flex-col justify-center items-center p-4 animate-fadeIn">
            <div className="w-full max-w-sm bg-surface/50 border border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl text-center">
                 <div className="mb-6">
                    <Icon path="M12.001,2.002c-5.522,0-10,4.478-10,10s4.478,10,10,10s10-4.478,10-10S17.523,2.002,12.001,2.002z M12.001,17.002c-2.757,0-5-2.243-5-5s2.243-5,5-5s5,2.243,5,5S14.758,17.002,12.001,17.002z M12.001,3.002c2.7,0,5.1,1.07,6.8,2.8l-1.4,1.4c-1.3-1.3-3.1-2.2-5.4-2.2c-4.4,0-8,3.6-8,8c0,1.9,0.7,3.7,1.8,5.1l-1.5,1.5c-1.4-1.8-2.3-4.1-2.3-6.6C2.001,7.032,6.533,3.002,12.001,3.002z" className="w-16 h-16 mx-auto text-accent"/>
                </div>
                <h1 className="text-3xl font-extrabold text-text-primary mb-3">
                    One Last Step...
                </h1>
                <p className="text-text-secondary mb-8">
                    Help others connect with you by adding your country.
                </p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="country" className="block text-sm font-medium text-text-secondary text-left mb-2">
                            Country
                        </label>
                        <input
                            type="text"
                            id="country"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            placeholder="e.g. Brazil"
                            required
                            className="w-full bg-background/50 border border-white/20 text-text-primary py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={!country.trim()}
                        className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Complete Profile
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProfileSetup;
