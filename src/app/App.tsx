import { useState } from "react";
import { GameContainer } from "./components/react-web/GameContainer";
import { ComponentShowcase } from "./components/react-web/ComponentShowcase";
import { OriginalAssetsDisplay } from "./components/react-web/OriginalAssets";
import { QuickStartGuide } from "./components/react-web/QuickStartGuide";

type View = "game" | "showcase" | "assets" | "guide";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("showcase");

  return (
    <div className="size-full bg-gradient-to-b from-slate-950 via-slate-900 to-black overflow-auto">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-sm border-b border-slate-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-white text-lg font-bold">Game UI Components</h1>
            <p className="text-gray-400 text-xs">React Web Preview → React Native</p>
          </div>
          
          {/* Navigation */}
          <nav className="flex gap-2">
            <button
              onClick={() => setCurrentView("showcase")}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                currentView === "showcase"
                  ? "bg-cyan-600 text-white"
                  : "bg-transparent text-gray-400 hover:text-white"
              }`}
            >
              📦 Components
            </button>
            <button
              onClick={() => setCurrentView("game")}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                currentView === "game"
                  ? "bg-cyan-600 text-white"
                  : "bg-transparent text-gray-400 hover:text-white"
              }`}
            >
              🎮 Game Demo
            </button>
            <button
              onClick={() => setCurrentView("guide")}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                currentView === "guide"
                  ? "bg-cyan-600 text-white"
                  : "bg-transparent text-gray-400 hover:text-white"
              }`}
            >
              📖 Guide
            </button>
            <button
              onClick={() => setCurrentView("assets")}
              className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                currentView === "assets"
                  ? "bg-cyan-600 text-white"
                  : "bg-transparent text-gray-400 hover:text-white"
              }`}
            >
              🖼️ Assets
            </button>
          </nav>
        </div>
      </header>

      {/* Info Banner */}
      <div className="bg-gradient-to-r from-cyan-900/30 to-purple-900/30 border-b border-cyan-800/30 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <span className="text-cyan-400 text-sm">💡</span>
          <p className="text-gray-300 text-sm">
            <strong className="text-white">How to use:</strong> Browse components here, then find the same filename in 
            <code className="mx-1 px-2 py-0.5 bg-slate-800 rounded text-cyan-400">/react-native/</code>
            folder for your React Native CLI project.
          </p>
        </div>
      </div>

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
