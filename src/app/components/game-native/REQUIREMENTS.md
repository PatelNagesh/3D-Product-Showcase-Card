# React Native Game UI Components - Requirements

This document lists all the required packages and installation instructions for the Game UI Components library.

---

## Required Packages

| Package | Version | Purpose |
|---------|---------|---------|
| `react-native` | >= 0.70.0 | Core React Native framework |
| `react` | >= 18.0.0 | React library |
| `expo-linear-gradient` | >= 12.0.0 | Linear gradient backgrounds (Expo) |
| `@expo/vector-icons` | >= 14.0.0 | Icon library (Feather icons) |
| `react-native-svg` | >= 13.0.0 | SVG support for player characters |
| `react-native-reanimated` | >= 3.0.0 | Advanced animations (optional) |

---

## Installation

### For Expo Projects (Recommended)

```bash
# Install all required packages
npx expo install expo-linear-gradient @expo/vector-icons react-native-svg

# Optional: For advanced animations
npx expo install react-native-reanimated
```

### For Bare React Native Projects

```bash
# Install gradient package
npm install react-native-linear-gradient
# or
yarn add react-native-linear-gradient

# Install vector icons
npm install react-native-vector-icons
# or
yarn add react-native-vector-icons

# Install SVG support
npm install react-native-svg
# or
yarn add react-native-svg

# Optional: For advanced animations
npm install react-native-reanimated
# or
yarn add react-native-reanimated
```

#### iOS Additional Setup (Bare React Native)

```bash
cd ios && pod install && cd ..
```

#### Android Additional Setup (Bare React Native)

For `react-native-vector-icons`, add to `android/app/build.gradle`:

```gradle
apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")
```

---

## Package Details

### 1. expo-linear-gradient / react-native-linear-gradient

Used for gradient backgrounds in components like:
- `VictoryScreen` - Trophy gradient, unlock notification
- `GameContainer` - Background gradient
- `GameBlock` - Isometric block faces
- `PlayerCharacter` - 3D player body gradients

**Expo Usage:**
```tsx
import { LinearGradient } from 'expo-linear-gradient';

<LinearGradient
  colors={['#0F172A', '#000000']}
  start={{ x: 0, y: 0 }}
  end={{ x: 0, y: 1 }}
  style={styles.container}
>
  {/* content */}
</LinearGradient>
```

**Bare React Native Usage:**
```tsx
import LinearGradient from 'react-native-linear-gradient';

<LinearGradient
  colors={['#0F172A', '#000000']}
  start={{ x: 0, y: 0 }}
  end={{ x: 0, y: 1 }}
  style={styles.container}
>
  {/* content */}
</LinearGradient>
```

---

### 2. @expo/vector-icons / react-native-vector-icons

Used for icons throughout all components:
- `GameHUD` - Pause icon, navigation icon
- `ObjectivePanel` - Target icon
- `EnergyBar` - Zap/Sun icons
- `ControlButtons` - Plus, Minus, Target, Hand, Star icons
- `VictoryScreen` - Award, Star, Lock, ChevronRight, RotateCcw icons
- `GameBlock` - Eye icon for interactive blocks

**Expo Usage:**
```tsx
import { Feather } from '@expo/vector-icons';

<Feather name="pause" size={24} color="#FFFFFF" />
```

**Bare React Native Usage:**
```tsx
import Feather from 'react-native-vector-icons/Feather';

<Feather name="pause" size={24} color="#FFFFFF" />
```

#### Available Icon Names Used:

| Icon Name | Component | Purpose |
|-----------|-----------|---------|
| `pause` | GameHUD | Pause button |
| `navigation` | GameHUD, VictoryScreen | Moves counter |
| `target` | ObjectivePanel, ControlButtons | Objective icon, center button |
| `zap` | EnergyBar | Energy icon |
| `sun` | EnergyBar, VictoryScreen | Light/lightbulb icon |
| `plus` | ControlButtons | Zoom in |
| `minus` | ControlButtons | Zoom out |
| `hand` | ControlButtons | Action button |
| `star` | LightControls, VictoryScreen | Power button, rating stars |
| `award` | VictoryScreen | Trophy icon |
| `lock` | VictoryScreen | Unlock notification |
| `chevron-right` | VictoryScreen | Continue button arrow |
| `rotate-ccw` | VictoryScreen | Replay button |
| `eye` | GameBlock | Interactive indicator |

