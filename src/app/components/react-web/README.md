# React Web Components

This folder contains the **React (Web)** version of the game UI components. These components are designed to run in a web browser using Vite + React + Tailwind CSS.

## Purpose

Use this web preview to:
1. **Visualize** all available components
2. **Interact** with the components to understand their behavior
3. **Identify** which components you need for your game
4. **Reference** the styling and structure before implementing in React Native

## Viewing Components

### Option 1: GitHub Pages (Recommended)
Visit the deployed GitHub Pages site to see all components in action.

### Option 2: Run Locally
```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Component Files

| File | Component | Description |
|------|-----------|-------------|
| `GameHUD.tsx` | GameHUD | Top bar with level info, moves counter, pause button |
| `ObjectivePanel.tsx` | ObjectivePanel | Mission objectives with icon and tips |
| `EnergyBar.tsx` | EnergyBar | Progress/energy bars with cyan/blue/purple themes |
| `ControlButtons.tsx` | ControlButtons, LightControls | Zoom controls, action buttons, circular controls |
| `VictoryScreen.tsx` | VictoryScreen | Full-screen victory modal with stats |
| `PlayerCharacter.tsx` | PlayerCharacter, PlayerCharacter3D | 2D and 3D player silhouettes |
| `GameBlock.tsx` | GameBlock, AltarBlock, GoldenBlock | Isometric game tiles |
| `GameBoard.tsx` | GameBoard, IsometricScene | Game board container |
| `GameContainer.tsx` | GameContainer | Main game layout container |
| `ComponentShowcase.tsx` | ComponentShowcase | Demo page showing all components |
| `QuickStartGuide.tsx` | QuickStartGuide | Usage guide and templates |
| `OriginalAssets.tsx` | OriginalAssetsDisplay | Reference images display |

## Technologies Used

- **React 18** - UI framework
- **Tailwind CSS 4** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **Vite** - Build tool

## Mapping to React Native

Each file in this folder has a corresponding file in `/react-native/` folder:

```
react-web/GameHUD.tsx      →  react-native/GameHUD.tsx
react-web/EnergyBar.tsx    →  react-native/EnergyBar.tsx
react-web/VictoryScreen.tsx →  react-native/VictoryScreen.tsx
... and so on
```

See the component in the web preview, then copy the React Native version to your project!
