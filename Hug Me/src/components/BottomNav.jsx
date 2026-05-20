import { Flame, Heart, MessageCircle, User } from 'lucide-react';

export default function BottomNav({ activeView, onViewChange }) {
  const tabs = [
    { id: 'discover', icon: Flame, label: 'Discover' },
    { id: 'matches', icon: Heart, label: 'Matches' },
    { id: 'messages', icon: MessageCircle, label: 'Chat' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="bottom-nav" id="bottom-navigation">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeView === tab.id;
        return (
          <button
            key={tab.id}
            id={`nav-${tab.id}`}
            className={`nav-tab ${isActive ? 'active' : ''}`}
            onClick={() => onViewChange(tab.id)}
          >
            <Icon size={24} className="nav-icon" />
            <span className="nav-label">{tab.label}</span>
            {tab.id === 'messages' && <span className="nav-badge">3</span>}
          </button>
        );
      })}
    </nav>
  );
}
