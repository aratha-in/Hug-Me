import { Search, Heart } from 'lucide-react';

const conversations = [
  { id: 1, name: 'Priya', image: '/profiles/profile_1.png', lastMsg: 'Hey! How are you? 😊', time: '2m ago', unread: 2 },
  { id: 2, name: 'Arjun', image: '/profiles/profile_2.png', lastMsg: 'Would love to grab coffee ☕', time: '1h ago', unread: 0 },
  { id: 3, name: 'Ananya', image: '/profiles/profile_3.png', lastMsg: 'That sounds amazing!', time: '3h ago', unread: 1 },
];

export default function MatchesView({ matches }) {
  return (
    <div className="matches-view" id="matches-view">
      <div className="matches-search">
        <Search size={18} className="search-icon" />
        <input type="text" placeholder="Search matches..." className="search-input" id="search-matches" />
      </div>

      {matches.length > 0 && (
        <div className="new-matches-section">
          <h3 className="section-title">New Matches</h3>
          <div className="new-matches-scroll">
            {matches.map((match) => (
              <div key={match.id} className="new-match-item">
                <div className="new-match-avatar">
                  <img src={match.image} alt={match.name} />
                  <span className="online-dot"></span>
                </div>
                <span className="new-match-name">{match.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="conversations-section">
        <h3 className="section-title">Messages</h3>
        {conversations.map((conv) => (
          <div key={conv.id} className="conversation-item" id={`conv-${conv.id}`}>
            <div className="conv-avatar">
              <img src={conv.image} alt={conv.name} />
            </div>
            <div className="conv-info">
              <div className="conv-top">
                <span className="conv-name">{conv.name}</span>
                <span className="conv-time">{conv.time}</span>
              </div>
              <div className="conv-bottom">
                <p className="conv-msg">{conv.lastMsg}</p>
                {conv.unread > 0 && <span className="conv-unread">{conv.unread}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {matches.length === 0 && conversations.length === 0 && (
        <div className="empty-matches">
          <Heart size={64} className="empty-icon" />
          <h3>Start swiping!</h3>
          <p>Your matches will appear here</p>
        </div>
      )}
    </div>
  );
}
