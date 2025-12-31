import React from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors, ComponentColors, Shadows } from './colors';

interface ControlButtonsProps {
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onCenter?: () => void;
  onAction?: () => void;
  style?: ViewStyle;
}

export function ControlButtons({
  onZoomIn,
  onZoomOut,
  onCenter,
  onAction,
  style,
}: ControlButtonsProps) {
  return (
    <View style={[styles.container, style]}>
      {/* Left Side Controls */}
      <View style={styles.leftControls}>
        <TouchableOpacity
          onPress={onZoomIn}
          style={styles.controlButton}
          activeOpacity={0.7}
        >
          <Feather name="plus" size={24} color={ComponentColors.controlButtons.iconColor} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onZoomOut}
          style={styles.controlButton}
          activeOpacity={0.7}
        >
          <Feather name="minus" size={24} color={ComponentColors.controlButtons.iconColor} />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onCenter}
          style={styles.controlButton}
          activeOpacity={0.7}
        >
          <Feather name="target" size={24} color={ComponentColors.controlButtons.iconColor} />
        </TouchableOpacity>
      </View>

      {/* Right Side Action Button */}
      <TouchableOpacity
        onPress={onAction}
        style={styles.actionButton}
        activeOpacity={0.8}
      >
        <Feather name="hand" size={32} color={Colors.white} />
      </TouchableOpacity>
    </View>
  );
}

interface LightControlsProps {
  onToggleLight?: () => void;
  onUsePower?: () => void;
  style?: ViewStyle;
}

export function LightControls({
  onToggleLight,
  onUsePower,
  style,
}: LightControlsProps) {
  return (
    <View style={[styles.lightControlsContainer, style]}>
      {/* Light Toggle */}
      <TouchableOpacity
        onPress={onToggleLight}
        style={styles.lightToggleButton}
        activeOpacity={0.7}
      >
        <View style={styles.lightToggleInner} />
      </TouchableOpacity>

      {/* Special Power */}
      <TouchableOpacity
        onPress={onUsePower}
        style={styles.powerButton}
        activeOpacity={0.7}
      >
        <Feather
          name="star"
          size={40}
          color={ComponentColors.lightControls.powerIcon}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    gap: 16,
  },
  leftControls: {
    flexDirection: 'column',
    gap: 8,
  },
  controlButton: {
    backgroundColor: ComponentColors.controlButtons.background,
    borderWidth: 1,
    borderColor: ComponentColors.controlButtons.border,
    borderRadius: 8,
    padding: 12,
  },
  actionButton: {
    backgroundColor: ComponentColors.controlButtons.actionBg,
    borderWidth: 1,
    borderColor: ComponentColors.controlButtons.actionBorder,
    borderRadius: 16,
    padding: 20,
    ...Shadows.actionButton,
  },
  lightControlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
  },
  lightToggleButton: {
    width: 128,
    height: 128,
    backgroundColor: ComponentColors.lightControls.toggleBg,
    borderWidth: 2,
    borderColor: ComponentColors.lightControls.toggleBorder,
    borderRadius: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightToggleInner: {
    width: 64,
    height: 64,
    backgroundColor: ComponentColors.lightControls.toggleInner,
    borderRadius: 32,
  },
  powerButton: {
    width: 128,
    height: 128,
    backgroundColor: ComponentColors.lightControls.powerBg,
    borderWidth: 2,
    borderColor: ComponentColors.lightControls.powerBorder,
    borderRadius: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ControlButtons;
