/**
 * Game UI Color System for React Native
 * 
 * This file contains all colors, gradients, and color utilities
 * used throughout the game UI components.
 */

// =============================================================================
// PRIMARY COLORS
// =============================================================================

export const Colors = {
  // Base Colors
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  // Slate/Gray Scale
  slate: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
    950: '#020617',
  },

  // Gray Scale
  gray: {
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
  },

  // Cyan (Primary Accent)
  cyan: {
    300: '#67E8F9',
    400: '#22D3EE',
    500: '#06B6D4',
    600: '#0891B2',
    700: '#0E7490',
    800: '#155E75',
    950: '#083344',
  },

  // Blue
  blue: {
    400: '#60A5FA',
    500: '#3B82F6',
    600: '#2563EB',
  },

  // Purple
  purple: {
    400: '#A855F7',
    500: '#8B5CF6',
  },

  // Yellow/Gold
  yellow: {
    200: '#FEF08A',
    300: '#FDE047',
    400: '#FACC15',
    500: '#EAB308',
    600: '#CA8A04',
    700: '#A16207',
    800: '#854D0E',
    900: '#713F12',
  },

  // Orange
  orange: {
    500: '#F97316',
    600: '#EA580C',
  },
} as const;

// =============================================================================
// SEMANTIC COLORS
// =============================================================================

export const SemanticColors = {
  // Background colors
  background: {
    primary: Colors.slate[950],
    secondary: Colors.slate[900],
    card: 'rgba(15, 23, 42, 0.8)', // slate-900/80
    overlay: 'rgba(0, 0, 0, 0.9)', // black/90
    blur: 'rgba(15, 23, 42, 0.5)', // slate-900/50
  },

  // Text colors
  text: {
    primary: Colors.white,
    secondary: Colors.gray[400],
    muted: Colors.gray[500],
    accent: Colors.cyan[400],
    warning: Colors.yellow[500],
    success: Colors.cyan[400],
  },

  // Border colors
  border: {
    default: Colors.slate[700],
    accent: Colors.cyan[800],
    highlight: Colors.cyan[500],
    warning: Colors.yellow[600],
  },

  // Status colors
  status: {
    frozen: Colors.cyan[400],
    active: Colors.cyan[500],
    inactive: Colors.slate[700],
    warning: Colors.yellow[500],
    success: Colors.cyan[400],
  },
} as const;

// =============================================================================
// COMPONENT-SPECIFIC COLORS
// =============================================================================

