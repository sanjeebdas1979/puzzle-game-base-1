import React, { useState } from 'react';
import { useMatch3 } from '../hooks/useMatch3';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Trophy, Calendar, Send, LogOut } from 'lucide-react';
import { useAccount } from 'wagmi';
import { useBaseTransaction } from '../hooks/useBaseTransaction';
import { CONTRACT_ADDRESS, GAME_ABI } from '../utils/baseIntegration';

const Game = ({ username, onExit }) => {
  const { grid, score, moves, isProcessing, swap, reset } = useMatch3();
  const { address } = useAccount();
  const [dragStart, setDragStart] = useState(null);
  const [txLoading, setTxLoading] = useState(false);
  const [level, setLevel] = useState(1);
  const [txCount, setTxCount] = useState(0);
  const [uniqueAddresses, setUniqueAddresses] = useState([]);

  // Custom hook for attributed transactions
  const { writeWithAttribution } = useBaseTransaction();

  const handleDragStart = (idx) => {
    if (isProcessing) return;
    setDragStart(idx);
  };

  const handleDragOver = (e) => e.preventDefault();

  const handleDrop = (idx) => {
    if (dragStart === null || isProcessing) return;
    
    // Check if adjacent
    const diff = Math.abs(dragStart - idx);
    const isAdjacent = diff === 1 || diff === 8;
    
    if (isAdjacent) {
      swap(dragStart, idx);
    }
    setDragStart(null);
  };

  const handleTransactionSuccess = () => {
    setTxCount((prev) => prev + 1);
    if (address && !uniqueAddresses.includes(address)) {
      setUniqueAddresses((prev) => [...prev, address]);
    }
  };

  const handleCheckIn = async () => {
    setTxLoading(true);
    try {
      await writeWithAttribution({
        address: CONTRACT_ADDRESS,
        abi: GAME_ABI,
        functionName: 'checkIn',
        args: [],
      });
      handleTransactionSuccess();
      alert('Daily Check-in Successful on Base!');
    } catch (e) {
      console.error(e);
      alert('Check-in failed. See console for details.');
    }
    setTxLoading(false);
  };

  const handleSubmitScore = async () => {
    setTxLoading(true);
    try {
      await writeWithAttribution({
        address: CONTRACT_ADDRESS,
        abi: GAME_ABI,
        functionName: 'submitScore',
        args: [BigInt(level), BigInt(score)],
      });
      handleTransactionSuccess();
      alert('Score Submitted to Base!');
    } catch (e) {
      console.error(e);
      alert('Submission failed.');
    }
    setTxLoading(false);
  };

  const progress = Math.min(100, (score % 1000) / 10);

  return (
    <div className="game-container animate-fade-in" role="application" aria-label="Match-3 Game">
      <header className="game-header glass-panel">
        <div className="profile-chip">
          <div className="avatar">{username?.charAt(0)?.toUpperCase() || 'P'}</div>
          <div className="meta">
            <div className="name">{username || 'Player'}</div>
            <div className="sub">Level {level} • {moves} moves</div>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={reset} aria-label="Reset game">
            <RefreshCw size={18} />
          </button>
          <button className="btn btn-secondary" onClick={onExit} aria-label="Exit game">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <div className="glass-panel score-board">
        <div className="stat-item">
          <div className="stat-label">Level</div>
          <div className="stat-value">{level}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Score</div>
          <div className="stat-value">{score}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Moves</div>
          <div className="stat-value" style={{ color: moves < 5 ? 'var(--candy-1)' : 'var(--primary)' }}>
            {moves}
          </div>
        </div>
      </div>

      <div className="game-grid glass-panel" role="grid" aria-label="Game board">
        <AnimatePresence>
          {grid.map((type, idx) => (
            <motion.div
              key={`${idx}-${type}`}
              className={`tile tile-${type}`}
              layout
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              draggable
              onDragStart={() => handleDragStart(idx)}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(idx)}
              onTouchStart={() => setDragStart(idx)}
              onTouchEnd={(e) => {
                const touch = e.changedTouches[0];
                const el = document.elementFromPoint(touch.clientX, touch.clientY);
                const dropIdx = el?.getAttribute('data-idx');
                if (dropIdx !== null) handleDrop(parseInt(dropIdx));
              }}
              data-idx={idx}
              tabIndex={0}
              role="button"
              aria-label={`Tile ${idx + 1}, type ${type}`}
            >
              <svg className="tile-art" viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <radialGradient id={`g-${type}`} cx="30%" cy="30%" r="80%">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                    <stop offset="40%" stopColor="rgba(255,255,255,0.25)" />
                    <stop offset="100%" stopColor="rgba(0,0,0,0.08)" />
                  </radialGradient>
                </defs>
                <circle cx="50" cy="50" r="40" fill={`url(#g-${type})`} />
                <circle cx="40" cy="38" r="18" fill="rgba(255,255,255,0.35)" />
              </svg>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="glass-panel stats-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', marginBottom: '20px' }}>
        <div className="stat-item">
          <div className="stat-label">Total Transacting Users</div>
          <div className="stat-value">{uniqueAddresses.length}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Transactions Sent</div>
          <div className="stat-value">{txCount}</div>
        </div>
      </div>

      <div className="progress-bar-outer glass-panel" aria-hidden="true">
        <div className="progress-bar-inner" style={{ width: `${progress}%` }} />
      </div>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button className="btn btn-secondary" onClick={handleCheckIn} disabled={txLoading}>
          <Calendar size={18} />
          {txLoading ? '...' : 'Check-in'}
        </button>
        <button className="btn btn-secondary" onClick={handleSubmitScore} disabled={txLoading || moves > 0}>
          <Send size={18} />
          Submit Score
        </button>
        <button className="btn btn-secondary" onClick={reset}>
          <RefreshCw size={18} />
        </button>
        <button className="btn btn-secondary" onClick={onExit} style={{ marginLeft: 'auto' }}>
          <LogOut size={18} />
        </button>
      </div>

      {moves === 0 && (
        <div className="glass-panel animate-fade-in" style={{ textAlign: 'center', marginTop: '20px' }}>
          <Trophy size={48} color="gold" />
          <h2>Game Over!</h2>
          <p>You scored {score} points on Level {level}</p>
          <button className="btn btn-primary" style={{ marginTop: '16px', width: '100%' }} onClick={reset}>
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default Game;
