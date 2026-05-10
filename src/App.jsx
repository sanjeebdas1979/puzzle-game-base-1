import React, { useState, useEffect } from 'react';
import { useAccount, useSwitchChain, useChainId } from 'wagmi';
import { base, baseSepolia } from 'wagmi/chains';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Onboarding from './components/Onboarding';
import Game from './components/Game';
import NetworkGuard from './components/NetworkGuard';

function App() {
  const { isConnected, address } = useAccount();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  const [username, setUsername] = useState(localStorage.getItem('base_match3_user') || '');
  const [gameStarted, setGameStarted] = useState(false);

  const isBase = chainId === base.id || chainId === baseSepolia.id;

  const handleStartGame = (name) => {
    setUsername(name);
    localStorage.setItem('base_match3_user', name);
    setGameStarted(true);
  };

  if (!isConnected || !isBase || !gameStarted) {
    return (
      <main className="animate-fade-in">
        {!isBase && isConnected && (
          <NetworkGuard onSwitch={() => switchChain({ chainId: base.id })} />
        )}
        
        {!gameStarted ? (
          <div className="glass-panel onboarding-container">
            <div className="logo-container">
              <div className="logo">🍬</div>
              <h1 style={{ marginTop: '10px' }}>Base Match-3</h1>
              <p style={{ color: 'var(--text-secondary)' }}>A puzzle adventure on Base L2</p>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <ConnectButton label="Connect Wallet" />
            </div>

            <Onboarding 
              onStart={handleStartGame} 
              disabled={!isConnected || !isBase} 
              initialName={username}
            />
          </div>
        ) : (
          <Game username={username} onExit={() => setGameStarted(false)} />
        )}
      </main>
    );
  }

  return (
    <main className="animate-fade-in">
      <Game username={username} onExit={() => setGameStarted(false)} />
    </main>
  );
}

export default App;
