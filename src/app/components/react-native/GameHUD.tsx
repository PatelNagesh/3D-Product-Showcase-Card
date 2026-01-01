import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { Colors, ComponentColors, Shadows } from './colors';

interface GameHUDProps {
  level?: string;
  levelTitle?: string;
  moves: number;
  maxMoves?: number;
  onPause?: () => void;
  style?: ViewStyle;
}

export function GameHUD({
  level,
  levelTitle,
  moves,
  maxMoves,
  onPause,
  style,
}: GameHUDProps) {
  return (
    <View style={[styles.container, style]}>
      {/* Level Info */}
      {level && levelTitle && (
        <View style={styles.levelContainer}>
          <View style={styles.levelIconContainer}>
            <View style={styles.levelIcon} />
          </View>
          <View>
            <Text style={styles.levelTitle}>{levelTitle}</Text>
          </View>
        </View>
      )}

      <View style={styles.rightSection}>
        {/* Moves Counter */}
        <View style={styles.movesContainer}>
          <Icon
            name="navigation"
            size={20}
            color={ComponentColors.gameHUD.iconColor}
          />
          <View style={styles.movesTextContainer}>
            <Text style={styles.movesText}>{moves}</Text>
            {maxMoves && (
              <Text style={styles.movesMaxText}>/{maxMoves}</Text>
            )}
          </View>
        </View>

        {/* Pause Button */}
        <TouchableOpacity
          onPress={onPause}
          style={styles.pauseButton}
          activeOpacity={0.7}
        >
          <Icon name="pause" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 16,
    width: '100%',
  },
  levelContainer: {
    backgroundColor: ComponentColors.gameHUD.background,
    borderWidth: 1,
    borderColor: ComponentColors.gameHUD.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  levelIconContainer: {
    backgroundColor: ComponentColors.gameHUD.iconBg,
    borderRadius: 4,
    padding: 6,
  },
  levelIcon: {
    width: 20,
    height: 20,
    backgroundColor: Colors.gray[500],
    borderRadius: 4,
  },
  levelTitle: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '500',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  movesContainer: {
    backgroundColor: ComponentColors.gameHUD.background,
    borderWidth: 1,
    borderColor: ComponentColors.gameHUD.borderAccent,
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  movesTextContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  movesText: {
    fontSize: 24,
    color: ComponentColors.gameHUD.movesText,
    fontWeight: '600',
  },
  movesMaxText: {
    fontSize: 16,
    color: ComponentColors.gameHUD.movesSubtext,
  },
  pauseButton: {
    backgroundColor: ComponentColors.gameHUD.background,
    borderWidth: 1,
    borderColor: ComponentColors.gameHUD.border,
    borderRadius: 8,
    padding: 12,
    ...Shadows.card,
  },
});

export default GameHUD;
