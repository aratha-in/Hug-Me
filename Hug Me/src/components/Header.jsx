import { Flame, Bell, Shield } from 'lucide-react';

export default function Header() {
  return (
    <header className="header">
      <button className="header-btn" id="header-safety">
        <Shield size={22} />
      </button>
      <div className="header-logo">
        <Flame size={28} className="logo-icon" />
        <span className="logo-text">Hug Me</span>
      </div>
      <button className="header-btn" id="header-notifications">
        <Bell size={22} />
        <span className="notification-dot"></span>
      </button>
    </header>
  );
}
