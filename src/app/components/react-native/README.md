# React Native Components

This folder contains the **React Native CLI** version of the game UI components. These components are designed to run in React Native apps (iOS/Android) using React Native CLI (no Expo).

## Purpose

Use these components in your React Native CLI game project. Each file corresponds to a component you can preview in the web version.

## Quick Start

### 1. Install Dependencies

```bash
npm install react-native-linear-gradient react-native-vector-icons react-native-svg
cd ios && pod install && cd ..
```

### 2. Copy Components

Copy this entire folder to your React Native project:

```bash
cp -r react-native/ /path/to/your/rn-project/src/components/game/
```

### 3. Import and Use

```tsx
import {
  GameHUD,
  ObjectivePanel,
  EnergyBar,
  VictoryScreen,
  Colors,
} from './components/game';

function MyGameScreen() {
  return (
    <View>
      <GameHUD moves={12} onPause={() => {}} />
      <EnergyBar label="Energy" percentage={75} color="cyan" />
    </View>
  );
}
```

## Component Files

| File | Component | Description |
|------|-----------|-------------|
| `colors.ts` | Colors, Gradients, Shadows | Centralized color system |
| `GameHUD.tsx` | GameHUD | Top bar with level info, moves counter |
| `ObjectivePanel.tsx` | ObjectivePanel | Mission objectives display |
| `EnergyBar.tsx` | EnergyBar | Progress/energy bars |
| `ControlButtons.tsx` | ControlButtons, LightControls | Game control buttons |
| `VictoryScreen.tsx` | VictoryScreen | Victory modal screen |
| `PlayerCharacter.tsx` | PlayerCharacter, PlayerCharacter3D | Player characters |
| `GameBlock.tsx` | GameBlock, AltarBlock, GoldenBlock | Isometric blocks |
| `GameBoard.tsx` | GameBoard, IsometricScene | Game board |
| `GameContainer.tsx` | GameContainer | Main game container |
| `ComponentShowcase.tsx` | ComponentShowcase | Demo showcase |
| `index.tsx` | All exports | Main entry point |
| `REQUIREMENTS.md` | - | Detailed installation guide |

## Color System

All colors are centralized in `colors.ts`:

```tsx
import { Colors, Gradients, Shadows } from './colors';

// Use colors
backgroundColor: Colors.slate[900]
color: Colors.cyan[400]

// Use gradients
<LinearGradient colors={Gradients.trophy.colors} />

// Use shadows
style={[styles.button, Shadows.actionButton]}
```

## Dependencies

| Package | Purpose |
|---------|---------|
| `react-native-linear-gradient` | Gradient backgrounds |
| `react-native-vector-icons` | Feather icons |
| `react-native-svg` | SVG player characters |

See `REQUIREMENTS.md` for detailed installation instructions.

## Mapping from Web Preview

Find the component you need in the web preview, then use the same filename here:

```
react-web/GameHUD.tsx      →  react-native/GameHUD.tsx
react-web/EnergyBar.tsx    →  react-native/EnergyBar.tsx
react-web/VictoryScreen.tsx →  react-native/VictoryScreen.tsx
```

## Example Usage

```tsx
import React, { useState } from 'react';
import { View, SafeAreaView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  GameHUD,
  ObjectivePanel,
  EnergyBar,
  LightControls,
  VictoryScreen,
  Gradients,
} from './components/game';

export function GameScreen() {
  const [showVictory, setShowVictory] = useState(false);
  const [energy, setEnergy] = useState(75);

  return (
    <LinearGradient
      colors={Gradients.backgroundVertical.colors}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1, padding: 24 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <ObjectivePanel
            title="Objective"
            description="Light the runes"
            tip="Use your powers wisely"
          />
          <GameHUD moves={12} onPause={() => {}} />
        </View>

        {/* Game content here */}

        <EnergyBar
          label="Light Energy"
          percentage={energy}
          icon="zap"
          color="cyan"
        />
        
        <LightControls
          onToggleLight={() => {}}
          onUsePower={() => setShowVictory(true)}
        />

        <VictoryScreen
          visible={showVictory}
          stars={3}
          movesUsed={14}
          lightRemaining={85}
          onContinue={() => setShowVictory(false)}
          onReplay={() => setShowVictory(false)}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}
```
