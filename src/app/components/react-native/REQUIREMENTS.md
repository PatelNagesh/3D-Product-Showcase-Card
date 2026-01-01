# React Native CLI - Game UI Components Requirements

This document lists all the required packages and installation instructions for the Game UI Components library using **React Native CLI** (no Expo).

---

## Required Packages

| Package | Version | Purpose |
|---------|---------|---------|
| `react-native` | >= 0.70.0 | Core React Native framework |
| `react` | >= 18.0.0 | React library |
| `react-native-linear-gradient` | >= 2.8.0 | Linear gradient backgrounds |
| `react-native-vector-icons` | >= 10.0.0 | Icon library (Feather icons) |
| `react-native-svg` | >= 13.0.0 | SVG support for player characters |

---

## Installation

### Step 1: Install Packages

```bash
# Using npm
npm install react-native-linear-gradient react-native-vector-icons react-native-svg

# Using yarn
yarn add react-native-linear-gradient react-native-vector-icons react-native-svg
```

### Step 2: iOS Setup (CocoaPods)

```bash
cd ios && pod install && cd ..
```

### Step 3: Android Setup

#### For react-native-vector-icons

Add the following line to `android/app/build.gradle`:

```gradle
apply from: file("../../node_modules/react-native-vector-icons/fonts.gradle")
```

Or manually copy fonts to `android/app/src/main/assets/fonts/`:

```bash
# Create fonts directory if it doesn't exist
mkdir -p android/app/src/main/assets/fonts

# Copy Feather icons font
cp node_modules/react-native-vector-icons/Fonts/Feather.ttf android/app/src/main/assets/fonts/
```

#### For react-native-svg

No additional Android setup required for RN 0.60+.

#### For react-native-linear-gradient

No additional Android setup required for RN 0.60+.

### Step 4: Rebuild the App

```bash
# iOS
npx react-native run-ios

# Android
npx react-native run-android
```

---

## Complete Installation Script

Run this script to install all dependencies at once:

```bash
#!/bin/bash

# Install packages
npm install react-native-linear-gradient react-native-vector-icons react-native-svg

# iOS pod install
cd ios && pod install && cd ..

# Android fonts setup
mkdir -p android/app/src/main/assets/fonts
cp node_modules/react-native-vector-icons/Fonts/Feather.ttf android/app/src/main/assets/fonts/

echo "Installation complete! Run 'npx react-native run-ios' or 'npx react-native run-android' to test."
```

---

## Package Details

### 1. react-native-linear-gradient

**GitHub:** https://github.com/react-native-linear-gradient/react-native-linear-gradient

Used for gradient backgrounds in components:
- `VictoryScreen` - Trophy gradient, unlock notification
- `GameContainer` - Background gradient
- `GameBlock` - Isometric block faces
- `PlayerCharacter` - 3D player body gradients
- `GameBoard` - Overlay gradients

**Usage Example:**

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

### 2. react-native-vector-icons

**GitHub:** https://github.com/oblador/react-native-vector-icons

Used for icons throughout all components. We use the **Feather** icon set.

**Usage Example:**

```tsx
import Icon from 'react-native-vector-icons/Feather';

<Icon name="pause" size={24} color="#FFFFFF" />
```

#### Icon Names Used in Components:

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

**GitHub:** https://github.com/software-mansion/react-native-svg

Used for SVG-based player character rendering.

**Usage Example:**

```tsx
import Svg, { Ellipse, Path } from 'react-native-svg';

<Svg width={64} height={112} viewBox="0 0 100 200">
  <Ellipse cx="50" cy="30" rx="18" ry="20" fill="#0F172A" />
  <Path d="M 50 50 L 40 90 ..." fill="#0F172A" />
</Svg>
```

---

## TypeScript Configuration

If using TypeScript, install type definitions:

```bash
npm install --save-dev @types/react-native-vector-icons
```

The other packages include their own TypeScript definitions.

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

## Quick Start Usage

### 1. Copy the Components

Copy the entire `game-native` folder to your React Native project's components directory.

### 2. Import and Use

```tsx
import React from 'react';
import { GameContainer } from './components/game-native';

// Or import individual components
import {
  GameHUD,
  ObjectivePanel,
  EnergyBar,
  ControlButtons,
  VictoryScreen,
  Colors,
  Gradients,
} from './components/game-native';

export default function App() {
  return <GameContainer />;
}
```

### 3. Using Colors

All colors are centralized in `colors.ts`:

```tsx
import { Colors, Gradients, Shadows } from './components/game-native';

// Use colors directly
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.slate[900],
  },
  text: {
    color: Colors.cyan[400],
  },
});

// Use gradients
<LinearGradient
  colors={Gradients.backgroundVertical.colors}
  start={Gradients.backgroundVertical.start}
  end={Gradients.backgroundVertical.end}
/>
```

---

## Troubleshooting

### Icons not showing

1. Make sure fonts are properly linked:

```bash
# Check if Feather.ttf exists
ls android/app/src/main/assets/fonts/
```

2. For iOS, ensure pods are installed:

```bash
cd ios && pod install && cd ..
```

3. Rebuild the app completely:

```bash
# Clean build
cd android && ./gradlew clean && cd ..
npx react-native run-android

# iOS
cd ios && xcodebuild clean && cd ..
npx react-native run-ios
```

### Gradients not rendering

1. Ensure the package is properly linked (auto-linked in RN 0.60+)
2. Rebuild native code after installing

### SVG not rendering

1. Verify react-native-svg is installed:

```bash
npm list react-native-svg
```

2. For iOS, check pods:

```bash
cd ios && pod install && cd ..
```

### Metro bundler cache issues

```bash
# Clear metro cache
npx react-native start --reset-cache

# Clean and rebuild
rm -rf node_modules
npm install
cd ios && pod install && cd ..
```

---

## Version Compatibility

| React Native | Supported |
|--------------|-----------|
| 0.70.x | ✅ |
| 0.71.x | ✅ |
| 0.72.x | ✅ |
| 0.73.x | ✅ |
| 0.74.x | ✅ |
| 0.75.x | ✅ |

---

## Optional: Advanced Animations with Reanimated

For better animation performance, you can optionally add `react-native-reanimated`:

```bash
npm install react-native-reanimated
```

Add to `babel.config.js`:

```js
module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: ['react-native-reanimated/plugin'],
};
```

---

## Support & Resources

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [react-native-linear-gradient](https://github.com/react-native-linear-gradient/react-native-linear-gradient)
- [react-native-vector-icons](https://github.com/oblador/react-native-vector-icons)
- [react-native-svg](https://github.com/software-mansion/react-native-svg)
- [Feather Icons](https://feathericons.com/) - Icon reference
