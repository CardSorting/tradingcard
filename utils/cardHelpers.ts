import { Rarity } from '../types';

export const getRarityColor = (rarity: Rarity) => {
  switch (rarity) {
    case Rarity.COMMON: return 'border-gray-400 text-gray-400';
    case Rarity.RARE: return 'border-blue-400 text-blue-400';
    case Rarity.EPIC: return 'border-purple-500 text-purple-400';
    case Rarity.LEGENDARY: return 'border-amber-400 text-amber-400';
    case Rarity.SECRET: return 'border-red-500 text-rose-500';
    default: return 'border-gray-500';
  }
};

export const getRarityGradient = (rarity: Rarity) => {
  switch (rarity) {
    case Rarity.COMMON: return 'from-gray-700 to-gray-900';
    case Rarity.RARE: return 'from-blue-900 to-slate-900';
    case Rarity.EPIC: return 'from-purple-900 to-indigo-950';
    case Rarity.LEGENDARY: return 'from-amber-700 to-yellow-950';
    case Rarity.SECRET: return 'from-rose-900 to-black';
    default: return 'from-gray-800 to-black';
  }
};