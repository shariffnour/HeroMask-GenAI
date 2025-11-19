import React from 'react';
import { HeroMask } from './types';

// --- Custom Superhero Icons ---

const BatmanIcon = ({ size = 24, className = "" }: { size?: number | string, className?: string }) => (
  React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", className },
    React.createElement("path", { d: "M22,9.4C22,9.4 18.6,10.6 15.8,10.4C15.2,8.2 13.5,2 12,2C10.5,2 8.8,8.2 8.2,10.4C5.4,10.6 2,9.4 2,9.4C2,9.4 3.7,18.5 12,22C20.3,18.5 22,9.4 22,9.4Z" })
  )
);

const WolverineIcon = ({ size = 24, className = "" }: { size?: number | string, className?: string }) => (
  React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className },
    React.createElement("path", { d: "M19 3L15 21" }),
    React.createElement("path", { d: "M12 3L12 21" }),
    React.createElement("path", { d: "M5 3L9 21" })
  )
);

const NightwingIcon = ({ size = 24, className = "" }: { size?: number | string, className?: string }) => (
  React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", className },
    React.createElement("path", { d: "M2,7 L9,15 L12,12 L15,15 L22,7 L12,17 L2,7 Z" })
  )
);

const CaptainAmericaIcon = ({ size = 24, className = "" }: { size?: number | string, className?: string }) => (
  React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", className },
    React.createElement("circle", { cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "2", fill: "none" }),
    React.createElement("circle", { cx: "12", cy: "12", r: "6", stroke: "currentColor", strokeWidth: "2", fill: "none" }),
    React.createElement("path", { d: "M12 8 L13.2 10.5 L16 10.9 L14 12.8 L14.5 15.5 L12 14.2 L9.5 15.5 L10 12.8 L8 10.9 L10.8 10.5 Z", fill: "currentColor" })
  )
);

const CyclopsIcon = ({ size = 24, className = "" }: { size?: number | string, className?: string }) => (
  React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", className },
    React.createElement("rect", { x: "2", y: "8", width: "20", height: "8", rx: "2", stroke: "currentColor", strokeWidth: "2", fill: "none" }),
    React.createElement("line", { x1: "4", y1: "12", x2: "20", y2: "12", stroke: "currentColor", strokeWidth: "2" }),
    React.createElement("circle", { cx: "12", cy: "12", r: "2", fill: "currentColor" })
  )
);

const TheFlashIcon = ({ size = 24, className = "" }: { size?: number | string, className?: string }) => (
  React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", className },
    React.createElement("path", { d: "M13 2L3 14H12L11 22L21 10H12L13 2Z", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
  )
);

// --- Mask Data ---

export const HERO_MASKS: HeroMask[] = [
  {
    id: 'batman',
    name: 'The Dark Knight',
    tagline: 'I AM VENGEANCE!',
    description: 'Intimidating cowl protecting the identity.',
    color: 'bg-gray-900',
    textColor: 'text-gray-100',
    promptModifier: 'wearing a realistic, high-tech black Batman cowl mask covering the upper face and ears, cinematic lighting, dark moody atmosphere, form fitting black armor details',
    icon: BatmanIcon
  },
  {
    id: 'captain_america',
    name: 'The First Avenger',
    tagline: 'I CAN DO THIS ALL DAY',
    description: 'Blue helmet with wings and the letter A.',
    color: 'bg-blue-700',
    textColor: 'text-blue-100',
    promptModifier: 'wearing a realistic Captain America blue tactical helmet with "A" symbol on forehead and chin strap, leather textures, heroic lighting, patriotic',
    icon: CaptainAmericaIcon
  },
  {
    id: 'wolverine',
    name: 'The Mutant',
    tagline: 'THE BEST THERE IS',
    description: 'Classic yellow and black winged mask.',
    color: 'bg-yellow-500',
    textColor: 'text-gray-900',
    promptModifier: 'wearing the classic yellow and black Wolverine mask with large winged ear flaps, rugged look, intense expression, comic movie realism',
    icon: WolverineIcon
  },
  {
    id: 'the_flash',
    name: 'Scarlet Speedster',
    tagline: 'FASTEST MAN ALIVE',
    description: 'Red aerodynamic cowl with lightning ears.',
    color: 'bg-red-600',
    textColor: 'text-red-100',
    promptModifier: 'wearing a realistic red Flash cowl with gold lightning bolt earpieces, aerodynamic texture, speed force lightning effects, high tech fabric',
    icon: TheFlashIcon
  },
  {
    id: 'cyclops',
    name: 'X-Leader',
    tagline: 'TO ME, MY X-MEN!',
    description: 'Ruby-quartz visor controlling optic blasts.',
    color: 'bg-blue-900',
    textColor: 'text-blue-100',
    promptModifier: 'wearing a futuristic Cyclops visor with a glowing red horizontal slit, blue headgear, X-Men movie aesthetic, technological, intense red glow',
    icon: CyclopsIcon
  },
  {
    id: 'nightwing',
    name: 'The Acrobat',
    tagline: 'DEFENDER OF BLÜDHAVEN',
    description: 'Sleek black domino mask.',
    color: 'bg-blue-600',
    textColor: 'text-blue-50',
    promptModifier: 'wearing a sleek black Nightwing domino mask across the eyes, electric blue accents, modern tactical hero suit aesthetics, night city background',
    icon: NightwingIcon
  }
];