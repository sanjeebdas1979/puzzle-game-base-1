import { encodeFunctionData } from 'viem';

// The Builder Code for attribution
export const BUILDER_CODE = "bc_vd6j0t2h";
// Encoded Suffix (ERC-8021): [builder_code][length][version][marker]
export const ATTRIBUTION_SUFFIX = "62635f7664366a307432680b0080218021802180218021802180218021";

/**
 * Appends the attribution suffix to transaction data.
 * @param {string} data - The original calldata (hex string)
 * @returns {string} - The calldata with attribution suffix appended
 */
export const appendAttribution = (data) => {
  if (!data || data === '0x') return "0x" + ATTRIBUTION_SUFFIX;
  
  // Ensure data is hex and doesn't have trailing zeros that might interfere
  const cleanData = data.startsWith('0x') ? data : '0x' + data;
  return cleanData + ATTRIBUTION_SUFFIX;
};


// Mock Contract ABI for Check-in and Score
export const GAME_ABI = [
  {
    "inputs": [],
    "name": "checkIn",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      { "internalType": "uint256", "name": "level", "type": "uint256" },
      { "internalType": "uint256", "name": "score", "type": "uint256" }
    ],
    "name": "submitScore",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

// Placeholder address - in a real app, this would be a deployed contract on Base
export const CONTRACT_ADDRESS = "0x000000000000000000000000000000000000dEaD"; 