export const ComponentColors = {
  // GameHUD
  gameHUD: {
    background: 'rgba(15, 23, 42, 0.8)',
    border: Colors.slate[700],
    borderAccent: 'rgba(14, 116, 144, 0.5)', // cyan-800/50
    iconBg: Colors.slate[700],
    movesText: Colors.white,
    movesSubtext: Colors.gray[400],
    iconColor: Colors.cyan[400],
  },

  // ObjectivePanel
  objectivePanel: {
    background: 'rgba(15, 23, 42, 0.8)',
    border: Colors.slate[700],
    iconBg: 'rgba(202, 138, 4, 0.2)', // yellow-600/20
    iconBorder: Colors.yellow[600],
    iconColor: Colors.yellow[500],
    label: Colors.gray[400],
    title: Colors.white,
    tip: Colors.cyan[400],
  },

  // EnergyBar
  energyBar: {
    background: Colors.slate[800],
    label: {
      cyan: Colors.cyan[400],
      blue: Colors.blue[400],
      purple: Colors.purple[400],
    },
    fill: {
      cyan: Colors.cyan[500],
      blue: Colors.blue[500],
      purple: Colors.purple[500],
    },
    glow: {
      cyan: 'rgba(6, 182, 212, 0.5)',
      blue: 'rgba(59, 130, 246, 0.5)',
      purple: 'rgba(168, 85, 247, 0.5)',
    },
  },

  // ControlButtons
  controlButtons: {
    background: 'rgba(15, 23, 42, 0.8)',
    border: Colors.slate[700],
    hoverBg: Colors.slate[800],
    iconColor: Colors.white,
    actionBg: Colors.cyan[600],
    actionBorder: Colors.cyan[500],
    actionGlow: 'rgba(6, 182, 212, 0.3)',
  },

  // LightControls
  lightControls: {
    toggleBg: 'rgba(15, 23, 42, 0.8)',
    toggleBorder: Colors.slate[700],
    toggleInner: Colors.slate[700],
    toggleHover: Colors.slate[600],
    powerBg: 'rgba(8, 51, 68, 0.5)', // cyan-950/50
    powerBorder: Colors.cyan[800],
    powerIcon: Colors.cyan[400],
    powerHover: Colors.cyan[600],
  },

  // GameBlock
  gameBlock: {
    stone: {
      top: [Colors.slate[600], Colors.slate[700]],
      side: [Colors.slate[700], Colors.slate[800]],
      accent: Colors.slate[500],
    },
    ice: {
      top: [Colors.cyan[600], Colors.cyan[700]],
      side: [Colors.cyan[700], Colors.cyan[800]],
      accent: Colors.cyan[500],
    },
    dark: {
      top: [Colors.slate[800], Colors.slate[900]],
      side: [Colors.slate[900], Colors.black],
      accent: Colors.slate[700],
    },
    highlight: 'rgba(250, 204, 21, 0.3)', // yellow-400/30
    interactive: {
      bg: Colors.slate[800],
      border: Colors.slate[600],
      text: Colors.cyan[400],
    },
  },

  // AltarBlock
  altarBlock: {
    flame: {
      outer: [Colors.yellow[600], Colors.yellow[400], Colors.yellow[200]],
      inner: [Colors.orange[600], Colors.yellow[500], Colors.yellow[300]],
    },
  },

  // GoldenBlock
  goldenBlock: {
    gradient: [Colors.yellow[400], Colors.yellow[600]],
    border: Colors.yellow[500],
    shine: 'rgba(255, 255, 255, 0.3)',
  },

  // PlayerCharacter
  playerCharacter: {
    body: Colors.slate[900],
    glow: {
      cyan: 'rgba(34, 211, 238, 0.5)',
      blue: 'rgba(59, 130, 246, 0.5)',
      purple: 'rgba(168, 85, 247, 0.5)',
    },
    frozenGlow: 'rgba(34, 211, 238, 0.2)',
    shadow: 'rgba(0, 0, 0, 0.4)',
  },

  // VictoryScreen
  victoryScreen: {
    overlay: 'rgba(0, 0, 0, 0.9)',
    trophy: {
      gradient: [Colors.yellow[400], Colors.yellow[600]],
      icon: Colors.yellow[900],
      glow: 'rgba(234, 179, 8, 0.3)',
    },
    title: Colors.yellow[400],
    subtitle: Colors.cyan[400],
    star: {
      filled: Colors.yellow[400],
      empty: Colors.gray[700],
    },
    statCard: {
      background: 'rgba(15, 23, 42, 0.8)',
      border: Colors.slate[700],
      movesIcon: Colors.purple[400],
      lightIcon: Colors.cyan[400],
      value: Colors.white,
      valueAccent: Colors.cyan[400],
      label: Colors.gray[400],
    },
    unlock: {
      gradient: ['rgba(113, 63, 18, 0.3)', 'rgba(133, 77, 14, 0.2)'], // yellow-900/30 to yellow-800/20
      border: 'rgba(161, 98, 7, 0.5)', // yellow-700/50
      iconBg: 'rgba(202, 138, 4, 0.2)', // yellow-600/20
      iconBorder: Colors.yellow[600],
      iconColor: Colors.yellow[500],
      text: Colors.white,
      subtext: Colors.gray[400],
      arrow: Colors.gray[400],
    },
    continueButton: {
      background: Colors.cyan[500],
      hoverBg: Colors.cyan[600],
      text: Colors.black,
      glow: 'rgba(6, 182, 212, 0.3)',
    },
    replayButton: {
      background: Colors.transparent,
      border: Colors.slate[700],
      hoverBorder: Colors.slate[600],
      text: Colors.gray[300],
    },
  },

  // GameBoard
  gameBoard: {
    gradientOverlay: ['transparent', 'rgba(15, 23, 42, 0.5)', 'rgba(0, 0, 0, 0.8)'],
    statusText: Colors.cyan[400],
  },
} as const;

// =============================================================================
// GRADIENTS
// =============================================================================

