import { Plus, Minus, Hand, Target, Sparkles } from "lucide-react";

interface ControlButtonsProps {
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onCenter?: () => void;
  onAction?: () => void;
}

export function ControlButtons({ onZoomIn, onZoomOut, onCenter, onAction }: ControlButtonsProps) {
  return (
    <div className="flex items-center justify-between w-full gap-4">
      {/* Left Side Controls */}
      <div className="flex flex-col gap-2">
        <button
          onClick={onZoomIn}
          className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-lg p-3 hover:bg-slate-800 transition-colors"
        >
          <Plus className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={onZoomOut}
          className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-lg p-3 hover:bg-slate-800 transition-colors"
        >
          <Minus className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={onCenter}
          className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-lg p-3 hover:bg-slate-800 transition-colors"
        >
          <Target className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Right Side Action Button */}
      <button
        onClick={onAction}
        className="bg-cyan-600 hover:bg-cyan-700 border border-cyan-500 rounded-2xl p-5 transition-colors shadow-lg shadow-cyan-500/30"
      >
        <Hand className="w-8 h-8 text-white" />
      </button>
    </div>
  );
}

// Alternative Light Control Buttons (circular style from first image)
interface LightControlsProps {
  onToggleLight?: () => void;
  onUsePower?: () => void;
}

export function LightControls({ onToggleLight, onUsePower }: LightControlsProps) {
  return (
    <div className="flex items-center justify-center gap-8">
      {/* Light Toggle */}
      <button
        onClick={onToggleLight}
        className="relative w-32 h-32 bg-slate-900/80 backdrop-blur-sm border-2 border-slate-700 rounded-full hover:border-slate-600 transition-all group"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 bg-slate-700 rounded-full group-hover:bg-slate-600 transition-colors" />
        </div>
      </button>

      {/* Special Power */}
      <button
        onClick={onUsePower}
        className="relative w-32 h-32 bg-cyan-950/50 backdrop-blur-sm border-2 border-cyan-800 rounded-full hover:border-cyan-600 transition-all group"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <Sparkles className="w-10 h-10 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
        </div>
      </button>
    </div>
  );
}
