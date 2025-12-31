/**
 * ORIGINAL GAME ASSETS REFERENCE
 * 
 * This file shows how to import and use the original game screenshot assets
 * provided by the user. These images can be used as reference for styling
 * or as background elements.
 */

// Import original game screenshots
import gameScreen1 from "figma:asset/84146f5acf06c278ba148689ecaec540e6ebb7aa.png";
import gameScreen2 from "figma:asset/a660c2db977ed9aa2ecdff0f72792df1ac822978.png";
import gameScreen3 from "figma:asset/4d11d6a7711e6fef776d3204c254e0aa9f97b2cb.png";

export const GAME_ASSETS = {
  // Original screenshot showing:
  // - Objective panel with "Illuminate the 3 Ancient Runes"
  // - Moves counter showing "12 MOVES"
  // - "FROZEN" status
  // - Player silhouette
  // - Light source intensity bar at 75%
  // - Circular control buttons
  screen1: gameScreen1,

  // Original screenshot showing:
  // - Level indicator "Level 4: Abyssal Gate"
  // - Move counter 12/20 with footprints icon
  // - 3D isometric game board with stone blocks
  // - "Inspect" interaction hint
  // - Bottom controls with zoom buttons
  // - Light energy bar at 75%
  screen2: gameScreen2,

  // Original screenshot showing:
  // - Victory screen with trophy
  // - "TRIAL COMPLETE" title
  // - 3 star rating
  // - Stats: 14 moves used, 85% light remaining
  // - "Ancient Rune Unlocked" notification
  // - Continue and Replay buttons
  screen3: gameScreen3,
};

// Example usage in a component
export function OriginalAssetsDisplay() {
  return (
    <div className="w-full min-h-screen bg-black p-8">
      <h1 className="text-white text-3xl mb-8">Original Game Screenshots</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-4">
          <img 
            src={GAME_ASSETS.screen1} 
            alt="Game Screen 1 - Objective View"
            className="w-full rounded-lg border border-slate-700"
          />
          <div className="text-cyan-400 text-sm">
            <p className="mb-2">Screen 1 Features:</p>
            <ul className="text-gray-400 space-y-1 text-xs">
              <li>• Objective panel</li>
              <li>• Moves counter</li>
              <li>• Status indicator</li>
              <li>• Player silhouette</li>
              <li>• Light intensity bar</li>
              <li>• Circular controls</li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <img 
            src={GAME_ASSETS.screen2} 
            alt="Game Screen 2 - Level View"
            className="w-full rounded-lg border border-slate-700"
          />
          <div className="text-cyan-400 text-sm">
            <p className="mb-2">Screen 2 Features:</p>
            <ul className="text-gray-400 space-y-1 text-xs">
              <li>• Level title display</li>
              <li>• Move counter with limit</li>
              <li>• 3D isometric board</li>
              <li>• Interactive hints</li>
              <li>• Zoom controls</li>
              <li>• Energy bar</li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <img 
            src={GAME_ASSETS.screen3} 
            alt="Game Screen 3 - Victory"
            className="w-full rounded-lg border border-slate-700"
          />
          <div className="text-cyan-400 text-sm">
            <p className="mb-2">Screen 3 Features:</p>
            <ul className="text-gray-400 space-y-1 text-xs">
              <li>• Victory modal</li>
              <li>• Trophy icon</li>
              <li>• Star rating system</li>
              <li>• Performance stats</li>
              <li>• Unlock notification</li>
              <li>• Action buttons</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Usage Examples */}
      <div className="mt-12 bg-slate-900 p-6 rounded-lg">
        <h2 className="text-white text-xl mb-4">How to Use These Assets</h2>
        <div className="space-y-4 text-gray-300 text-sm">
          <div>
            <h3 className="text-cyan-400 mb-2">1. As Background Reference:</h3>
            <pre className="bg-slate-950 p-4 rounded overflow-x-auto">
{`import { GAME_ASSETS } from "./OriginalAssets";

<div 
  style={{
    backgroundImage: \`url(\${GAME_ASSETS.screen1})\`,
    backgroundSize: 'cover',
    opacity: 0.1
  }}
/>`}
            </pre>
          </div>

          <div>
            <h3 className="text-cyan-400 mb-2">2. As Design Reference:</h3>
            <pre className="bg-slate-950 p-4 rounded overflow-x-auto">
{`// Use the original images to match colors, spacing, and styles
// Extract color values, dimensions, and layout patterns
// Recreate UI elements to match the original design`}
            </pre>
          </div>

          <div>
            <h3 className="text-cyan-400 mb-2">3. Direct Display:</h3>
            <pre className="bg-slate-950 p-4 rounded overflow-x-auto">
{`import gameScreen from "figma:asset/84146f5acf06c278ba148689ecaec540e6ebb7aa.png";

<img src={gameScreen} alt="Game reference" />`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
