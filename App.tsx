
import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { User, Match, Message, RoomCategory } from './types';
import { INITIAL_USERS, CURRENT_USER_ID } from './constants';
import { generateUsers } from './services/userGenerator';
import ProfileCard from './components/ProfileCard';
import ChatWindow from './components/ChatWindow';
import { Icon } from './components/Icon';
import ProfileView from './components/ProfileView';
import PremiumModal from './components/PremiumModal';
import SignIn from './components/SignIn';
import EmailVerification from './components/EmailVerification';
import ProfileSetup from './components/ProfileSetup';
import MatchModal from './components/MatchModal';
import UserRow from './components/UserRow';

type View = 'SWIPE' | 'MATCHES' | 'PROFILE' | 'CHAT';
type AuthStep = 'SIGN_IN' | 'VERIFY_EMAIL' | 'PROFILE_SETUP' | 'AUTHENTICATED';

const ROOM_CATEGORIES: RoomCategory[] = ['BASIC', 'SILVER', 'VIP', 'ELEGANCY', 'LEGACY'];
const PREMIUM_ROOMS: RoomCategory[] = ['SILVER', 'VIP', 'ELEGANCY', 'LEGACY'];
const USERS_PER_PAGE = 25;

const App: React.FC = () => {
    // Auth State
    const [authStep, setAuthStep] = useState<AuthStep>('SIGN_IN');

    // Core App State
    const allGeneratedUsers = useMemo(() => {
        const generated = generateUsers(1000, INITIAL_USERS.length + 1);
        return [...INITIAL_USERS, ...generated];
    }, []);

    const [users, setUsers] = useState<User[]>(allGeneratedUsers);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [profiles, setProfiles] = useState<User[]>([]);
    const [matches, setMatches] = useState<Match[]>([]);
    const [view, setView] = useState<View>('SWIPE');
    const [activeRoom, setActiveRoom] = useState<RoomCategory>('BASIC');
    const [activeChatId, setActiveChatId] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    
    // Modal State
    const [showPremiumModal, setShowPremiumModal] = useState(false);
    const [pendingRoom, setPendingRoom] = useState<RoomCategory | null>(null);
    const [newlyMatchedUser, setNewlyMatchedUser] = useState<User | null>(null);
    
    const prevActiveRoomRef = useRef<RoomCategory | null>(null);

    // ---- AUTHENTICATION HANDLERS ----
    const handleSignIn = () => setAuthStep('VERIFY_EMAIL');
    const handleVerification = () => setAuthStep('PROFILE_SETUP');
    const handleProfileSetup = (country: string) => {
        const userToAuth = users.find(u => u.id === CURRENT_USER_ID);
        if (userToAuth) {
            const updatedUser = { ...userToAuth, country };
            setUsers(prev => prev.map(u => u.id === CURRENT_USER_ID ? updatedUser : u));
            setAuthStep('AUTHENTICATED');
        }
    };

    // ---- DATA INITIALIZATION & SYNC ----
    useEffect(() => {
        if (authStep === 'AUTHENTICATED') {
            const user = users.find(u => u.id === CURRENT_USER_ID);
            if (user) {
                setCurrentUser(user);
                const initialMatches = users.reduce((acc, otherUser) => {
                    if (otherUser.id !== user.id && otherUser.likedBy.includes(user.id) && user.likedBy.includes(otherUser.id)) {
                        acc.push({
                            id: `${Math.min(user.id, otherUser.id)}-${Math.max(user.id, otherUser.id)}`,
                            userIds: [user.id, otherUser.id],
                            messages: [],
                            timestamp: new Date()
                        });
                    }
                    return acc;
                }, [] as Match[]);
                setMatches(initialMatches.sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime()));
            }
        }
    }, [users, authStep]);

    useEffect(() => {
        if (prevActiveRoomRef.current !== activeRoom) {
            setCurrentPage(1);
        }
        prevActiveRoomRef.current = activeRoom;

        if (currentUser) {
            const likedUserIds = new Set(currentUser.likedBy);
            const matchedUserIds = new Set(matches.flatMap(m => m.userIds));
            const potentialProfiles = users.filter(u =>
                u.id !== currentUser.id &&
                u.category === activeRoom &&
                u.isOnline &&
                !likedUserIds.has(u.id) &&
                !matchedUserIds.has(u.id)
            );
            setProfiles(potentialProfiles);
        }
    }, [currentUser, users, matches, activeRoom]);

    useEffect(() => {
        const totalPages = Math.ceil(profiles.length / USERS_PER_PAGE);
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        }
    }, [profiles, currentPage]);

    // ---- CORE APP HANDLERS ----
    const handleSwipe = useCallback((swipedUserId: number, direction: 'like' | 'dislike') => {
        if (!currentUser) return;

        if (direction === 'like') {
            const swipedUser = users.find(u => u.id === swipedUserId);
            const updatedUser = { ...currentUser, likedBy: [...currentUser.likedBy, swipedUserId] };
            setCurrentUser(updatedUser);
            setUsers(prevUsers => prevUsers.map(u => u.id === currentUser.id ? updatedUser : u));
            
            if (swipedUser?.likedBy.includes(currentUser.id)) {
                const newMatch: Match = {
                    id: `${Math.min(currentUser.id, swipedUserId)}-${Math.max(currentUser.id, swipedUserId)}`,
                    userIds: [currentUser.id, swipedUserId],
                    messages: [],
                    timestamp: new Date()
                };
                setMatches(prev => [...prev, newMatch].sort((a,b) => b.timestamp.getTime() - a.timestamp.getTime()));
                setNewlyMatchedUser(swipedUser);
            }
        }
    }, [currentUser, users]);

    const handleInstantMatch = useCallback((matchedUserId: number) => {
        if (!currentUser) return;
        handleSwipe(matchedUserId, 'like');
        const matchId = `${Math.min(currentUser.id, matchedUserId)}-${Math.max(currentUser.id, matchedUserId)}`;
        setView('CHAT');
        setActiveChatId(matchId);
    }, [currentUser, handleSwipe]);
    
    const handleRoomSelection = (room: RoomCategory) => {
        if (currentUser?.isPremium || room === 'BASIC') {
            setActiveRoom(room);
            setView('SWIPE');
        } else {
            setPendingRoom(room);
            setShowPremiumModal(true);
        }
    };
    
    const handleSubscribe = () => {
        if (!currentUser || !pendingRoom) return;
        const updatedUser = { ...currentUser, isPremium: true };
        setCurrentUser(updatedUser);
        setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
        setActiveRoom(pendingRoom);
        setView('SWIPE');
        setShowPremiumModal(false);
        setPendingRoom(null);
    };

    const handleSendMessage = (matchId: string, text: string) => {
        if (!currentUser) return;
        const newMessage: Message = { id: `${Date.now()}`, senderId: currentUser.id, text, timestamp: new Date() };
        setMatches(prev => prev.map(m => m.id === matchId ? { ...m, messages: [...m.messages, newMessage] } : m));
    };

    // ---- RENDER LOGIC & COMPONENTS ----
    const activeChatMatch = useMemo(() => matches.find(m => m.id === activeChatId), [matches, activeChatId]);
    const activeChatMatchedUser = useMemo(() => {
        if (!activeChatMatch || !currentUser) return null;
        const matchedUserId = activeChatMatch.userIds.find(id => id !== currentUser.id);
        return users.find(u => u.id === matchedUserId) ?? null;
    }, [activeChatMatch, currentUser, users]);

    if (authStep !== 'AUTHENTICATED') {
        switch (authStep) {
            case 'SIGN_IN': return <SignIn onSignIn={handleSignIn} />;
            case 'VERIFY_EMAIL': return <EmailVerification onVerified={handleVerification} />;
            case 'PROFILE_SETUP': return <ProfileSetup onComplete={handleProfileSetup} />;
            default: return null;
        }
    }
    
    if (!currentUser) return <div className="flex items-center justify-center h-screen bg-background text-white">Loading profile...</div>;
    
    const AppHeader = () => (
      <header className="fixed top-0 left-0 right-0 z-20 bg-sky-400 shadow-md">
        <div className="container mx-auto px-4 py-3">
            <div className="grid grid-cols-3 items-center">
                 <div className="flex justify-start"></div>
                 <h1 className="text-[24px] font-bold italic text-white text-center">Global Lovers Date</h1>
                <div className="flex justify-end"></div>
            </div>
        </div>
        <nav className="bg-yellow-400 overflow-x-auto">
            <div className="container mx-auto px-2 flex items-center justify-center space-x-1 sm:space-x-2">
                {ROOM_CATEGORIES.map(room => (
                    <button key={room} onClick={() => handleRoomSelection(room)}
                        className={`py-2 px-3 text-sm font-bold rounded-t-lg transition-colors flex items-center gap-1.5 ${activeRoom === room ? 'bg-background/20 text-white' : 'text-black/70 hover:bg-black/10'}`}>
                        {PREMIUM_ROOMS.includes(room) && !currentUser.isPremium && <Icon path="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" className="w-4 h-4" />}
                        <span>{room.charAt(0) + room.slice(1).toLowerCase()} Chatroom</span>
                    </button>
                ))}
            </div>
        </nav>
      </header>
    );

    const MainContent = () => {
        if (view === 'CHAT' && activeChatMatch && activeChatMatchedUser) {
            return <ChatWindow match={activeChatMatch} currentUser={currentUser} matchedUser={activeChatMatchedUser} onSendMessage={handleSendMessage} onBack={() => setView('MATCHES')} />;
        }
        if (view === 'MATCHES') {
            return (
                <div className="pt-32 p-4 animate-fadeIn">
                    <h1 className="text-3xl font-bold text-text-primary mb-6">Matches</h1>
                    {matches.length > 0 ? (
                        <div className="space-y-4">
                            {matches.map(match => {
                                const matchedUser = users.find(u => u.id === match.userIds.find(id => id !== currentUser.id));
                                if (!matchedUser) return null;
                                const lastMessage = match.messages[match.messages.length - 1];
                                return (
                                    <div key={match.id} onClick={() => { setView('CHAT'); setActiveChatId(match.id);}} className="flex items-center p-3 bg-surface rounded-2xl cursor-pointer hover:bg-surface/80 transition-colors">
                                        <img src={matchedUser.image} alt={matchedUser.name} className="w-16 h-16 rounded-full object-cover mr-4 shrink-0"/>
                                        <div className="flex-grow overflow-hidden">
                                            <h3 className="text-lg font-bold text-text-primary truncate">{matchedUser.name}</h3>
                                            <p className="text-sm text-text-secondary truncate">{lastMessage ? `${lastMessage.senderId === currentUser.id ? 'You: ' : ''}${lastMessage.text}` : 'You matched! Say hi!'}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="text-center text-text-secondary pt-20"><Icon path="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" className="w-16 h-16 mx-auto mb-4"/><h3 className="text-xl font-bold text-white">No Matches Yet</h3><p>Keep swiping to find your perfect match!</p></div>
                    )}
                </div>
            );
        }
        if (view === 'PROFILE') return <ProfileView user={currentUser} />;
        
        if (view === 'SWIPE') {
            const indexOfLastUser = currentPage * USERS_PER_PAGE;
            const indexOfFirstUser = indexOfLastUser - USERS_PER_PAGE;
            const currentProfiles = profiles.slice(indexOfFirstUser, indexOfLastUser);
            const totalPages = Math.ceil(profiles.length / USERS_PER_PAGE);

            const paginate = (pageNumber: number) => {
                if (pageNumber > 0 && pageNumber <= totalPages) {
                    setCurrentPage(pageNumber);
                }
            };
    
            return (
                <div className="pt-32 p-4 animate-fadeIn space-y-3 overflow-y-auto h-full pb-20">
                    {currentProfiles.length > 0 ? (
                        <>
                            {currentProfiles.map(user => (
                                <UserRow
                                    key={user.id}
                                    user={user}
                                    onLike={(userId) => handleSwipe(userId, 'like')}
                                />
                            ))}
                            {totalPages > 1 && (
                                <div className="flex justify-center items-center pt-6 pb-4 text-text-primary">
                                    <button
                                        onClick={() => paginate(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className="px-4 py-2 mx-2 bg-surface rounded-lg transition-colors hover:bg-primary/80 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Previous
                                    </button>
                                    <span className="text-text-secondary">
                                        Page {currentPage} of {totalPages}
                                    </span>
                                    <button
                                        onClick={() => paginate(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        className="px-4 py-2 mx-2 bg-surface rounded-lg transition-colors hover:bg-primary/80 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Next
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center text-text-secondary pt-20 flex flex-col items-center justify-center h-full">
                            <Icon path="M15.182 16.182a4.5 4.5 0 01-6.364 0l-1.12-1.122a4.5 4.5 0 01-6.364-6.364l1.122-1.12a4.5 4.5 0 016.364 0l1.12 1.122a4.5 4.5 0 016.364 6.364l-1.122 1.12z" className="w-16 h-16 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-white">No More Profiles</h3>
                            <p>Try changing rooms or check back later!</p>
                        </div>
                    )}
                </div>
            );
        }
        return null;
    };
    
    const BottomNav = () => (
        <nav className="fixed bottom-0 left-0 right-0 bg-yellow-400/80 backdrop-blur-md z-20 border-t border-black/10">
            <div className="container mx-auto px-4 flex justify-around items-center h-16">
                {[
                    { id: 'SWIPE', label: 'Discover', icon: "M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" },
                    { id: 'MATCHES', label: 'Matches', icon: "M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193l-3.72.241c-1.12.072-2.247-.403-2.98-1.257l-1.554-1.748c-.933-1.05-2.236-1.684-3.628-1.684H6.75c-1.105 0-2-.895-2-2v-2.138c0-.97.716-1.798 1.684-1.957l3.486-.697c1.02-.204 2.074-.017 2.95.518l1.548.93c.897.54 1.96.733 2.98.517l3.72-.241z" },
                    { id: 'PROFILE', label: 'Profile', icon: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" },
                ].map(item => (
                    <button key={item.id} onClick={() => setView(item.id as View)} className={`flex flex-col items-center justify-center w-20 transition-colors ${view === item.id ? 'text-primary' : 'text-black/80 hover:text-primary'}`}>
                        <Icon path={item.icon} className="w-7 h-7 mb-0.5" />
                        <span className="text-xs font-bold">{item.label}</span>
                    </button>
                ))}
            </div>
        </nav>
    );

    return (
        <div className="h-screen w-screen overflow-hidden bg-background text-text-primary font-sans">
            <div className="relative h-full w-full">
                {view !== 'CHAT' && <AppHeader />}
                <main className={`h-full ${view !== 'CHAT' ? 'pb-16' : ''}`}><MainContent /></main>
                {view !== 'CHAT' && <BottomNav />}

                {newlyMatchedUser && <MatchModal currentUser={currentUser} matchedUser={newlyMatchedUser} onClose={() => setNewlyMatchedUser(null)} onStartChat={() => {
                    const matchId = `${Math.min(currentUser.id, newlyMatchedUser.id)}-${Math.max(currentUser.id, newlyMatchedUser.id)}`;
                    setNewlyMatchedUser(null); setView('CHAT'); setActiveChatId(matchId);
                }} />}
                
                {showPremiumModal && pendingRoom && PREMIUM_ROOMS.includes(pendingRoom) && <PremiumModal room={pendingRoom as Exclude<RoomCategory, 'BASIC'>} onClose={() => setShowPremiumModal(false)} onSubscribe={handleSubscribe} />}
            </div>
        </div>
    );
};

export default App;
