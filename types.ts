export interface CardData {
  name: string;
  attack: number;
  defense: number;
  description: string;
  type: CardType;
  rarity: Rarity;
  imageSrc: string | null;
  videoSrc?: string | null;
  backImageSrc?: string | null;
}

export enum CardType {
  CYBER = 'Cyber',
  NATURE = 'Nature',
  COSMIC = 'Cosmic',
  ARCANE = 'Arcane',
  FIRE = 'Fire',
  WATER = 'Water',
  EARTH = 'Earth',
  ELECTRIC = 'Electric',
  LIGHT = 'Light',
  DARK = 'Dark',
  DRAGON = 'Dragon',
}

export enum Rarity {
  COMMON = 'Common',
  RARE = 'Rare',
  EPIC = 'Epic',
  LEGENDARY = 'Legendary',
  SECRET = 'Secret',
}

export interface HoloSettings {
  tiltIntensity: number;
  glareOpacity: number;
  holoOpacity: number;
  maskOpacity: number;
  pattern: 'diagonal' | 'radial' | 'sparkles';
}