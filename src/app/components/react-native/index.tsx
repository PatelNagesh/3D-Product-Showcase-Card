/**
 * React Native Game UI Components
 * 
 * A complete UI component library for React Native game development.
 * All colors are centralized in the colors.ts file for easy theming.
 * 
 * Usage:
 * import { GameHUD, ObjectivePanel, EnergyBar } from './game-native';
 * import { Colors, Gradients } from './game-native/colors';
 */

// Main Components
export { GameHUD } from './GameHUD';
export { ObjectivePanel } from './ObjectivePanel';
export { EnergyBar } from './EnergyBar';
export { ControlButtons, LightControls } from './ControlButtons';
export { VictoryScreen } from './VictoryScreen';
export { PlayerCharacter, PlayerCharacter3D } from './PlayerCharacter';
export { GameBlock, AltarBlock, GoldenBlock } from './GameBlock';
export { GameBoard, IsometricScene } from './GameBoard';
export { GameContainer } from './GameContainer';

// Colors and Theme
export {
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
} from './colors';

// Type exports for TypeScript users
export type { default as ColorSystem } from './colors';
