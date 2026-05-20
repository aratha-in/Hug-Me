import { useState, useMemo } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { X, Heart, Star, RotateCcw, Zap, MapPin, Briefcase } from 'lucide-react';

const SWIPE_THRESHOLD = 120;

function Card({ profile, onSwipe, isTop }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-25, 0, 25]);
  const likeOpacity = useTransform(x, [0, 80, 150], [0, 0.5, 1]);
  const nopeOpacity = useTransform(x, [-150, -80, 0], [1, 0.5, 0]);
  const scale = useTransform(x, [-300, 0, 300], [0.95, 1, 0.95]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x > SWIPE_THRESHOLD) {
      onSwipe('right', profile);
    } else if (info.offset.x < -SWIPE_THRESHOLD) {
      onSwipe('left', profile);
    }
  };

  return (
    <motion.div
      className="swipe-card"
      style={{ x, rotate, scale, zIndex: isTop ? 10 : 1 }}
      drag={isTop ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      initial={{ scale: isTop ? 1 : 0.95, y: isTop ? 0 : 10, opacity: isTop ? 1 : 0.7 }}
      animate={{ scale: isTop ? 1 : 0.95, y: isTop ? 0 : 10, opacity: isTop ? 1 : 0.7 }}
      exit={{ x: 500, opacity: 0, rotate: 30, transition: { duration: 0.4 } }}
      whileDrag={{ cursor: 'grabbing' }}
    >
      <div className="card-image-container">
        <img src={profile.image} alt={profile.name} className="card-image" draggable="false" />
        <div className="card-gradient-overlay" />
        
        <motion.div className="card-stamp card-stamp-like" style={{ opacity: likeOpacity }}>
          LIKE
        </motion.div>
        <motion.div className="card-stamp card-stamp-nope" style={{ opacity: nopeOpacity }}>
          NOPE
        </motion.div>

        <div className="card-info">
          <div className="card-name-row">
            <h2 className="card-name">{profile.name}, <span className="card-age">{profile.age}</span></h2>
            <span className="card-verified">✓</span>
          </div>
          <div className="card-detail">
            <Briefcase size={14} />
            <span>{profile.job}</span>
          </div>
          <div className="card-detail">
            <MapPin size={14} />
            <span>{profile.distance} km away</span>
          </div>
          <p className="card-bio">{profile.bio}</p>
          <div className="card-tags">
            {profile.interests.map((tag) => (
              <span key={tag} className="card-tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function CardStack({ profiles, onSwipe, onUndo, canUndo }) {
  const visibleProfiles = useMemo(() => profiles.slice(0, 2), [profiles]);

  return (
    <div className="card-stack-container">
      <div className="card-stack">
        <AnimatePresence mode="popLayout">
          {visibleProfiles.map((profile, i) => (
            <Card
              key={profile.id}
              profile={profile}
              onSwipe={onSwipe}
              isTop={i === 0}
            />
          ))}
        </AnimatePresence>
        {profiles.length === 0 && (
          <div className="no-more-cards">
            <Heart size={64} className="no-more-icon" />
            <h3>No more profiles</h3>
            <p>Check back later for new people!</p>
          </div>
        )}
      </div>
      <div className="action-buttons">
        <button className="action-btn action-undo" id="btn-undo" onClick={onUndo} disabled={!canUndo}>
          <RotateCcw size={22} />
        </button>
        <button className="action-btn action-nope" id="btn-nope" onClick={() => profiles.length > 0 && onSwipe('left', profiles[0])}>
          <X size={30} />
        </button>
        <button className="action-btn action-superlike" id="btn-superlike" onClick={() => profiles.length > 0 && onSwipe('superlike', profiles[0])}>
          <Star size={26} />
        </button>
        <button className="action-btn action-like" id="btn-like" onClick={() => profiles.length > 0 && onSwipe('right', profiles[0])}>
          <Heart size={30} />
        </button>
        <button className="action-btn action-boost" id="btn-boost">
          <Zap size={22} />
        </button>
      </div>
    </div>
  );
}
