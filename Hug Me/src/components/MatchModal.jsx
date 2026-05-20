import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

export default function MatchModal({ match, onClose, userImage }) {
  if (!match) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="match-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="match-modal"
          initial={{ scale: 0.5, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.5, opacity: 0, y: 50 }}
          transition={{ type: 'spring', damping: 15, stiffness: 200 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="match-close" onClick={onClose}><X size={24} /></button>
          <div className="match-hearts">
            <motion.span
              initial={{ scale: 0 }} animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="match-heart-emoji"
            >💖</motion.span>
          </div>
          <motion.h2
            className="match-title"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            It's a Match!
          </motion.h2>
          <motion.p
            className="match-subtitle"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            You and {match.name} liked each other
          </motion.p>
          <motion.div
            className="match-avatars"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="match-avatar-circle">
              <img src={userImage} alt="You" />
            </div>
            <div className="match-avatar-heart">❤️</div>
            <div className="match-avatar-circle">
              <img src={match.image} alt={match.name} />
            </div>
          </motion.div>
          <div className="match-actions">
            <button className="match-btn match-btn-msg" onClick={onClose}>
              <MessageCircle size={20} />
              Send a Message
            </button>
            <button className="match-btn match-btn-continue" onClick={onClose}>
              Keep Swiping
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
