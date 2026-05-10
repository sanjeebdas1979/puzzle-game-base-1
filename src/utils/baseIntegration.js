import { encodeFunctionData } from 'viem';

// The Builder Code for attribution
export const BUILDER_CODE = "bc_sjkexp2o";

// The 16-byte marker for ERC-8021
export const MARKER_8021 = "80218021802180218021802180218021";

/**
 * Encodes the attribution suffix for a transaction.
 * Follows the pattern: [builder_code_hex][length_byte][version_byte][marker]
 */
export const getAttributionSuffix = () => {
  try {
    // Convert builder code to hex
    const builderCodeHex = Array.from(BUILDER_CODE)
      .map(c => c.charCodeAt(0).toString(16).padStart(2, '0'))
      .join('');
    
    const lengthByte = (BUILDER_CODE.length).toString(16).padStart(2, '0');
    const versionByte = "00"; // Version 0
    
    const suffix = builderCodeHex + lengthByte + versionByte + MARKER_8021;
    // Ensure suffix is valid hex
    if (!/^[0-9a-fA-F]*$/.test(suffix)) {
      throw new Error('Invalid hex generated for attribution');
    }
    return suffix;
  } catch (error) {
    console.error('Error generating attribution suffix:', error);
    return ""; // Fallback to empty if error
  }
};

/**
 * Appends the attribution suffix to transaction data.
 * @param {string} data - The original calldata (hex string)
 * @returns {string} - The calldata with attribution suffix appended
 */
export const appendAttribution = (data) => {
  if (!data || data === '0x') data = '0x';
  const suffix = getAttributionSuffix();
  return data + suffix;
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
