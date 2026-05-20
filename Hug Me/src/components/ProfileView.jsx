import { useState } from 'react';
import { Settings, Edit3, MapPin, Briefcase, GraduationCap, Camera, ChevronRight, Shield, HelpCircle, LogOut, Heart, Sparkles } from 'lucide-react';

export default function ProfileView() {
  const [editMode, setEditMode] = useState(false);

  const user = {
    name: 'Vishnu',
    age: 25,
    image: '/profiles/user_avatar.png',
    job: 'Software Developer',
    company: 'Tech Corp',
    school: 'IIT Delhi',
    location: 'Mumbai, India',
    bio: 'Adventure seeker | Coffee addict | Code by day, guitar by night 🎸',
    interests: ['Music', 'Travel', 'Photography', 'Coding', 'Coffee', 'Hiking'],
  };

  return (
    <div className="profile-view" id="profile-view">
      <div className="profile-header-section">
        <div className="profile-photo-container">
          <img src={user.image} alt={user.name} className="profile-photo" />
          <button className="profile-photo-edit" id="btn-edit-photo">
            <Camera size={18} />
          </button>
        </div>
        <h2 className="profile-name">{user.name}, {user.age}</h2>
        <div className="profile-location">
          <MapPin size={14} />
          <span>{user.location}</span>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-item">
          <span className="stat-number">128</span>
          <span className="stat-label">Likes</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-number">24</span>
          <span className="stat-label">Matches</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-number">5</span>
          <span className="stat-label">Super</span>
        </div>
      </div>

      <div className="profile-upgrade-card">
        <div className="upgrade-info">
          <Sparkles size={20} className="upgrade-icon" />
          <div>
            <h4>Upgrade to Hug Me Gold</h4>
            <p>See who likes you & more!</p>
          </div>
        </div>
        <ChevronRight size={20} className="upgrade-arrow" />
      </div>

      <div className="profile-section">
        <div className="section-header">
          <h3 className="section-title">About Me</h3>
          <button className="edit-btn" onClick={() => setEditMode(!editMode)}>
            <Edit3 size={16} />
          </button>
        </div>
        <p className="profile-bio">{user.bio}</p>
      </div>

      <div className="profile-section">
        <h3 className="section-title">Details</h3>
        <div className="detail-items">
          <div className="detail-item">
            <Briefcase size={16} />
            <span>{user.job} at {user.company}</span>
          </div>
          <div className="detail-item">
            <GraduationCap size={16} />
            <span>{user.school}</span>
          </div>
          <div className="detail-item">
            <MapPin size={16} />
            <span>{user.location}</span>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <h3 className="section-title">Interests</h3>
        <div className="interests-grid">
          {user.interests.map((interest) => (
            <span key={interest} className="interest-tag">{interest}</span>
          ))}
        </div>
      </div>

      <div className="profile-section">
        <h3 className="section-title">Settings</h3>
        <div className="settings-list">
          <button className="settings-item" id="btn-settings">
            <Settings size={18} />
            <span>App Settings</span>
            <ChevronRight size={16} className="settings-arrow" />
          </button>
          <button className="settings-item" id="btn-safety-center">
            <Shield size={18} />
            <span>Safety Center</span>
            <ChevronRight size={16} className="settings-arrow" />
          </button>
          <button className="settings-item" id="btn-help">
            <HelpCircle size={18} />
            <span>Help & Support</span>
            <ChevronRight size={16} className="settings-arrow" />
          </button>
          <button className="settings-item settings-logout" id="btn-logout">
            <LogOut size={18} />
            <span>Log Out</span>
            <ChevronRight size={16} className="settings-arrow" />
          </button>
        </div>
      </div>
    </div>
  );
}