export const Gradients = {
  // Background gradients
  backgroundVertical: {
    colors: [Colors.slate[900], Colors.black],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },

  backgroundDark: {
    colors: ['transparent', 'rgba(15, 23, 42, 0.5)', 'rgba(0, 0, 0, 0.8)'],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },

  // Trophy gradient
  trophy: {
    colors: [Colors.yellow[400], Colors.yellow[600]],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },

  // Block gradients (for isometric blocks)
  stoneTop: {
    colors: [Colors.slate[600], Colors.slate[700]],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },

  stoneSide: {
    colors: [Colors.slate[700], Colors.slate[800]],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },

  iceTop: {
    colors: [Colors.cyan[600], Colors.cyan[700]],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },

  iceSide: {
    colors: [Colors.cyan[700], Colors.cyan[800]],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },

  darkTop: {
    colors: [Colors.slate[800], Colors.slate[900]],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },

  darkSide: {
    colors: [Colors.slate[900], Colors.black],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },

  // Golden item gradient
  golden: {
    colors: [Colors.yellow[400], Colors.yellow[600]],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },

  // Flame gradients
  flameOuter: {
    colors: [Colors.yellow[600], Colors.yellow[400], Colors.yellow[200]],
    start: { x: 0.5, y: 1 },
    end: { x: 0.5, y: 0 },
  },

  flameInner: {
    colors: [Colors.orange[600], Colors.yellow[500], Colors.yellow[300]],
    start: { x: 0.5, y: 1 },
    end: { x: 0.5, y: 0 },
  },

  // Unlock notification gradient
  unlockNotification: {
    colors: ['rgba(113, 63, 18, 0.3)', 'rgba(133, 77, 14, 0.2)'],
    start: { x: 0, y: 0.5 },
    end: { x: 1, y: 0.5 },
  },

  // Player body gradient
  playerBody: {
    colors: [Colors.slate[700], Colors.slate[900]],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },

  // Player legs gradient
  playerLegs: {
    colors: [Colors.slate[800], Colors.slate[950]],
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },

  // Gray icon gradient
  grayIcon: {
    colors: [Colors.gray[400], Colors.gray[600]],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
} as const;

// =============================================================================
// SHADOW STYLES
// =============================================================================

export const Shadows = {
  // Card shadows
  card: {
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },

  // Glow shadows
  cyanGlow: {
    shadowColor: Colors.cyan[500],
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },

  blueGlow: {
    shadowColor: Colors.blue[500],
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },

  purpleGlow: {
    shadowColor: Colors.purple[500],
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },

  yellowGlow: {
    shadowColor: Colors.yellow[500],
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 12,
  },

  // Button shadows
  actionButton: {
    shadowColor: Colors.cyan[500],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  // Trophy shadow
  trophy: {
    shadowColor: Colors.yellow[500],
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
} as const;

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

/**
 * Get color with opacity
 */
export function withOpacity(color: string, opacity: number): string {
  // Handle hex colors
  if (color.startsWith('#')) {
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  }
  
  // Handle rgb colors
  if (color.startsWith('rgb(')) {
    return color.replace('rgb(', 'rgba(').replace(')', `, ${opacity})`);
  }
  
  // Handle rgba colors - replace existing opacity
  if (color.startsWith('rgba(')) {
    return color.replace(/,\s*[\d.]+\)$/, `, ${opacity})`);
  }
  
  return color;
}

/**
 * Get energy bar colors by theme
 */
export function getEnergyBarColors(color: 'cyan' | 'blue' | 'purple') {
  return {
    label: ComponentColors.energyBar.label[color],
    fill: ComponentColors.energyBar.fill[color],
    glow: ComponentColors.energyBar.glow[color],
  };
}

/**
 * Get block variant colors
 */
export function getBlockVariantColors(variant: 'stone' | 'ice' | 'dark') {
  return ComponentColors.gameBlock[variant];
}

/**
 * Get player glow color
 */
export function getPlayerGlowColor(glowColor: 'cyan' | 'blue' | 'purple') {
  return ComponentColors.playerCharacter.glow[glowColor];
}

/**
 * Get gradient by block variant
 */
export function getBlockGradient(variant: 'stone' | 'ice' | 'dark', face: 'top' | 'side') {
  const key = `${variant}${face.charAt(0).toUpperCase() + face.slice(1)}` as keyof typeof Gradients;
  return Gradients[key];
}

// Export everything as default for convenience
export default {
  Colors,
  SemanticColors,
  ComponentColors,
  Gradients,
  Shadows,
  withOpacity,
  getEnergyBarColors,
  getBlockVariantColors,
  getPlayerGlowColor,
  getBlockGradient,
};
