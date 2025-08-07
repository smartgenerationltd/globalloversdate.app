
import React from 'react';
import { Icon } from './Icon';

interface EmailVerificationProps {
    onVerified: () => void;
}

const EmailVerification: React.FC<EmailVerificationProps> = ({ onVerified }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-[#1E1B2E] text-text-primary flex flex-col justify-center items-center p-4 animate-fadeIn">
            <div className="w-full max-w-sm bg-surface/50 border border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl text-center">
                <div className="mb-6">
                    <Icon path="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" className="w-16 h-16 mx-auto text-accent"/>
                </div>
                <h1 className="text-3xl font-extrabold text-text-primary mb-3">
                    Confirm Your Email
                </h1>
                <p className="text-text-secondary mb-8">
                    We've sent a verification link to your email. Please click the link to complete your registration.
                </p>
                
                <button
                    onClick={onVerified}
                    className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-all transform hover:scale-105"
                >
                    Continue
                </button>
                 <p className="text-xs text-text-secondary mt-6">
                    Didn't receive an email? <a href="#" onClick={(e) => e.preventDefault()} className="font-semibold text-accent hover:underline">Resend link</a>
                </p>
            </div>
        </div>
    );
};

export default EmailVerification;
