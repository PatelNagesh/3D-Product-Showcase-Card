import { motion } from "motion/react";

interface PlayerCharacterProps {
  variant?: "standing" | "frozen";
  glowColor?: "cyan" | "blue" | "purple";
  size?: "sm" | "md" | "lg";
}

export function PlayerCharacter({ 
  variant = "standing", 
  glowColor = "cyan",
  size = "md" 
}: PlayerCharacterProps) {
  const sizeClasses = {
    sm: "w-12 h-20",
    md: "w-16 h-28",
    lg: "w-20 h-36",
  };

  const glowColors = {
    cyan: "drop-shadow-[0_0_20px_rgba(34,211,238,0.5)]",
    blue: "drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]",
    purple: "drop-shadow-[0_0_20px_rgba(168,85,247,0.5)]",
  };

  return (
    <motion.div
      className={`relative ${sizeClasses[size]}`}
      animate={variant === "frozen" ? {
        scale: [1, 0.98, 1],
      } : {}}
      transition={{
        repeat: Infinity,
        duration: 2,
        ease: "easeInOut",
      }}
    >
      {/* Player Silhouette - Simple humanoid shape */}
      <svg
        viewBox="0 0 100 200"
        className={`w-full h-full ${glowColors[glowColor]}`}
        fill="currentColor"
      >
        {/* Head */}
        <ellipse cx="50" cy="30" rx="18" ry="20" className="text-slate-900" />
        
        {/* Body */}
        <path
          d="M 50 50 L 40 90 L 40 140 L 45 180 L 45 200 L 55 200 L 55 180 L 60 140 L 60 90 Z"
          className="text-slate-900"
        />
        
        {/* Arms */}
        <path
          d="M 40 60 L 25 80 L 20 100 L 30 95 L 40 85"
          className="text-slate-900"
        />
        <path
          d="M 60 60 L 75 80 L 80 100 L 70 95 L 60 85"
          className="text-slate-900"
        />
      </svg>

      {/* Glow Effect */}
      {variant === "frozen" && (
        <motion.div
          className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl"
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut",
          }}
        />
      )}
    </motion.div>
  );
}

// Alternative 3D-style player (more detailed)
export function PlayerCharacter3D() {
  return (
    <div className="relative w-20 h-32" style={{ perspective: "400px" }}>
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{
          rotateY: [0, 5, 0, -5, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
          ease: "easeInOut",
        }}
      >
        {/* Head */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-900 rounded-full border border-slate-600"
          style={{ transform: "translateZ(10px)" }}
        />
        
        {/* Body */}
        <div 
          className="absolute top-10 left-1/2 -translate-x-1/2 w-12 h-16 bg-gradient-to-br from-slate-800 to-black rounded-lg border border-slate-700"
          style={{ transform: "translateZ(5px)" }}
        />
        
        {/* Legs */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 flex gap-1">
          <div className="w-5 h-8 bg-gradient-to-b from-slate-800 to-slate-950 rounded-b-lg border border-slate-700" />
          <div className="w-5 h-8 bg-gradient-to-b from-slate-800 to-slate-950 rounded-b-lg border border-slate-700" />
        </div>

        {/* Shadow */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-2 bg-black/40 rounded-full blur-sm" />
      </motion.div>
    </div>
  );
}
