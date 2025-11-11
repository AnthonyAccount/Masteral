import React, { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { STILogo } from '../components/icons';

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);

interface WelcomeProps {
    onLoginSuccess: () => void;
    onGoToLandingPage: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onLoginSuccess, onGoToLandingPage }) => {
    const [isSignInActive, setIsSignInActive] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        const auth = getAuth();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            setError('');
            onLoginSuccess();
        } catch (error: any) {
            if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
                setError('Invalid email or password.');
            } else {
                setError('An error occurred during login.');
                console.error('Firebase authentication error:', error);
            }
        }
    };

    const GhostButton: React.FC<{ children: React.ReactNode; onClick: () => void; }> = ({ children, onClick }) => (
        <button onClick={onClick} className="px-12 py-3 font-bold text-white uppercase tracking-wider bg-transparent border-2 border-white rounded-full transition-transform transform hover:scale-105 focus:outline-none">
            {children}
        </button>
    );

    return (
        <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4 font-sans">
            <div className="relative w-full max-w-4xl h-[500px] bg-white rounded-2xl shadow-2xl overflow-hidden">

                {/* Sign In Panel */}
                <div className={`absolute top-0 left-0 h-full w-1/2 flex items-center justify-center transition-all duration-700 ease-in-out ${isSignInActive ? 'translate-x-0 opacity-100 z-20' : 'translate-x-full opacity-0 z-10 pointer-events-none'}`}>
                    <div className="w-full max-w-sm space-y-6 px-4">
                        <h1 className="text-4xl font-bold text-blue-900 text-center">Sign in</h1>
                         <form className="space-y-4" onSubmit={handleLogin}>
                            <div className="relative">
                              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><UserIcon /></span>
                              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 pl-10 text-gray-900 bg-gray-100 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Email" required />
                            </div>
                            <div className="relative">
                              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><LockIcon /></span>
                              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 pl-10 text-gray-900 bg-gray-100 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Password" required />
                            </div>
                            {error && <p className="text-sm text-red-600 text-center font-medium">{error}</p>}
                            <div>
                              <button type="submit" className="w-full py-3 font-bold text-blue-900 bg-yellow-400 rounded-full hover:bg-yellow-500 transition-all duration-300 transform hover:scale-105 shadow-md">
                                Sign In
                              </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Explore Panel */}
                <div className={`absolute top-0 right-0 h-full w-1/2 flex items-center justify-center transition-all duration-700 ease-in-out ${!isSignInActive ? 'translate-x-0 opacity-100 z-20' : '-translate-x-full opacity-0 z-10 pointer-events-none'}`}>
                    <div className="w-full max-w-sm space-y-6 px-4 text-center">
                         <STILogo className="w-24 h-24 mx-auto" />
                         <h1 className="text-4xl font-bold text-blue-900">Welcome!</h1>
                         <p className="text-gray-600">Explore the programs and opportunities waiting for you at STI College Davao.</p>
                        <button onClick={onGoToLandingPage} className="w-full py-3 font-bold text-white bg-blue-800 rounded-full hover:bg-blue-900 transition-all duration-300 transform hover:scale-105 shadow-md">
                            Visit Homepage
                        </button>
                    </div>
                </div>

                {/* Overlay Panel */}
                <div className={`absolute top-0 left-0 w-1/2 h-full overflow-hidden transition-transform duration-700 ease-in-out z-30 ${isSignInActive ? 'translate-x-full' : 'translate-x-0'}`}>
                    <div className={`relative -left-full h-full w-[200%] bg-gradient-to-r from-yellow-400 to-blue-800 transition-transform duration-700 ease-in-out ${isSignInActive ? 'translate-x-0' : 'translate-x-1/2'}`}>
                        {/* Left Overlay */}
                        <div className="absolute top-0 w-1/2 h-full flex items-center justify-center text-center text-white px-10">
                            <div className="space-y-4">
                                <h1 className="text-4xl font-bold">Welcome Back!</h1>
                                <p>To keep connected with us please login with your personal info</p>
                                <GhostButton onClick={() => setIsSignInActive(true)}>Sign In</GhostButton>
                            </div>
                        </div>

                        {/* Right Overlay */}
                        <div className="absolute top-0 right-0 w-1/2 h-full flex items-center justify-center text-center text-white px-10">
                            <div className="space-y-4">
                                <h1 className="text-4xl font-bold">Hello, Friend!</h1>
                                <p>Enter our world of knowledge and discover your path to success.</p>
                                <GhostButton onClick={() => setIsSignInActive(false)}>Explore Website</GhostButton>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Welcome;
