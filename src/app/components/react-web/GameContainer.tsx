import { useState } from "react";
import { GameHUD } from "./GameHUD";
import { ObjectivePanel } from "./ObjectivePanel";
import { EnergyBar } from "./EnergyBar";
import { ControlButtons, LightControls } from "./ControlButtons";
import { GameBoard } from "./GameBoard";
import { VictoryScreen } from "./VictoryScreen";

type GameView = "level1" | "level2" | "victory";

export function GameContainer() {
  const [currentView, setCurrentView] = useState<GameView>("level1");
  const [moves, setMoves] = useState(12);
  const [energy, setEnergy] = useState(75);
  const [showVictory, setShowVictory] = useState(false);

  const renderLevel1 = () => (
    <div className="relative w-full h-full flex flex-col p-6 gap-6">
      {/* Top HUD with Objective */}
      <div className="flex items-start justify-between gap-4">
        <ObjectivePanel
          title="Current Objective"
          description="Illuminate the 3 Ancient Runes"
          tip="Direct light at eyes to freeze shadows"
        />
        <GameHUD
          moves={moves}
          onPause={() => console.log("Paused")}
        />
      </div>

      {/* Game Board */}
      <div className="flex-1 relative">
        <GameBoard
          statusText="FROZEN"
          backgroundImage="https://images.unsplash.com/photo-1607389758805-987498a709d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZHVuZ2VvbiUyMHN0b25lJTIwdGV4dHVyZXxlbnwxfHx8fDE3NjcxNzIyMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        />
      </div>

      {/* Bottom Controls */}
      <div className="space-y-4">
        <EnergyBar
          label="Light Source Intensity"
          percentage={energy}
          icon="lightbulb"
          color="cyan"
        />
        <LightControls
          onToggleLight={() => console.log("Toggle light")}
          onUsePower={() => {
            console.log("Use power");
            setShowVictory(true);
          }}
        />
      </div>
    </div>
  );

  const renderLevel2 = () => (
    <div className="relative w-full h-full flex flex-col p-6 gap-6">
      {/* Top HUD */}
      <GameHUD
        level="Level 4"
        levelTitle="Abyssal Gate"
        moves={12}
        maxMoves={20}
        onPause={() => console.log("Paused")}
      />

      {/* Game Board */}
      <div className="flex-1 relative">
        <GameBoard backgroundImage="https://images.unsplash.com/photo-1607389758805-987498a709d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZHVuZ2VvbiUyMHN0b25lJTIwdGV4dHVyZXxlbnwxfHx8fDE3NjcxNzIyMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" />
      </div>

      {/* Bottom Controls */}
      <div className="space-y-4">
        <EnergyBar
          label="Light Energy"
          percentage={energy}
          icon="zap"
          color="blue"
        />
        <ControlButtons
          onZoomIn={() => console.log("Zoom in")}
          onZoomOut={() => console.log("Zoom out")}
          onCenter={() => console.log("Center")}
          onAction={() => setShowVictory(true)}
        />
      </div>
    </div>
  );

  return (
    <>
      {/* Game Views */}
      {currentView === "level1" && renderLevel1()}
      {currentView === "level2" && renderLevel2()}

      {/* Victory Screen Overlay */}
      {showVictory && (
        <VictoryScreen
          stars={3}
          movesUsed={14}
          lightRemaining={85}
          unlockMessage="Ancient Rune Unlocked"
          unlockSubtext="Chapter 3: The Sunken Spire"
          onContinue={() => {
            setShowVictory(false);
            setCurrentView("level2");
          }}
          onReplay={() => {
            setShowVictory(false);
            setMoves(12);
            setEnergy(75);
          }}
        />
      )}

      {/* View Switcher (for demo) */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex gap-2">
        <button
          onClick={() => setCurrentView("level1")}
          className={`px-4 py-2 rounded-lg text-sm ${
            currentView === "level1"
              ? "bg-cyan-600 text-white"
              : "bg-slate-800 text-gray-400"
          }`}
        >
          Level 1
        </button>
        <button
          onClick={() => setCurrentView("level2")}
          className={`px-4 py-2 rounded-lg text-sm ${
            currentView === "level2"
              ? "bg-cyan-600 text-white"
              : "bg-slate-800 text-gray-400"
          }`}
        >
          Level 2
        </button>
        <button
          onClick={() => setShowVictory(true)}
          className="px-4 py-2 rounded-lg text-sm bg-yellow-600 text-white"
        >
          Show Victory
        </button>
      </div>
    </>
  );
}
