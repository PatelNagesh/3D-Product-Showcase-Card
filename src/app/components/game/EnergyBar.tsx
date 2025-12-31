import { Zap, Lightbulb } from "lucide-react";

interface EnergyBarProps {
  label: string;
  percentage: number;
  icon?: "zap" | "lightbulb";
  color?: "cyan" | "blue" | "purple";
}

export function EnergyBar({ label, percentage, icon = "zap", color = "cyan" }: EnergyBarProps) {
  const colorClasses = {
    cyan: {
      bg: "bg-cyan-500",
      text: "text-cyan-400",
      glow: "shadow-cyan-500/50",
    },
    blue: {
      bg: "bg-blue-500",
      text: "text-blue-400",
      glow: "shadow-blue-500/50",
    },
    purple: {
      bg: "bg-purple-500",
      text: "text-purple-400",
      glow: "shadow-purple-500/50",
    },
  };

  const colors = colorClasses[color];
  const Icon = icon === "zap" ? Zap : Lightbulb;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <div className={`flex items-center gap-2 ${colors.text} uppercase tracking-wider text-sm`}>
          <Icon className="w-4 h-4" />
          {label}
        </div>
        <span className="text-white">{percentage}%</span>
      </div>
      <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`absolute inset-y-0 left-0 ${colors.bg} rounded-full transition-all duration-300 shadow-lg ${colors.glow}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
