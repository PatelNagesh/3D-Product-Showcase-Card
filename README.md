# 🎮 Game UI Components Library

A complete UI component library for game development with both **React (Web)** and **React Native CLI** versions.

## 🌐 Live Preview

View all components in action: **[GitHub Pages Demo](https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/)**

> Browse components in the web preview, then copy the same-named file from `react-native/` folder to your React Native project!

---

## 📁 Folder Structure

```
src/app/components/
├── react-web/          # React (Web) components - for preview
│   ├── GameHUD.tsx
│   ├── ObjectivePanel.tsx
│   ├── EnergyBar.tsx
│   ├── ControlButtons.tsx
│   ├── VictoryScreen.tsx
│   ├── PlayerCharacter.tsx
│   ├── GameBlock.tsx
│   ├── GameBoard.tsx
│   ├── GameContainer.tsx
│   └── ...
│
└── react-native/       # React Native CLI components - for your app
    ├── colors.ts       # Centralized colors & gradients
    ├── GameHUD.tsx
    ├── ObjectivePanel.tsx
    ├── EnergyBar.tsx
    ├── ControlButtons.tsx
    ├── VictoryScreen.tsx
    ├── PlayerCharacter.tsx
    ├── GameBlock.tsx
    ├── GameBoard.tsx
    ├── GameContainer.tsx
    ├── REQUIREMENTS.md
    └── ...
```

---

## 🧩 Component Mapping

| Web Preview | React Native | Description |
|-------------|--------------|-------------|
| `react-web/GameHUD.tsx` | `react-native/GameHUD.tsx` | Top HUD with moves counter & pause |
| `react-web/ObjectivePanel.tsx` | `react-native/ObjectivePanel.tsx` | Mission objective display |
| `react-web/EnergyBar.tsx` | `react-native/EnergyBar.tsx` | Energy/progress bars |
| `react-web/ControlButtons.tsx` | `react-native/ControlButtons.tsx` | Game control buttons |
| `react-web/VictoryScreen.tsx` | `react-native/VictoryScreen.tsx` | Victory modal screen |
| `react-web/PlayerCharacter.tsx` | `react-native/PlayerCharacter.tsx` | Player characters |
| `react-web/GameBlock.tsx` | `react-native/GameBlock.tsx` | Isometric game blocks |
| `react-web/GameBoard.tsx` | `react-native/GameBoard.tsx` | Game board container |
| `react-web/GameContainer.tsx` | `react-native/GameContainer.tsx` | Main game layout |

---

## 🚀 Quick Start

### View Web Preview Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173 to see all components.

### Use in React Native CLI Project

1. **Install dependencies:**

```bash
npm install react-native-linear-gradient react-native-vector-icons react-native-svg
cd ios && pod install && cd ..
```

2. **Copy components:**

```bash
cp -r src/app/components/react-native/ /your-rn-project/src/components/game/
```

3. **Import and use:**

```tsx
import { GameHUD, EnergyBar, VictoryScreen, Colors } from './components/game';
```

---

## 🎨 Color System

All React Native components use a centralized color system in `colors.ts`:

```tsx
import { Colors, Gradients, Shadows } from './colors';

// Base colors
Colors.cyan[400]    // #22D3EE
Colors.slate[900]   // #0F172A
Colors.yellow[500]  // #EAB308

// Gradients
Gradients.trophy.colors        // ['#FACC15', '#CA8A04']
Gradients.backgroundVertical   // Dark background gradient

// Shadows
Shadows.cyanGlow    // Cyan glow effect
Shadows.actionButton // Button shadow
```

---

## 📱 React Native Dependencies

| Package | Install Command |
|---------|-----------------|
| Linear Gradient | `npm install react-native-linear-gradient` |
| Vector Icons | `npm install react-native-vector-icons` |
| SVG | `npm install react-native-svg` |

See `react-native/REQUIREMENTS.md` for detailed setup instructions.

---

## 🖼️ Screenshots

The components are designed based on Figma game UI designs:

- **Game HUD** - Level info, moves counter, pause button
- **Objective Panel** - Current mission with tips
- **Energy Bar** - Animated progress bars
- **Control Buttons** - Zoom, action, and light controls
- **Victory Screen** - Stars, stats, unlock notifications
- **Game Blocks** - Isometric tiles with variants
- **Player Character** - 2D/3D player sprites

---

## 📄 GitHub Pages Setup

This repo is configured for automatic GitHub Pages deployment:

1. Go to your repo **Settings** → **Pages**
2. Under **Source**, select **GitHub Actions**
3. Push to `main` branch to trigger deployment

The workflow file is at `.github/workflows/deploy.yml`

---

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📝 License

MIT License - Use freely in your projects!
