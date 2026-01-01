import { Trophy, Star, ChevronRight, RotateCcw, Lock, Footprints, Sparkles } from "lucide-react";

interface VictoryScreenProps {
  title?: string;
  subtitle?: string;
  stars: number;
  movesUsed: number;
  lightRemaining: number;
  unlockMessage?: string;
  unlockSubtext?: string;
  onContinue?: () => void;
  onReplay?: () => void;
}

export function VictoryScreen({
  title = "TRIAL COMPLETE",
  subtitle = "THE DARKNESS RECEDES",
  stars,
  movesUsed,
  lightRemaining,
  unlockMessage,
  unlockSubtext,
  onContinue,
  onReplay,
}: VictoryScreenProps) {
  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <div className="w-full max-w-md space-y-6 animate-in fade-in duration-500">
        {/* Trophy and Title */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-6 rounded-2xl shadow-2xl shadow-yellow-500/30">
              <Trophy className="w-12 h-12 text-yellow-900" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-yellow-400 text-3xl tracking-wider">
              {title}
            </h1>
            <p className="text-cyan-400 uppercase tracking-widest text-sm">
              {subtitle}
            </p>
          </div>

          {/* Stars */}
          <div className="flex justify-center gap-4">
            {[...Array(3)].map((_, i) => (
              <Star
                key={i}
                className={`w-12 h-12 ${
                  i < stars
                    ? "fill-yellow-400 text-yellow-400 animate-in zoom-in duration-300"
                    : "fill-gray-700 text-gray-700"
                }`}
                style={{ animationDelay: `${i * 150}ms` }}
              />
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4">
          {/* Moves Used */}
          <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 text-center space-y-3">
            <Footprints className="w-8 h-8 text-purple-400 mx-auto" />
            <div className="text-4xl text-white">{movesUsed}</div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">
              Moves Used
            </div>
          </div>

          {/* Light Remaining */}
          <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 text-center space-y-3">
            <Sparkles className="w-8 h-8 text-cyan-400 mx-auto" />
            <div className="text-4xl text-cyan-400">{lightRemaining}%</div>
            <div className="text-xs text-gray-400 uppercase tracking-wider">
              Light Remaining
            </div>
          </div>
        </div>

        {/* Unlock Notification */}
        {unlockMessage && (
          <div className="bg-gradient-to-r from-yellow-900/30 to-yellow-800/20 border border-yellow-700/50 rounded-2xl p-4 flex items-center gap-4">
            <div className="bg-yellow-600/20 border border-yellow-600 rounded-full p-2">
              <Lock className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="flex-1">
              <div className="text-white">{unlockMessage}</div>
              {unlockSubtext && (
                <div className="text-sm text-gray-400">{unlockSubtext}</div>
              )}
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={onContinue}
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-black rounded-2xl py-4 flex items-center justify-center gap-2 transition-colors shadow-lg shadow-cyan-500/30"
          >
            <span className="uppercase tracking-wider">Continue</span>
            <ChevronRight className="w-5 h-5" />
          </button>

          <button
            onClick={onReplay}
            className="w-full bg-transparent border border-slate-700 hover:border-slate-600 text-gray-300 rounded-2xl py-4 flex items-center justify-center gap-2 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="uppercase tracking-wider text-sm">Replay Level</span>
          </button>
        </div>
      </div>
    </div>
  );
}