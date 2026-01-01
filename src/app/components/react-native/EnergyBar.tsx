import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { Colors, ComponentColors, Shadows, getEnergyBarColors } from './colors';

interface EnergyBarProps {
  label: string;
  percentage: number;
  icon?: 'zap' | 'lightbulb';
  color?: 'cyan' | 'blue' | 'purple';
  style?: ViewStyle;
}

export function EnergyBar({
  label,
  percentage,
  icon = 'zap',
  color = 'cyan',
  style,
}: EnergyBarProps) {
  const colors = getEnergyBarColors(color);
  const iconName = icon === 'zap' ? 'zap' : 'sun';

  const getShadowStyle = () => {
    switch (color) {
      case 'cyan':
        return Shadows.cyanGlow;
      case 'blue':
        return Shadows.blueGlow;
      case 'purple':
        return Shadows.purpleGlow;
      default:
        return Shadows.cyanGlow;
    }
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.header}>
        <View style={styles.labelContainer}>
          <Icon name={iconName} size={16} color={colors.label} />
          <Text style={[styles.label, { color: colors.label }]}>
            {label.toUpperCase()}
          </Text>
        </View>
        <Text style={styles.percentage}>{percentage}%</Text>
      </View>
      <View style={styles.barContainer}>
        <View
          style={[
            styles.barFill,
            {
              width: `${percentage}%`,
              backgroundColor: colors.fill,
            },
            getShadowStyle(),
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontSize: 12,
    letterSpacing: 1,
    fontWeight: '500',
  },
  percentage: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  barContainer: {
    height: 8,
    backgroundColor: ComponentColors.energyBar.background,
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    borderRadius: 4,
  },
});

export default EnergyBar;