---

### 3. react-native-svg

Used for SVG-based player character rendering:
- `PlayerCharacter` - SVG silhouette with head, body, arms

**Usage:**
```tsx
import Svg, { Ellipse, Path } from 'react-native-svg';

<Svg width={64} height={112} viewBox="0 0 100 200">
  <Ellipse cx="50" cy="30" rx="18" ry="20" fill="#0F172A" />
  <Path d="M 50 50 L 40 90 ..." fill="#0F172A" />
</Svg>
```

---

### 4. react-native-reanimated (Optional)

For more advanced/performant animations. The current implementation uses React Native's built-in `Animated` API, but you can upgrade to Reanimated for better performance.

**Usage:**
```tsx
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

const scale = useSharedValue(1);

const animatedStyle = useAnimatedStyle(() => ({
  transform: [{ scale: scale.value }],
}));

useEffect(() => {
  scale.value = withRepeat(
    withTiming(1.1, { duration: 1000 }),
    -1,
    true
  );
}, []);
```

---

## Modifying for Bare React Native

If you're using bare React Native instead of Expo, you'll need to update the imports in the component files:

### LinearGradient Import Change

**From (Expo):**
```tsx
import { LinearGradient } from 'expo-linear-gradient';
```

**To (Bare RN):**
```tsx
import LinearGradient from 'react-native-linear-gradient';
```

### Vector Icons Import Change

**From (Expo):**
```tsx
import { Feather } from '@expo/vector-icons';
```

**To (Bare RN):**
```tsx
import Feather from 'react-native-vector-icons/Feather';
```

---

## Quick Start

### 1. Install Dependencies

```bash
# Expo
npx expo install expo-linear-gradient @expo/vector-icons react-native-svg

# Bare React Native
npm install react-native-linear-gradient react-native-vector-icons react-native-svg
cd ios && pod install && cd ..
```

### 2. Copy Components

Copy the entire `game-native` folder to your project's components directory.

### 3. Import and Use

```tsx
import React from 'react';
import { View } from 'react-native';
import {
  GameContainer,
  GameHUD,
  EnergyBar,
  VictoryScreen,
  Colors,
} from './components/game-native';

export default function App() {
  return <GameContainer />;
}
```

---

## Troubleshooting

### Issue: Icons not showing

**Solution:** Make sure you've linked the vector icons properly:

```bash
# Expo - should work automatically
npx expo install @expo/vector-icons

# Bare RN - may need manual linking
npx react-native link react-native-vector-icons
```

### Issue: Gradients not rendering

**Solution:** Ensure native modules are properly installed:

```bash
# iOS
cd ios && pod install && cd ..

# Android - rebuild the app
npx react-native run-android
```

### Issue: SVG not rendering

**Solution:** Rebuild native dependencies:

```bash
# Clear cache and rebuild
npx react-native start --reset-cache
```

---

## File Structure

```
game-native/
├── colors.ts              # Centralized color system
├── index.tsx              # Main exports
├── REQUIREMENTS.md        # This file
├── ComponentShowcase.tsx  # Demo/showcase component
├── ControlButtons.tsx     # Control button components
├── EnergyBar.tsx          # Energy/progress bar
├── GameBlock.tsx          # Isometric game blocks
├── GameBoard.tsx          # Game board container
├── GameContainer.tsx      # Main game container
├── GameHUD.tsx            # Top HUD component
├── ObjectivePanel.tsx     # Objective display panel
├── PlayerCharacter.tsx    # Player character components
└── VictoryScreen.tsx      # Victory modal screen
```

---

## Version Compatibility

| React Native | Expo SDK | Supported |
|--------------|----------|-----------|
| 0.70+ | 47+ | ✅ |
| 0.71+ | 48+ | ✅ |
| 0.72+ | 49+ | ✅ |
| 0.73+ | 50+ | ✅ |
| 0.74+ | 51+ | ✅ |

---

## Support

For issues or questions about these components, refer to:

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [React Native SVG](https://github.com/software-mansion/react-native-svg)
- [React Native Linear Gradient](https://github.com/react-native-linear-gradient/react-native-linear-gradient)
