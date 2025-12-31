import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  ViewStyle,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, ComponentColors, Gradients } from './colors';
import { GameBlock, AltarBlock, GoldenBlock } from './GameBlock';
import { PlayerCharacter } from './PlayerCharacter';

interface GameBoardProps {
  backgroundImage?: string;
  statusText?: string;
  style?: ViewStyle;
}

export function GameBoard({
  backgroundImage,
  statusText,
  style,
}: GameBoardProps) {
  const statusOpacity = useRef(new Animated.Value(0)).current;
  const statusTranslateY = useRef(new Animated.Value(-20)).current;

  useEffect(() => {
    if (statusText) {
      Animated.parallel([
        Animated.timing(statusOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(statusTranslateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [statusText, statusOpacity, statusTranslateY]);

  return (
    <View style={[styles.container, style]}>
      {/* Background Image */}
      {backgroundImage && (
        <ImageBackground
          source={{ uri: backgroundImage }}
          style={styles.background}
          imageStyle={styles.backgroundImage}
          blurRadius={2}
        />
      )}
      
      {/* Gradient Overlay */}
      <LinearGradient
        colors={Gradients.backgroundDark.colors as unknown as readonly [string, string, ...string[]]}
        start={Gradients.backgroundDark.start}
        end={Gradients.backgroundDark.end}
        style={styles.gradientOverlay}
      />

      {/* Game Scene */}
      <View style={styles.gameScene}>
        {/* Status Text */}
        {statusText && (
          <Animated.Text
            style={[
              styles.statusText,
              {
                opacity: statusOpacity,
                transform: [{ translateY: statusTranslateY }],
              },
            ]}
          >
            {statusText}
          </Animated.Text>
        )}

        {/* Isometric Game Grid */}
        <View style={styles.gridContainer}>
          <View style={styles.isometricGrid}>
            {/* Sample Grid Layout - 4x4 */}
            <View style={styles.gridRow}>
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
            </View>
            <View style={styles.gridRow}>
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="wall" variant="ice" height={2} />
              <GameBlock type="floor" variant="ice" isInteractive />
              <GameBlock type="floor" variant="ice" />
            </View>
            <View style={styles.gridRow}>
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" isHighlighted />
              <GameBlock type="floor" variant="ice" />
            </View>
            <View style={styles.gridRow}>
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
              <GameBlock type="floor" variant="ice" />
            </View>
          </View>
        </View>

        {/* Player */}
        <View style={styles.playerContainer}>
          <PlayerCharacter variant="standing" glowColor="cyan" size="lg" />
        </View>
      </View>
    </View>
  );
}

interface IsometricSceneProps {
  style?: ViewStyle;
}

export function IsometricScene({ style }: IsometricSceneProps) {
  return (
    <View style={[styles.isometricSceneContainer, style]}>
      <View style={styles.isometricSceneGrid}>
        {/* Floor Grid - 6x6 */}
        {[...Array(6)].map((_, row) => (
          <View key={`row-${row}`} style={styles.sceneGridRow}>
            {[...Array(6)].map((_, col) => (
              <View
                key={`cell-${row}-${col}`}
                style={styles.sceneGridCell}
              >
                <GameBlock
                  variant={Math.random() > 0.8 ? 'ice' : 'stone'}
                  height={Math.random() > 0.9 ? 2 : 1}
                />
              </View>
            ))}
          </View>
        ))}

        {/* Special Objects */}
        <View style={[styles.specialObject, { left: '25%', top: '25%' }]}>
          <AltarBlock isLit />
        </View>

        <View style={[styles.specialObject, { left: '60%', top: '40%' }]}>
          <GoldenBlock />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  background: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.2,
  },
  backgroundImage: {
    resizeMode: 'cover',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gameScene: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
    zIndex: 10,
  },
  statusText: {
    color: ComponentColors.gameBoard.statusText,
    fontSize: 12,
    letterSpacing: 4,
    textTransform: 'uppercase',
  },
  gridContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  isometricGrid: {
    transform: [
      { rotateX: '60deg' },
      { rotateZ: '45deg' },
    ],
    gap: 4,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 4,
  },
  playerContainer: {
    position: 'absolute',
    bottom: 80,
  },
  isometricSceneContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  isometricSceneGrid: {
    width: 384,
    height: 384,
    transform: [
      { rotateX: '55deg' },
      { rotateZ: '-45deg' },
      { scale: 1.2 },
    ],
    position: 'relative',
  },
  sceneGridRow: {
    flexDirection: 'row',
  },
  sceneGridCell: {
    width: '16.66%',
    height: '16.66%',
  },
  specialObject: {
    position: 'absolute',
    zIndex: 10,
  },
});

export default GameBoard;
