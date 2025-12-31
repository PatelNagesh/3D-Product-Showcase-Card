import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Gradients } from './colors';
import { GameHUD } from './GameHUD';
import { ObjectivePanel } from './ObjectivePanel';
import { EnergyBar } from './EnergyBar';
import { ControlButtons, LightControls } from './ControlButtons';
import { VictoryScreen } from './VictoryScreen';
import { PlayerCharacter, PlayerCharacter3D } from './PlayerCharacter';
import { GameBlock, AltarBlock, GoldenBlock } from './GameBlock';

/**
 * GAME UI COMPONENTS SHOWCASE
 * 
 * This component demonstrates all available game UI components.
 * Use this as a reference for implementing components in your game.
 */

export function ComponentShowcase() {
  const [showVictory, setShowVictory] = useState(false);

  return (
    <LinearGradient
      colors={[Colors.slate[950], Colors.black] as readonly [string, string, ...string[]]}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Game UI Components Library</Text>
          <Text style={styles.subtitle}>React Native Edition</Text>

          {/* Section: Game HUD */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>1. Game HUD (Top Bar)</Text>
            <View style={styles.sectionContent}>
              <GameHUD
                level="Level 4"
                levelTitle="Abyssal Gate"
                moves={12}
                maxMoves={20}
                onPause={() => console.log('Game Paused')}
              />
            </View>
          </View>

          {/* Section: Objective Panel */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>2. Objective Panel</Text>
            <View style={styles.sectionContent}>
              <ObjectivePanel
                title="Current Objective"
                description="Illuminate the 3 Ancient Runes"
                tip="Direct light at eyes to freeze shadows"
              />
            </View>
          </View>

          {/* Section: Energy Bar */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>3. Energy/Progress Bars</Text>
            <View style={[styles.sectionContent, styles.verticalGap]}>
              <EnergyBar
                label="Light Source Intensity"
                percentage={75}
                icon="lightbulb"
                color="cyan"
              />
              <EnergyBar
                label="Light Energy"
                percentage={85}
                icon="zap"
                color="blue"
              />
              <EnergyBar
                label="Power Level"
                percentage={50}
                icon="zap"
                color="purple"
              />
            </View>
          </View>

          {/* Section: Control Buttons */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>4. Control Buttons</Text>
            <View style={styles.sectionContent}>
              <Text style={styles.componentLabel}>Style 1: Zoom & Action Controls</Text>
              <ControlButtons
                onZoomIn={() => console.log('Zoom in')}
                onZoomOut={() => console.log('Zoom out')}
                onCenter={() => console.log('Center')}
                onAction={() => console.log('Action')}
              />
            </View>
            <View style={[styles.sectionContent, { marginTop: 16 }]}>
              <Text style={styles.componentLabel}>Style 2: Light Controls</Text>
              <LightControls
                onToggleLight={() => console.log('Toggle light')}
                onUsePower={() => console.log('Use power')}
              />
            </View>
          </View>

          {/* Section: Player Characters */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>5. Player Characters</Text>
            <View style={styles.characterRow}>
              <View style={styles.characterItem}>
                <PlayerCharacter variant="standing" size="sm" glowColor="cyan" />
                <Text style={styles.characterLabel}>Small</Text>
              </View>
              <View style={styles.characterItem}>
                <PlayerCharacter variant="frozen" size="md" glowColor="blue" />
                <Text style={styles.characterLabel}>Medium (Frozen)</Text>
              </View>
              <View style={styles.characterItem}>
                <PlayerCharacter variant="standing" size="lg" glowColor="purple" />
                <Text style={styles.characterLabel}>Large</Text>
              </View>
              <View style={styles.characterItem}>
                <PlayerCharacter3D />
                <Text style={styles.characterLabel}>3D Style</Text>
              </View>
            </View>
          </View>

          {/* Section: Game Blocks */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>6. Game Blocks (Isometric)</Text>
            <View style={styles.blockRow}>
              <View style={styles.blockItem}>
                <GameBlock type="floor" variant="stone" />
                <Text style={styles.blockLabel}>Stone Floor</Text>
              </View>
              <View style={styles.blockItem}>
                <GameBlock type="wall" variant="ice" height={2} />
                <Text style={styles.blockLabel}>Ice Wall</Text>
              </View>
              <View style={styles.blockItem}>
                <GameBlock type="floor" variant="dark" isHighlighted />
                <Text style={styles.blockLabel}>Highlighted</Text>
              </View>
            </View>
            <View style={[styles.blockRow, { marginTop: 24 }]}>
              <View style={styles.blockItem}>
                <GameBlock type="floor" variant="ice" isInteractive />
                <Text style={styles.blockLabel}>Interactive</Text>
              </View>
              <View style={styles.blockItem}>
                <AltarBlock isLit />
                <Text style={styles.blockLabel}>Lit Altar</Text>
              </View>
              <View style={styles.blockItem}>
                <GoldenBlock />
                <Text style={styles.blockLabel}>Golden Item</Text>
              </View>
            </View>
          </View>

          {/* Section: Victory Screen */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>7. Victory Screen</Text>
            <View style={styles.sectionContent}>
              <TouchableOpacity
                onPress={() => setShowVictory(true)}
                style={styles.showVictoryButton}
              >
                <Text style={styles.showVictoryButtonText}>
                  Show Victory Screen
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Component Summary */}
          <View style={[styles.section, styles.summarySection]}>
            <Text style={styles.sectionTitle}>Available Components Summary</Text>
            <View style={styles.summaryContent}>
              {[
                { name: 'GameHUD', desc: 'Top bar with level info, moves counter, pause button' },
                { name: 'ObjectivePanel', desc: 'Mission objectives with icon and tips' },
                { name: 'EnergyBar', desc: 'Progress/energy bars with customizable colors' },
                { name: 'ControlButtons', desc: 'Zoom and action controls' },
                { name: 'LightControls', desc: 'Circular control buttons' },
                { name: 'VictoryScreen', desc: 'Full screen victory modal with stats' },
                { name: 'PlayerCharacter', desc: '2D and 3D player silhouettes' },
                { name: 'GameBlock', desc: 'Isometric game tiles (floor, wall, pillar)' },
                { name: 'AltarBlock', desc: 'Special altar with animated flame' },
                { name: 'GoldenBlock', desc: 'Collectible item with animation' },
                { name: 'GameBoard', desc: 'Complete game scene container' },
                { name: 'IsometricScene', desc: 'Advanced isometric grid layout' },
              ].map((item, index) => (
                <View key={index} style={styles.summaryItem}>
                  <Text style={styles.summaryCheck}>✓</Text>
                  <View style={styles.summaryTextContainer}>
                    <Text style={styles.summaryName}>{item.name}</Text>
                    <Text style={styles.summaryDesc}>{item.desc}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Bottom padding */}
          <View style={{ height: 100 }} />
        </ScrollView>

        {/* Victory Screen Modal */}
        <VictoryScreen
          visible={showVictory}
          stars={3}
          movesUsed={14}
          lightRemaining={85}
          unlockMessage="Ancient Rune Unlocked"
          unlockSubtext="Chapter 3: The Sunken Spire"
          onContinue={() => setShowVictory(false)}
          onReplay={() => setShowVictory(false)}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.cyan[400],
    marginBottom: 32,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    color: Colors.cyan[400],
    marginBottom: 16,
  },
  sectionContent: {
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    borderRadius: 12,
    padding: 16,
  },
  verticalGap: {
    gap: 16,
  },
  componentLabel: {
    color: Colors.white,
    fontSize: 14,
    marginBottom: 16,
  },
  characterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    borderRadius: 12,
    padding: 24,
    gap: 16,
  },
  characterItem: {
    alignItems: 'center',
    gap: 8,
  },
  characterLabel: {
    fontSize: 12,
    color: Colors.gray[400],
  },
  blockRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    borderRadius: 12,
    padding: 24,
    gap: 24,
  },
  blockItem: {
    alignItems: 'center',
    gap: 8,
  },
  blockLabel: {
    fontSize: 12,
    color: Colors.gray[400],
    marginTop: 16,
  },
  showVictoryButton: {
    backgroundColor: Colors.yellow[600],
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  showVictoryButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  summarySection: {
    borderTopWidth: 1,
    borderTopColor: Colors.slate[700],
    paddingTop: 32,
  },
  summaryContent: {
    backgroundColor: Colors.slate[900],
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  summaryCheck: {
    color: Colors.cyan[400],
    fontSize: 14,
  },
  summaryTextContainer: {
    flex: 1,
  },
  summaryName: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  summaryDesc: {
    color: Colors.gray[400],
    fontSize: 12,
    marginTop: 2,
  },
});

export default ComponentShowcase;
