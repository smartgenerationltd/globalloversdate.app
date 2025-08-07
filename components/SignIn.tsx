
import React from 'react';

interface SignInProps {
    onSignIn: () => void;
}

const SignIn: React.FC<SignInProps> = ({ onSignIn }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-[#1E1B2E] text-text-primary flex flex-col justify-center items-center p-4 animate-fadeIn">
            <div className="w-full max-w-sm bg-surface/50 border border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl text-center">
                <h1 className="text-2xl font-bold mb-2">Welcome to</h1>
                <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-10">
                    Global Lovers Date
                </h2>

                <div className="space-y-4">
                    {/* Social Buttons */}
                    <button onClick={onSignIn} className="w-full flex items-center justify-center bg-white/10 border border-white/20 text-text-primary font-semibold py-3 px-4 rounded-xl hover:bg-white/20 transition-all transform hover:scale-105">
                        <svg className="w-6 h-6 mr-3" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/><path fill="#FF3D00" d="M6.306,14.691l6.06,4.71C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.658-3.417-11.303-8H6.306C9.656,39.663,16.318,44,24,44z"/><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C44.912,35.62,48,30.28,48,24C48,22.659,47.862,21.35,47.611,20.083z"/></svg>
                        Continue with Google
                    </button>
                    <button onClick={onSignIn} className="w-full flex items-center justify-center bg-white/10 border border-white/20 text-text-primary font-semibold py-3 px-4 rounded-xl hover:bg-white/20 transition-all transform hover:scale-105">
                       <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.01,20.48c-2.37,0-3.12-1.5-4.8-1.5c-1.68,0-2.58,1.51-4.22,1.51c-1.69,0-2.82-1.74-2.82-4.39c0-3.32,2.34-5,4.24-5c1.61,0,2.44,1.49,4.1,1.49c1.66,0,2.55-1.58,4.39-1.58c1.7,0,3.3,1.46,3.3,3.84c0,3.06-2.93,4.47-4.14,4.47C14.3,19.31,13.78,20.48,12.01,20.48z M12.55,4c-1.61,0-3.2,1.07-3.99,1.07c-0.82,0-1.87-1-3.28-1c-1.89,0-3.56,1.4-4.47,3.31c-1.95,4.07,0.14,8.55,2.51,11.23c1.15,1.3,2.56,2.83,4.41,2.83c1.66,0,2.34-1.07,3.99-1.07s2.3,1.07,3.99,1.07c1.85,0,3.24-1.49,4.39-2.79c1.3-1.49,1.91-3.12,1.91-3.12c-0.08-0.04-3.56-1.38-3.56-5.24c0-3.24,2.78-4.76,2.94-4.88c-1.42-2.1-3.56-2.48-4.32-2.52C16.35,3.92,14.65,4,12.55,4z"/></svg>
                        Continue with Apple
                    </button>
                    <button onClick={onSignIn} className="w-full flex items-center justify-center bg-white/10 border border-white/20 text-text-primary font-semibold py-3 px-4 rounded-xl hover:bg-white/20 transition-all transform hover:scale-105">
                        <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22,12c0-5.52-4.48-10-10-10S2,6.48,2,12c0,4.84,3.44,8.87,8,9.8V15H8v-3h2V9.5C10,7.57,11.57,6,13.5,6H16v3h-2c-.55,0-1,.45-1,1v2h3l-.5,3h-2.5v6.8C18.56,20.87,22,16.84,22,12Z"/></svg>
                        Continue with Facebook
                    </button>
                     <p className="text-xs text-center text-text-secondary pt-2">...and more</p>
                </div>

                <p className="text-xs text-text-secondary mt-8">
                    By continuing, you agree to our Terms of Service and Privacy Policy.
                </p>
            </div>
        </div>
    );
};

export default SignIn;
