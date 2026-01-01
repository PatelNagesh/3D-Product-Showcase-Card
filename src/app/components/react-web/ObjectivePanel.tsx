import { Target } from "lucide-react";

interface ObjectivePanelProps {
  title: string;
  description: string;
  tip?: string;
}

export function ObjectivePanel({ title, description, tip }: ObjectivePanelProps) {
  return (
    <div className="bg-slate-900/80 backdrop-blur-sm border border-slate-700 rounded-lg p-4 max-w-xs">
      <div className="flex items-start gap-3">
        <div className="bg-yellow-600/20 border border-yellow-600 rounded-full p-2 shrink-0">
          <Target className="w-4 h-4 text-yellow-500" />
        </div>
        <div className="flex-1 space-y-1">
          <div className="text-xs text-gray-400 uppercase tracking-wider">
            Current Objective
          </div>
          <h3 className="text-white">{description}</h3>
          {tip && (
            <p className="text-sm text-cyan-400 italic">
              Tip: {tip}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
