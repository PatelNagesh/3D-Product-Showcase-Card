import { motion } from "motion/react";
import { Eye } from "lucide-react";

interface GameBlockProps {
  type?: "floor" | "wall" | "pillar" | "altar" | "interactive";
  variant?: "stone" | "ice" | "dark";
  height?: number;
  isInteractive?: boolean;
  isHighlighted?: boolean;
  onClick?: () => void;
}

export function GameBlock({
  type = "floor",
  variant = "stone",
  height = 1,
  isInteractive = false,
  isHighlighted = false,
  onClick,
}: GameBlockProps) {
  const variantColors = {
    stone: {
      top: "from-slate-600 to-slate-700",
      side: "from-slate-700 to-slate-800",
      accent: "border-slate-500",
    },
    ice: {
      top: "from-cyan-600 to-cyan-700",
      side: "from-cyan-700 to-cyan-800",
      accent: "border-cyan-500",
    },
    dark: {
      top: "from-slate-800 to-slate-900",
      side: "from-slate-900 to-black",
      accent: "border-slate-700",
    },
  };

  const colors = variantColors[variant];

  return (
    <motion.div
      className="relative cursor-pointer group"
      onClick={onClick}
      whileHover={{ scale: isInteractive ? 1.05 : 1 }}
      style={{
        width: "48px",
        height: `${24 + height * 12}px`,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Isometric Block */}
      <div className="relative w-full h-full" style={{ transformStyle: "preserve-3d" }}>
        {/* Top Face */}
        <div
          className={`absolute inset-x-0 top-0 h-6 bg-gradient-to-br ${colors.top} border ${colors.accent}`}
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 50% 50%, 0% 25%)",
          }}
        >
          {isHighlighted && (
            <motion.div
              className="absolute inset-0 bg-yellow-400/30"
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
              }}
            />
          )}
        </div>

        {/* Left Face */}
        <div
          className={`absolute left-0 bottom-0 w-6 bg-gradient-to-br ${colors.side} border-l border-b ${colors.accent}`}
          style={{
            height: `${height * 12}px`,
            clipPath: "polygon(50% 0%, 0% 25%, 0% 100%, 50% 75%)",
          }}
        />

        {/* Right Face */}
        <div
          className={`absolute right-0 bottom-0 w-6 bg-gradient-to-br ${colors.side} border-r border-b ${colors.accent}`}
          style={{
            height: `${height * 12}px`,
            clipPath: "polygon(50% 0%, 100% 25%, 100% 100%, 50% 75%)",
          }}
        />

        {/* Interactive Indicator */}
        {isInteractive && (
          <motion.div
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
            initial={{ y: 10 }}
            animate={{ y: [10, 5, 10] }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
          >
            <div className="bg-slate-800 border border-slate-600 rounded px-2 py-1 text-xs text-cyan-400 whitespace-nowrap">
              <Eye className="w-3 h-3 inline mr-1" />
              Inspect
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

// Special block types
export function AltarBlock({ isLit = false }: { isLit?: boolean }) {
  return (
    <div className="relative w-12 h-24" style={{ transformStyle: "preserve-3d" }}>
      {/* Pedestal */}
      <GameBlock type="pillar" variant="dark" height={3} />
      
      {/* Flame/Light */}
      {isLit && (
        <motion.div
          className="absolute -top-4 left-1/2 -translate-x-1/2"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut",
          }}
        >
          <div className="w-8 h-12 bg-gradient-to-t from-yellow-600 via-yellow-400 to-yellow-200 rounded-full blur-sm" />
          <div className="absolute inset-0 bg-gradient-to-t from-orange-600 via-yellow-500 to-yellow-300 rounded-full" />
        </motion.div>
      )}
    </div>
  );
}

export function GoldenBlock({ icon = "diamond" }: { icon?: string }) {
  return (
    <motion.div
      className="relative w-12 h-8"
      animate={{
        y: [0, -4, 0],
        rotateZ: [0, 5, 0, -5, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 3,
        ease: "easeInOut",
      }}
    >
      <div
        className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 border-2 border-yellow-500 mx-auto"
        style={{
          clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
        }}
      >
        <motion.div
          className="absolute inset-0 bg-white/30"
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
        />
      </div>
    </motion.div>
  );
}
