import React, { useState } from 'react';
import { useMatch3 } from '../hooks/useMatch3';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Trophy, Calendar, Send, LogOut } from 'lucide-react';
import { useAccount, useSendTransaction } from 'wagmi';
import { useBaseTransaction } from '../hooks/useBaseTransaction';
import { appendAttribution, CONTRACT_ADDRESS, GAME_ABI } from '../utils/baseIntegration';

const Game = ({ username, onExit }) => {
  const { grid, score, moves, isProcessing, swap, reset } = useMatch3();
  const [dragStart, setDragStart] = useState(null);
  const [txLoading, setTxLoading] = useState(false);
  const [level, setLevel] = useState(1);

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

  const handleCheckIn = async () => {
    setTxLoading(true);
    try {
      // Create attribution suffix
      const data = appendAttribution('0x'); // Minimal data for check-in if using raw tx
      // For contract call, we'd normally use writeContract, but let's simulate with sendTransaction 
      // or custom data to show the attribution suffix clearly.
      
      await writeWithAttribution({
        address: CONTRACT_ADDRESS,
        abi: GAME_ABI,
        functionName: 'checkIn',
        args: [],
      });
      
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
      alert('Score Submitted to Base!');
    } catch (e) {
      console.error(e);
      alert('Submission failed.');
    }
    setTxLoading(false);
  };

  return (
    <div className="game-container animate-fade-in">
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

      <div className="game-grid glass-panel">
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
            >
              <div className="tile-inner" />
            </motion.div>
          ))}
        </AnimatePresence>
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
