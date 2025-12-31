import { useState } from "react";
import { GameContainer } from "./components/game/GameContainer";
import { ComponentShowcase } from "./components/game/ComponentShowcase";
import { OriginalAssetsDisplay } from "./components/game/OriginalAssets";
import { QuickStartGuide } from "./components/game/QuickStartGuide";

type View = "game" | "showcase" | "assets" | "guide";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("guide");

  return (
    <div className="size-full bg-gradient-to-b from-slate-950 via-slate-900 to-black overflow-auto">
      {/* Navigation */}
      <nav className="sticky top-4 left-1/2 -translate-x-1/2 w-fit mx-auto z-50 flex gap-2 bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-lg p-2 mb-4">
        <button
          onClick={() => setCurrentView("guide")}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            currentView === "guide"
              ? "bg-cyan-600 text-white"
              : "bg-transparent text-gray-400 hover:text-white"
          }`}
        >
          Quick Start
        </button>
        <button
          onClick={() => setCurrentView("game")}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            currentView === "game"
              ? "bg-cyan-600 text-white"
              : "bg-transparent text-gray-400 hover:text-white"
          }`}
        >
          Game Demo
        </button>
        <button
          onClick={() => setCurrentView("showcase")}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            currentView === "showcase"
              ? "bg-cyan-600 text-white"
              : "bg-transparent text-gray-400 hover:text-white"
          }`}
        >
          Components
        </button>
        <button
          onClick={() => setCurrentView("assets")}
          className={`px-4 py-2 rounded-lg text-sm transition-colors ${
            currentView === "assets"
              ? "bg-cyan-600 text-white"
              : "bg-transparent text-gray-400 hover:text-white"
          }`}
        >
          Assets
        </button>
      </nav>

      {/* Content */}
      <div className="size-full">
        {currentView === "guide" && <QuickStartGuide />}
        {currentView === "game" && <GameContainer />}
        {currentView === "showcase" && <ComponentShowcase />}
        {currentView === "assets" && <OriginalAssetsDisplay />}
      </div>
    </div>
  );
}