import React, { useState } from 'react';
import { LogIn } from 'lucide-react';

const Onboarding = ({ onStart, disabled, initialName }) => {
  const [name, setName] = useState(initialName);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onStart(name.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ textAlign: 'left' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600' }}>
          Choose Username
        </label>
        <input 
          type="text" 
          placeholder="e.g. BaseBuilder" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      
      <button 
        type="submit" 
        className="btn btn-primary" 
        disabled={disabled || !name.trim()}
        style={{ width: '100%' }}
      >
        <LogIn size={18} />
        Start Playing
      </button>

      {disabled && (
        <p style={{ fontSize: '12px', color: 'var(--candy-1)', marginTop: '-8px' }}>
          Please connect your wallet and switch to Base to play.
        </p>
      )}
    </form>
  );
};

export default Onboarding;
