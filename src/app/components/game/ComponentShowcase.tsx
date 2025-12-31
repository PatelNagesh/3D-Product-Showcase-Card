import { useState } from "react";
import {
  GameHUD,
  ObjectivePanel,
  EnergyBar,
  ControlButtons,
  LightControls,
  VictoryScreen,
  PlayerCharacter,
  PlayerCharacter3D,
  GameBlock,
  AltarBlock,
  GoldenBlock,
  IsometricScene,
} from "./index";

/**
 * GAME UI COMPONENTS SHOWCASE
 * 
 * This file demonstrates how to use each game component individually.
 * You can copy any example and use it in your own game implementation.
 */

export function ComponentShowcase() {
  const [showVictory, setShowVictory] = useState(false);

  return (
    <div className="w-full min-h-screen bg-slate-950 p-8 space-y-12">
      <h1 className="text-white text-3xl mb-8">Game UI Components Library</h1>

      {/* Section: Game HUD */}
      <section className="space-y-4">
        <h2 className="text-cyan-400 text-xl">1. Game HUD (Top Bar)</h2>
        <div className="bg-slate-900/50 p-6 rounded-lg">
          <GameHUD
            level="Level 4"
            levelTitle="Abyssal Gate"
            moves={12}
            maxMoves={20}
            onPause={() => alert("Game Paused")}
          />
        </div>
        <pre className="bg-slate-900 text-gray-300 p-4 rounded text-sm overflow-x-auto">
{`<GameHUD
  level="Level 4"
  levelTitle="Abyssal Gate"
  moves={12}
  maxMoves={20}
  onPause={() => console.log("Paused")}
/>`}
        </pre>
      </section>

      {/* Section: Objective Panel */}
      <section className="space-y-4">
        <h2 className="text-cyan-400 text-xl">2. Objective Panel</h2>
        <div className="bg-slate-900/50 p-6 rounded-lg">
          <ObjectivePanel
            title="Current Objective"
            description="Illuminate the 3 Ancient Runes"
            tip="Direct light at eyes to freeze shadows"
          />
        </div>
        <pre className="bg-slate-900 text-gray-300 p-4 rounded text-sm overflow-x-auto">
{`<ObjectivePanel
  title="Current Objective"
  description="Illuminate the 3 Ancient Runes"
  tip="Direct light at eyes to freeze shadows"
/>`}
        </pre>
      </section>

      {/* Section: Energy Bar */}
      <section className="space-y-4">
        <h2 className="text-cyan-400 text-xl">3. Energy/Progress Bars</h2>
        <div className="bg-slate-900/50 p-6 rounded-lg space-y-4">
          <EnergyBar
            label="Light Source Intensity"
            percentage={75}
            icon="lightbulb"
            color="cyan"
          />
          <EnergyBar
            label="Light Energy"
            percentage={85}
            icon="zap"
            color="blue"
          />
          <EnergyBar
            label="Power Level"
            percentage={50}
            icon="zap"
            color="purple"
          />
        </div>
        <pre className="bg-slate-900 text-gray-300 p-4 rounded text-sm overflow-x-auto">
{`<EnergyBar
  label="Light Source Intensity"
  percentage={75}
  icon="lightbulb"
  color="cyan"
/>`}
        </pre>
      </section>

      {/* Section: Control Buttons */}
      <section className="space-y-4">
        <h2 className="text-cyan-400 text-xl">4. Control Buttons</h2>
        <div className="bg-slate-900/50 p-6 rounded-lg">
          <div className="mb-6">
            <h3 className="text-white mb-4">Style 1: Zoom & Action Controls</h3>
            <ControlButtons
              onZoomIn={() => console.log("Zoom in")}
              onZoomOut={() => console.log("Zoom out")}
              onCenter={() => console.log("Center")}
              onAction={() => console.log("Action")}
            />
          </div>
          <div>
            <h3 className="text-white mb-4">Style 2: Light Controls</h3>
            <LightControls
              onToggleLight={() => console.log("Toggle light")}
              onUsePower={() => console.log("Use power")}
            />
          </div>
        </div>
      </section>

      {/* Section: Player Characters */}
      <section className="space-y-4">
        <h2 className="text-cyan-400 text-xl">5. Player Characters</h2>
        <div className="bg-slate-900/50 p-6 rounded-lg flex items-end justify-around">
          <div className="text-center">
            <PlayerCharacter variant="standing" size="sm" glowColor="cyan" />
            <p className="text-gray-400 text-sm mt-2">Small</p>
          </div>
          <div className="text-center">
            <PlayerCharacter variant="frozen" size="md" glowColor="blue" />
            <p className="text-gray-400 text-sm mt-2">Medium (Frozen)</p>
          </div>
          <div className="text-center">
            <PlayerCharacter variant="standing" size="lg" glowColor="purple" />
            <p className="text-gray-400 text-sm mt-2">Large</p>
          </div>
          <div className="text-center">
            <PlayerCharacter3D />
            <p className="text-gray-400 text-sm mt-2">3D Style</p>
          </div>
        </div>
        <pre className="bg-slate-900 text-gray-300 p-4 rounded text-sm overflow-x-auto">
{`<PlayerCharacter 
  variant="standing" 
  size="lg" 
  glowColor="cyan" 
/>`}
        </pre>
      </section>

      {/* Section: Game Blocks */}
      <section className="space-y-4">
        <h2 className="text-cyan-400 text-xl">6. Game Blocks (Isometric)</h2>
        <div className="bg-slate-900/50 p-6 rounded-lg">
          <div className="flex flex-wrap items-end justify-center gap-8">
            <div className="text-center">
              <GameBlock type="floor" variant="stone" />
              <p className="text-gray-400 text-sm mt-2">Stone Floor</p>
            </div>
            <div className="text-center">
              <GameBlock type="wall" variant="ice" height={2} />
              <p className="text-gray-400 text-sm mt-2">Ice Wall</p>
            </div>
            <div className="text-center">
              <GameBlock type="floor" variant="dark" isHighlighted />
              <p className="text-gray-400 text-sm mt-2">Highlighted</p>
            </div>
            <div className="text-center">
              <GameBlock type="floor" variant="ice" isInteractive />
              <p className="text-gray-400 text-sm mt-2">Interactive</p>
            </div>
            <div className="text-center">
              <AltarBlock isLit />
              <p className="text-gray-400 text-sm mt-2">Lit Altar</p>
            </div>
            <div className="text-center">
              <GoldenBlock />
              <p className="text-gray-400 text-sm mt-2">Golden Item</p>
            </div>
          </div>
        </div>
        <pre className="bg-slate-900 text-gray-300 p-4 rounded text-sm overflow-x-auto">
{`<GameBlock 
  type="wall" 
  variant="ice" 
  height={2} 
  isInteractive 
  onClick={() => console.log("Clicked")}
/>`}
        </pre>
      </section>

      {/* Section: Victory Screen */}
      <section className="space-y-4">
        <h2 className="text-cyan-400 text-xl">7. Victory Screen</h2>
        <div className="bg-slate-900/50 p-6 rounded-lg">
          <button
            onClick={() => setShowVictory(true)}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg"
          >
            Show Victory Screen
          </button>
        </div>
        <pre className="bg-slate-900 text-gray-300 p-4 rounded text-sm overflow-x-auto">
{`<VictoryScreen
  stars={3}
  movesUsed={14}
  lightRemaining={85}
  unlockMessage="Ancient Rune Unlocked"
  unlockSubtext="Chapter 3: The Sunken Spire"
  onContinue={() => console.log("Continue")}
  onReplay={() => console.log("Replay")}
/>`}
        </pre>
      </section>

      {/* Victory Screen Modal */}
      {showVictory && (
        <VictoryScreen
          stars={3}
          movesUsed={14}
          lightRemaining={85}
          unlockMessage="Ancient Rune Unlocked"
          unlockSubtext="Chapter 3: The Sunken Spire"
          onContinue={() => setShowVictory(false)}
          onReplay={() => setShowVictory(false)}
        />
      )}

      {/* Component Summary */}
      <section className="space-y-4 border-t border-slate-700 pt-8">
        <h2 className="text-cyan-400 text-xl">Available Components Summary</h2>
        <div className="bg-slate-900 p-6 rounded-lg">
          <ul className="text-gray-300 space-y-2">
            <li>✓ <strong>GameHUD</strong> - Top bar with level info, moves counter, pause button</li>
            <li>✓ <strong>ObjectivePanel</strong> - Mission objectives with icon and tips</li>
            <li>✓ <strong>EnergyBar</strong> - Progress/energy bars with customizable colors</li>
            <li>✓ <strong>ControlButtons</strong> - Zoom and action controls</li>
            <li>✓ <strong>LightControls</strong> - Circular control buttons</li>
            <li>✓ <strong>VictoryScreen</strong> - Full screen victory modal with stats</li>
            <li>✓ <strong>PlayerCharacter</strong> - 2D and 3D player silhouettes</li>
            <li>✓ <strong>GameBlock</strong> - Isometric game tiles (floor, wall, pillar)</li>
            <li>✓ <strong>AltarBlock</strong> - Special altar with animated flame</li>
            <li>✓ <strong>GoldenBlock</strong> - Collectible item with animation</li>
            <li>✓ <strong>GameBoard</strong> - Complete game scene container</li>
            <li>✓ <strong>IsometricScene</strong> - Advanced isometric grid layout</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
