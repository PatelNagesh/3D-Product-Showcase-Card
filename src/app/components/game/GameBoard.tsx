import { motion } from "motion/react";
import { GameBlock, AltarBlock, GoldenBlock } from "./GameBlock";
import { PlayerCharacter } from "./PlayerCharacter";

interface GameBoardProps {
  backgroundImage?: string;
  statusText?: string;
}

export function GameBoard({ backgroundImage, statusText }: GameBoardProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Background */}
      {backgroundImage && (
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20 blur-sm"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-black/80" />

      {/* Game Scene */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Status Text */}
        {statusText && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-cyan-400 tracking-widest uppercase text-sm"
          >
            {statusText}
          </motion.div>
        )}

        {/* Isometric Game Grid */}
        <div 
          className="relative"
          style={{
            perspective: "800px",
            transformStyle: "preserve-3d",
          }}
        >
          <motion.div
            className="relative"
            style={{
              transformStyle: "preserve-3d",
              transform: "rotateX(60deg) rotateZ(45deg)",
            }}
          >
            {/* Sample Grid Layout */}
            <div className="grid grid-cols-4 gap-1">
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
              
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="wall" variant="ice" height={2} />
              <GameBlock type="floor" variant="ice" isInteractive />
              <GameBlock type="floor" variant="ice" />
              
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" isHighlighted />
              <GameBlock type="floor" variant="ice" />
              
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
            </div>
          </motion.div>
        </div>

        {/* Player */}
        <div className="absolute bottom-20">
          <PlayerCharacter variant="standing" glowColor="cyan" size="lg" />
        </div>
      </div>
    </div>
  );
}

// Advanced isometric scene layout
export function IsometricScene() {
  return (
    <div 
      className="relative w-full h-full flex items-center justify-center"
      style={{ perspective: "1200px" }}
    >
      <div
        className="relative w-96 h-96"
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateX(55deg) rotateZ(-45deg) scale(1.2)",
        }}
      >
        {/* Floor Grid */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, row) =>
            [...Array(6)].map((_, col) => (
              <div
                key={`${row}-${col}`}
                className="absolute"
                style={{
                  left: `${col * 16}%`,
                  top: `${row * 16}%`,
                  width: "16%",
                  height: "16%",
                }}
              >
                <GameBlock
                  variant={Math.random() > 0.8 ? "ice" : "stone"}
                  height={Math.random() > 0.9 ? 2 : 1}
                />
              </div>
            ))
          )}
        </div>

        {/* Special Objects */}
        <div className="absolute" style={{ left: "25%", top: "25%", zIndex: 10 }}>
          <AltarBlock isLit />
        </div>

        <div className="absolute" style={{ left: "60%", top: "40%", zIndex: 10 }}>
          <GoldenBlock />
        </div>
      </div>
    </div>
  );
}
