import React from 'react';
import { ShieldAlert, RefreshCw } from 'lucide-react';

const NetworkGuard = ({ onSwitch }) => {
  return (
    <div className="network-warning">
      <div className="glass-panel" style={{ maxWidth: '340px', background: 'rgba(255, 255, 255, 0.1)', color: 'white' }}>
        <ShieldAlert size={48} color="#ff5f6d" style={{ marginBottom: '16px' }} />
        <h2>Base Required</h2>
        <p style={{ margin: '16px 0', opacity: 0.9 }}>
          You are currently on the wrong network. Please switch to Base network to continue.
        </p>
        <button className="btn btn-primary" onClick={onSwitch} style={{ width: '100%' }}>
          <RefreshCw size={18} />
          Switch to Base
        </button>
      </div>
    </div>
  );
};

export default NetworkGuard;
