import { useState, useCallback } from 'react';
import './App.css';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import CardStack from './components/CardStack';
import MatchesView from './components/MatchesView';
import ProfileView from './components/ProfileView';
import MatchModal from './components/MatchModal';
import { MessageCircle } from 'lucide-react';

/* ========================================
   Dummy Profile Data
   ======================================== */
const INITIAL_PROFILES = [
  {
    id: 1,
    name: 'Priya',
    age: 24,
    image: '/profiles/profile_1.png',
    job: 'UX Designer',
    distance: 3,
    bio: 'Adventure seeker & coffee lover ☕ | Let\'s explore the world together! 🌍',
    interests: ['Travel', 'Coffee', 'Art', 'Yoga'],
  },
  {
    id: 2,
    name: 'Arjun',
    age: 26,
    image: '/profiles/profile_2.png',
    job: 'Software Engineer',
    distance: 5,
    bio: 'Code by day, guitar by night 🎸 | Looking for my duet partner',
    interests: ['Music', 'Coding', 'Gaming', 'Hiking'],
  },
  {
    id: 3,
    name: 'Ananya',
    age: 23,
    image: '/profiles/profile_3.png',
    job: 'Photographer',
    distance: 2,
    bio: 'Capturing moments, one frame at a time 📸 | Dog mom 🐕',
    interests: ['Photography', 'Dogs', 'Nature', 'Film'],
  },
  {
    id: 4,
    name: 'Rahul',
    age: 25,
    image: '/profiles/profile_4.png',
    job: 'Fitness Trainer',
    distance: 7,
    bio: 'Gym enthusiast & foodie 🍕 | Life is too short for bad vibes',
    interests: ['Fitness', 'Food', 'Sports', 'Cooking'],
  },
  {
    id: 5,
    name: 'Meera',
    age: 22,
    image: '/profiles/profile_5.png',
    job: 'Graphic Artist',
    distance: 4,
    bio: 'Art is my therapy 🎨 | Bookworm | Netflix addict',
    interests: ['Art', 'Books', 'Movies', 'Design'],
  },
  {
    id: 6,
    name: 'Vikram',
    age: 27,
    image: '/profiles/profile_6.png',
    job: 'Marketing Manager',
    distance: 6,
    bio: 'Wanderlust soul ✈️ | Chai > Coffee | Let\'s get lost together',
    interests: ['Travel', 'Chai', 'Photography', 'Startups'],
  },
];

const USER_IMAGE = '/profiles/user_avatar.png';

/* ========================================
   App Component
   ======================================== */
function App() {
  const [activeView, setActiveView] = useState('discover');
  const [profiles, setProfiles] = useState(INITIAL_PROFILES);
  const [matches, setMatches] = useState([]);
  const [lastSwiped, setLastSwiped] = useState(null);
  const [matchModal, setMatchModal] = useState(null);

  const handleSwipe = useCallback((direction, profile) => {
    setLastSwiped({ profile, direction });
    setProfiles((prev) => prev.filter((p) => p.id !== profile.id));

    if (direction === 'right' || direction === 'superlike') {
      // Simulate a random match (50% chance)
      const isMatch = Math.random() > 0.5;
      if (isMatch) {
        setMatches((prev) => [profile, ...prev]);
        setMatchModal(profile);
      }
    }
  }, []);

  const handleUndo = useCallback(() => {
    if (!lastSwiped) return;
    setProfiles((prev) => [lastSwiped.profile, ...prev]);
    // If the last swiped profile was a match, remove it
    setMatches((prev) => prev.filter((m) => m.id !== lastSwiped.profile.id));
    setLastSwiped(null);
  }, [lastSwiped]);

  const renderView = () => {
    switch (activeView) {
      case 'discover':
        return (
          <CardStack
            profiles={profiles}
            onSwipe={handleSwipe}
            onUndo={handleUndo}
            canUndo={!!lastSwiped}
          />
        );
      case 'matches':
        return <MatchesView matches={matches} />;
      case 'messages':
        return (
          <div className="messages-view" id="messages-view">
            <MessageCircle size={64} className="messages-icon" />
            <h3>Messages Coming Soon</h3>
            <p>Start matching to begin conversations with people you like!</p>
          </div>
        );
      case 'profile':
        return <ProfileView />;
      default:
        return null;
    }
  };

  return (
    <div className="app-shell" id="app-shell">
      <Header />
      <main className="main-content">
        {renderView()}
      </main>
      <BottomNav activeView={activeView} onViewChange={setActiveView} />
      <MatchModal
        match={matchModal}
        onClose={() => setMatchModal(null)}
        userImage={USER_IMAGE}
      />
    </div>
  );
}

export default App;
