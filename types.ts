export interface CardData {
  name: string;
  hp: number;
  attack: number;
  defense: number;
  description: string;
  type: CardType;
  rarity: Rarity;
  imageSrc: string | null;
  backImageSrc?: string | null;
}

export enum CardType {
  CYBER = 'Cyber',
  NATURE = 'Nature',
  COSMIC = 'Cosmic',
  ARCANE = 'Arcane',
  FIRE = 'Fire',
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