/**
 * QUICK START GUIDE
 * 
 * This file contains ready-to-use game layout templates that combine
 * multiple components into complete game screens.
 */

import { GameHUD } from "./GameHUD";
import { ObjectivePanel } from "./ObjectivePanel";
import { EnergyBar } from "./EnergyBar";
import { LightControls } from "./ControlButtons";
import { PlayerCharacter } from "./PlayerCharacter";

/**
 * TEMPLATE 1: Puzzle Game Layout (like screenshot 1)
 * Features: Objective panel, moves counter, status indicator, energy bar, controls
 */
export function PuzzleGameLayout() {
  return (
    <div className="relative w-full h-full flex flex-col p-6 gap-6 bg-gradient-to-b from-slate-900 to-black">
      {/* Top Section */}
      <div className="flex items-start justify-between gap-4">
        <ObjectivePanel
          title="Current Objective"
          description="Illuminate the 3 Ancient Runes"
          tip="Direct light at eyes to freeze shadows"
        />
        <GameHUD
          moves={12}
          onPause={() => console.log("Game paused")}
        />
      </div>

      {/* Middle Section - Game Area */}
      <div className="flex-1 relative flex items-center justify-center">
        {/* Status Indicator */}
        <div className="absolute top-1/4 text-cyan-400 tracking-widest text-sm uppercase">
          FROZEN
        </div>

        {/* Game content goes here */}
        <div className="text-gray-400 text-center">
          [Your 3D game board/scene goes here]
        </div>

        {/* Player */}
        <div className="absolute bottom-0">
          <PlayerCharacter variant="standing" size="lg" glowColor="cyan" />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="space-y-4">
        <EnergyBar
          label="Light Source Intensity"
          percentage={75}
          icon="lightbulb"
          color="cyan"
        />
        <LightControls
          onToggleLight={() => console.log("Toggle light")}
          onUsePower={() => console.log("Use special power")}
        />
      </div>
    </div>
  );
}

/**
 * TEMPLATE 2: Level-Based Game Layout (like screenshot 2)
 * Features: Level title, move counter with limit, action controls
 */
export function LevelGameLayout() {
  return (
    <div className="relative w-full h-full flex flex-col p-6 gap-6 bg-gradient-to-b from-slate-900 to-black">
      {/* Top HUD */}
      <GameHUD
        level="Level 4"
        levelTitle="Abyssal Gate"
        moves={12}
        maxMoves={20}
        onPause={() => console.log("Game paused")}
      />

      {/* Game Area */}
      <div className="flex-1 relative">
        <div className="text-gray-400 text-center absolute inset-0 flex items-center justify-center">
          [Your isometric game board goes here]
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="space-y-4">
        <EnergyBar
          label="Light Energy"
          percentage={75}
          icon="zap"
          color="blue"
        />
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-2">
            <button className="bg-slate-900 border border-slate-700 rounded-lg p-3">+</button>
            <button className="bg-slate-900 border border-slate-700 rounded-lg p-3">-</button>
          </div>
          <button className="bg-cyan-600 rounded-2xl px-8 py-4">Action</button>
        </div>
      </div>
    </div>
  );
}

/**
 * CODE SNIPPETS FOR COMMON PATTERNS
 */

export const CODE_EXAMPLES = {
  // Basic game state management
  gameState: `
const [moves, setMoves] = useState(12);
const [energy, setEnergy] = useState(100);
const [isGameOver, setIsGameOver] = useState(false);

const handleMove = () => {
  setMoves(prev => prev - 1);
  setEnergy(prev => Math.max(0, prev - 5));
};
  `,

  // Handling victory
  victoryCheck: `
useEffect(() => {
  if (objectivesCompleted && moves > 0) {
    setShowVictory(true);
  }
}, [objectivesCompleted, moves]);
  `,

  // Energy/Light management
  energySystem: `
const [lightIntensity, setLightIntensity] = useState(75);
const [isLightOn, setIsLightOn] = useState(true);

const toggleLight = () => {
  setIsLightOn(!isLightOn);
};

useEffect(() => {
  if (isLightOn && lightIntensity > 0) {
    const timer = setInterval(() => {
      setLightIntensity(prev => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }
}, [isLightOn, lightIntensity]);
  `,

  // Interactive game blocks
  interactiveBlocks: `
const [selectedBlock, setSelectedBlock] = useState<string | null>(null);

const handleBlockClick = (blockId: string) => {
  setSelectedBlock(blockId);
  // Perform action based on block type
};

<GameBlock
  isInteractive
  isHighlighted={selectedBlock === "block-1"}
  onClick={() => handleBlockClick("block-1")}
/>
  `,
};

// Display the guide
export function QuickStartGuide() {
  return (
    <div className="w-full min-h-screen bg-slate-950 p-8 space-y-12">
      <div>
        <h1 className="text-white text-3xl mb-4">Quick Start Guide</h1>
        <p className="text-gray-400">
          Ready-to-use templates and code patterns for building your game UI
        </p>
      </div>

      {/* Template Previews */}
      <section>
        <h2 className="text-cyan-400 text-2xl mb-6">Layout Templates</h2>
        
        <div className="space-y-8">
          <div className="bg-slate-900 rounded-lg overflow-hidden">
            <div className="bg-slate-800 p-4 border-b border-slate-700">
              <h3 className="text-white">Template 1: Puzzle Game Layout</h3>
              <p className="text-gray-400 text-sm">Objective-focused with light controls</p>
            </div>
            <div className="h-96 relative">
              <PuzzleGameLayout />
            </div>
          </div>

          <div className="bg-slate-900 rounded-lg overflow-hidden">
            <div className="bg-slate-800 p-4 border-b border-slate-700">
              <h3 className="text-white">Template 2: Level-Based Layout</h3>
              <p className="text-gray-400 text-sm">Level progression with action controls</p>
            </div>
            <div className="h-96 relative">
              <LevelGameLayout />
            </div>
          </div>
        </div>
      </section>

      {/* Code Examples */}
      <section>
        <h2 className="text-cyan-400 text-2xl mb-6">Common Code Patterns</h2>
        
        <div className="space-y-6">
          {Object.entries(CODE_EXAMPLES).map(([key, code]) => (
            <div key={key} className="bg-slate-900 rounded-lg p-4">
              <h3 className="text-white capitalize mb-2">
                {key.replace(/([A-Z])/g, " $1").trim()}
              </h3>
              <pre className="bg-slate-950 text-gray-300 p-4 rounded text-sm overflow-x-auto">
                {code.trim()}
              </pre>
            </div>
          ))}
        </div>
      </section>

      {/* Integration Tips */}
      <section className="bg-slate-900 rounded-lg p-6">
        <h2 className="text-cyan-400 text-xl mb-4">Integration Tips</h2>
        <ul className="text-gray-300 space-y-3">
          <li>
            <strong className="text-white">1. Import components:</strong>
            <code className="block bg-slate-950 p-2 rounded mt-1 text-sm">
              import {"{"} GameHUD, ObjectivePanel {"}"} from "./components/game";
            </code>
          </li>
          <li>
            <strong className="text-white">2. Manage game state:</strong> Use useState for moves, energy, objectives
          </li>
          <li>
            <strong className="text-white">3. Connect game logic:</strong> Pass your game functions to component callbacks
          </li>
          <li>
            <strong className="text-white">4. Style customization:</strong> All components accept Tailwind classes and custom colors
          </li>
          <li>
            <strong className="text-white">5. Responsive design:</strong> Components are mobile-friendly by default
          </li>
        </ul>
      </section>
    </div>
  );
}
