import { Pause, Footprints } from "lucide-react";

interface GameHUDProps {
  level?: string;
  levelTitle?: string;
  moves: number;
  maxMoves?: number;
  onPause?: () => void;
}

export function GameHUD({ level, levelTitle, moves, maxMoves, onPause }: GameHUDProps) {
  return (
    <div className="flex items-start justify-between gap-4 w-full">
      {/* Level Info */}
      {level && levelTitle && (
        <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-lg px-4 py-2 flex items-center gap-2">
          <div className="bg-slate-700 rounded p-1.5">
            <div className="w-5 h-5 bg-gradient-to-br from-gray-400 to-gray-600 rounded" />
          </div>
          <div>
            <div className="text-white">{levelTitle}</div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        {/* Moves Counter */}
        <div className="bg-slate-900/80 backdrop-blur-sm border border-cyan-800/50 rounded-full px-5 py-3 flex items-center gap-3">
          <Footprints className="w-5 h-5 text-cyan-400" />
          <div className="flex items-baseline gap-1">
            <span className="text-2xl text-white">{moves}</span>
            {maxMoves && <span className="text-gray-400">/{maxMoves}</span>}
          </div>
        </div>

        {/* Pause Button */}
        <button
          onClick={onPause}
          className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-lg p-3 hover:bg-slate-800 transition-colors"
        >
          <Pause className="w-6 h-6 text-white fill-white" />
        </button>
      </div>
    </div>
  );
}
