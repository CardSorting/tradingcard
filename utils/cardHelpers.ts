import { Rarity, CardType } from '../types';

export const getRarityColor = (rarity: Rarity) => {
  switch (rarity) {
    case Rarity.COMMON: return 'border-gray-400 text-gray-400';
    case Rarity.RARE: return 'border-blue-400 text-blue-400';
    case Rarity.EPIC: return 'border-purple-500 text-purple-400';
    case Rarity.LEGENDARY: return 'border-amber-400 text-amber-400';
    case Rarity.SECRET: return 'border-rose-500 text-rose-500';
    default: return 'border-gray-500';
  }
};

// Returns a theme object for the given card type
export const getTypeTheme = (type: CardType) => {
  switch (type) {
    case CardType.FIRE:
      return {
        gradient: 'from-orange-900 via-red-900 to-neutral-950',
        border: 'border-red-500',
        text: 'text-red-400',
        accent: 'bg-red-500',
        subtle: 'bg-red-950/40',
        iconColor: 'text-red-500'
      };
    case CardType.WATER:
      return {
        gradient: 'from-blue-900 via-cyan-900 to-neutral-950',
        border: 'border-cyan-500',
        text: 'text-cyan-400',
        accent: 'bg-cyan-500',
        subtle: 'bg-cyan-950/40',
        iconColor: 'text-cyan-400'
      };
    case CardType.NATURE:
    case CardType.EARTH:
      return {
        gradient: 'from-emerald-900 via-green-900 to-neutral-950',
        border: 'border-emerald-500',
        text: 'text-emerald-400',
        accent: 'bg-emerald-500',
        subtle: 'bg-emerald-950/40',
        iconColor: 'text-emerald-500'
      };
    case CardType.ELECTRIC:
      return {
        gradient: 'from-yellow-900 via-amber-900 to-neutral-950',
        border: 'border-yellow-400',
        text: 'text-yellow-400',
        accent: 'bg-yellow-400',
        subtle: 'bg-yellow-950/40',
        iconColor: 'text-yellow-400'
      };
    case CardType.COSMIC:
      return {
        gradient: 'from-indigo-900 via-violet-900 to-neutral-950',
        border: 'border-indigo-400',
        text: 'text-indigo-400',
        accent: 'bg-indigo-500',
        subtle: 'bg-indigo-950/40',
        iconColor: 'text-indigo-400'
      };
    case CardType.ARCANE:
      return {
        gradient: 'from-fuchsia-900 via-purple-900 to-neutral-950',
        border: 'border-fuchsia-500',
        text: 'text-fuchsia-400',
        accent: 'bg-fuchsia-500',
        subtle: 'bg-fuchsia-950/40',
        iconColor: 'text-fuchsia-400'
      };
    case CardType.LIGHT:
      return {
        gradient: 'from-slate-700 via-gray-800 to-black',
        border: 'border-yellow-100',
        text: 'text-yellow-100',
        accent: 'bg-yellow-100',
        subtle: 'bg-gray-800/60',
        iconColor: 'text-white'
      };
    case CardType.DARK:
      return {
        gradient: 'from-gray-900 via-neutral-950 to-black',
        border: 'border-purple-900',
        text: 'text-gray-400',
        accent: 'bg-purple-900',
        subtle: 'bg-black/60',
        iconColor: 'text-purple-500'
      };
    case CardType.DRAGON:
      return {
        gradient: 'from-red-950 via-orange-950 to-stone-900',
        border: 'border-orange-600',
        text: 'text-orange-500',
        accent: 'bg-orange-600',
        subtle: 'bg-orange-950/40',
        iconColor: 'text-orange-500'
      };
    case CardType.CYBER:
    default:
      return {
        gradient: 'from-slate-900 via-zinc-900 to-neutral-950',
        border: 'border-sky-500',
        text: 'text-sky-400',
        accent: 'bg-sky-500',
        subtle: 'bg-sky-950/40',
        iconColor: 'text-sky-400'
      };
  }
};