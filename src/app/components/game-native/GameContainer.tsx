import React, { useState } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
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
import { GameBoard } from './GameBoard';
import { VictoryScreen } from './VictoryScreen';

type GameView = 'level1' | 'level2' | 'victory';

export function GameContainer() {
  const [currentView, setCurrentView] = useState<GameView>('level1');
  const [moves, setMoves] = useState(12);
  const [energy, setEnergy] = useState(75);
  const [showVictory, setShowVictory] = useState(false);

  const renderLevel1 = () => (
    <View style={styles.levelContainer}>
      {/* Top HUD with Objective */}
      <View style={styles.topSection}>
        <ObjectivePanel
          title="Current Objective"
          description="Illuminate the 3 Ancient Runes"
          tip="Direct light at eyes to freeze shadows"
        />
        <GameHUD
          moves={moves}
          onPause={() => console.log('Paused')}
        />
      </View>

      {/* Game Board */}
      <View style={styles.gameBoardContainer}>
        <GameBoard
          statusText="FROZEN"
          backgroundImage="https://images.unsplash.com/photo-1607389758805-987498a709d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZHVuZ2VvbiUyMHN0b25lJTIwdGV4dHVyZXxlbnwxfHx8fDE3NjcxNzIyMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
        />
      </View>

      {/* Bottom Controls */}
      <View style={styles.bottomSection}>
        <EnergyBar
          label="Light Source Intensity"
          percentage={energy}
          icon="lightbulb"
          color="cyan"
        />
        <LightControls
          onToggleLight={() => console.log('Toggle light')}
          onUsePower={() => {
            console.log('Use power');
            setShowVictory(true);
          }}
        />
      </View>
    </View>
  );

  const renderLevel2 = () => (
    <View style={styles.levelContainer}>
      {/* Top HUD */}
      <GameHUD
        level="Level 4"
        levelTitle="Abyssal Gate"
        moves={12}
        maxMoves={20}
        onPause={() => console.log('Paused')}
      />

      {/* Game Board */}
      <View style={styles.gameBoardContainer}>
        <GameBoard
          backgroundImage="https://images.unsplash.com/photo-1607389758805-987498a709d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZHVuZ2VvbiUyMHN0b25lJTIwdGV4dHVyZXxlbnwxfHx8fDE3NjcxNzIyMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
        />
      </View>

      {/* Bottom Controls */}
      <View style={styles.bottomSection}>
        <EnergyBar
          label="Light Energy"
          percentage={energy}
          icon="zap"
          color="blue"
        />
        <ControlButtons
          onZoomIn={() => console.log('Zoom in')}
          onZoomOut={() => console.log('Zoom out')}
          onCenter={() => console.log('Center')}
          onAction={() => setShowVictory(true)}
        />
      </View>
    </View>
  );

  return (
    <LinearGradient
      colors={Gradients.backgroundVertical.colors as unknown as readonly [string, string, ...string[]]}
      start={Gradients.backgroundVertical.start}
      end={Gradients.backgroundVertical.end}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeArea}>
        {/* Game Views */}
        {currentView === 'level1' && renderLevel1()}
        {currentView === 'level2' && renderLevel2()}

        {/* Victory Screen Overlay */}
        <VictoryScreen
          visible={showVictory}
          stars={3}
          movesUsed={14}
          lightRemaining={85}
          unlockMessage="Ancient Rune Unlocked"
          unlockSubtext="Chapter 3: The Sunken Spire"
          onContinue={() => {
            setShowVictory(false);
            setCurrentView('level2');
          }}
          onReplay={() => {
            setShowVictory(false);
            setMoves(12);
            setEnergy(75);
          }}
        />

        {/* View Switcher (for demo) */}
        <View style={styles.viewSwitcher}>
          <TouchableOpacity
            onPress={() => setCurrentView('level1')}
            style={[
              styles.switcherButton,
              currentView === 'level1' && styles.switcherButtonActive,
            ]}
          >
            <Text
              style={[
                styles.switcherButtonText,
                currentView === 'level1' && styles.switcherButtonTextActive,
              ]}
            >
              Level 1
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setCurrentView('level2')}
            style={[
              styles.switcherButton,
              currentView === 'level2' && styles.switcherButtonActive,
            ]}
          >
            <Text
              style={[
                styles.switcherButtonText,
                currentView === 'level2' && styles.switcherButtonTextActive,
              ]}
            >
              Level 2
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setShowVictory(true)}
            style={styles.victoryButton}
          >
            <Text style={styles.victoryButtonText}>Show Victory</Text>
          </TouchableOpacity>
        </View>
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
  levelContainer: {
    flex: 1,
    padding: 24,
    gap: 24,
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 16,
  },
  gameBoardContainer: {
    flex: 1,
  },
  bottomSection: {
    gap: 16,
  },
  viewSwitcher: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  switcherButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: Colors.slate[800],
  },
  switcherButtonActive: {
    backgroundColor: Colors.cyan[600],
  },
  switcherButtonText: {
    fontSize: 14,
    color: Colors.gray[400],
  },
  switcherButtonTextActive: {
    color: Colors.white,
  },
  victoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: Colors.yellow[600],
  },
  victoryButtonText: {
    fontSize: 14,
    color: Colors.white,
  },
});

export default GameContainer;
