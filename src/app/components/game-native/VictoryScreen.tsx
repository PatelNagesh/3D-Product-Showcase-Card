import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { Colors, ComponentColors, Gradients, Shadows } from './colors';

interface VictoryScreenProps {
  visible?: boolean;
  title?: string;
  subtitle?: string;
  stars: number;
  movesUsed: number;
  lightRemaining: number;
  unlockMessage?: string;
  unlockSubtext?: string;
  onContinue?: () => void;
  onReplay?: () => void;
  style?: ViewStyle;
}

export function VictoryScreen({
  visible = true,
  title = 'TRIAL COMPLETE',
  subtitle = 'THE DARKNESS RECEDES',
  stars,
  movesUsed,
  lightRemaining,
  unlockMessage,
  unlockSubtext,
  onContinue,
  onReplay,
  style,
}: VictoryScreenProps) {
  const renderContent = () => (
    <View style={[styles.overlay, style]}>
      <View style={styles.content}>
        {/* Trophy and Title */}
        <View style={styles.titleSection}>
          <LinearGradient
            colors={Gradients.trophy.colors as unknown as readonly [string, string, ...string[]]}
            start={Gradients.trophy.start}
            end={Gradients.trophy.end}
            style={styles.trophyContainer}
          >
            <Feather
              name="award"
              size={48}
              color={ComponentColors.victoryScreen.trophy.icon}
            />
          </LinearGradient>

          <View style={styles.titleTextContainer}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>

          {/* Stars */}
          <View style={styles.starsContainer}>
            {[...Array(3)].map((_, i) => (
              <Feather
                key={i}
                name="star"
                size={48}
                color={
                  i < stars
                    ? ComponentColors.victoryScreen.star.filled
                    : ComponentColors.victoryScreen.star.empty
                }
                style={i < stars ? styles.starFilled : undefined}
              />
            ))}
          </View>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          {/* Moves Used */}
          <View style={styles.statCard}>
            <Feather
              name="navigation"
              size={32}
              color={ComponentColors.victoryScreen.statCard.movesIcon}
            />
            <Text style={styles.statValue}>{movesUsed}</Text>
            <Text style={styles.statLabel}>MOVES USED</Text>
          </View>

          {/* Light Remaining */}
          <View style={styles.statCard}>
            <Feather
              name="sun"
              size={32}
              color={ComponentColors.victoryScreen.statCard.lightIcon}
            />
            <Text style={[styles.statValue, styles.statValueAccent]}>
              {lightRemaining}%
            </Text>
            <Text style={styles.statLabel}>LIGHT REMAINING</Text>
          </View>
        </View>

        {/* Unlock Notification */}
        {unlockMessage && (
          <LinearGradient
            colors={Gradients.unlockNotification.colors as unknown as readonly [string, string, ...string[]]}
            start={Gradients.unlockNotification.start}
            end={Gradients.unlockNotification.end}
            style={styles.unlockContainer}
          >
            <View style={styles.unlockIconContainer}>
              <Feather
                name="lock"
                size={20}
                color={ComponentColors.victoryScreen.unlock.iconColor}
              />
            </View>
            <View style={styles.unlockTextContainer}>
              <Text style={styles.unlockMessage}>{unlockMessage}</Text>
              {unlockSubtext && (
                <Text style={styles.unlockSubtext}>{unlockSubtext}</Text>
              )}
            </View>
            <Feather
              name="chevron-right"
              size={20}
              color={ComponentColors.victoryScreen.unlock.arrow}
            />
          </LinearGradient>
        )}

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            onPress={onContinue}
            style={styles.continueButton}
            activeOpacity={0.8}
          >
            <Text style={styles.continueButtonText}>CONTINUE</Text>
            <Feather name="chevron-right" size={20} color={Colors.black} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onReplay}
            style={styles.replayButton}
            activeOpacity={0.7}
          >
            <Feather
              name="rotate-ccw"
              size={16}
              color={ComponentColors.victoryScreen.replayButton.text}
            />
            <Text style={styles.replayButtonText}>REPLAY LEVEL</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      {renderContent()}
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: ComponentColors.victoryScreen.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  content: {
    width: '100%',
    maxWidth: 400,
    gap: 24,
  },
  titleSection: {
    alignItems: 'center',
    gap: 16,
  },
  trophyContainer: {
    padding: 24,
    borderRadius: 16,
    ...Shadows.trophy,
  },
  titleTextContainer: {
    alignItems: 'center',
    gap: 8,
  },
  title: {
    color: ComponentColors.victoryScreen.title,
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  subtitle: {
    color: ComponentColors.victoryScreen.subtitle,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 3,
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  starFilled: {
    ...Shadows.yellowGlow,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: ComponentColors.victoryScreen.statCard.background,
    borderWidth: 1,
    borderColor: ComponentColors.victoryScreen.statCard.border,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    gap: 12,
  },
  statValue: {
    fontSize: 36,
    color: ComponentColors.victoryScreen.statCard.value,
    fontWeight: 'bold',
  },
  statValueAccent: {
    color: ComponentColors.victoryScreen.statCard.valueAccent,
  },
  statLabel: {
    fontSize: 10,
    color: ComponentColors.victoryScreen.statCard.label,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  unlockContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: ComponentColors.victoryScreen.unlock.border,
    borderRadius: 16,
    padding: 16,
    gap: 16,
  },
  unlockIconContainer: {
    backgroundColor: ComponentColors.victoryScreen.unlock.iconBg,
    borderWidth: 1,
    borderColor: ComponentColors.victoryScreen.unlock.iconBorder,
    borderRadius: 24,
    padding: 8,
  },
  unlockTextContainer: {
    flex: 1,
  },
  unlockMessage: {
    color: ComponentColors.victoryScreen.unlock.text,
    fontSize: 16,
    fontWeight: '500',
  },
  unlockSubtext: {
    color: ComponentColors.victoryScreen.unlock.subtext,
    fontSize: 14,
  },
  buttonsContainer: {
    gap: 12,
  },
  continueButton: {
    backgroundColor: ComponentColors.victoryScreen.continueButton.background,
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...Shadows.actionButton,
  },
  continueButtonText: {
    color: ComponentColors.victoryScreen.continueButton.text,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 1,
  },
  replayButton: {
    backgroundColor: ComponentColors.victoryScreen.replayButton.background,
    borderWidth: 1,
    borderColor: ComponentColors.victoryScreen.replayButton.border,
    borderRadius: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  replayButtonText: {
    color: ComponentColors.victoryScreen.replayButton.text,
    fontSize: 14,
    letterSpacing: 1,
  },
});

export default VictoryScreen;
