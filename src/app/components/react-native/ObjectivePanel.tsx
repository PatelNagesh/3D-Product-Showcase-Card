import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { Colors, ComponentColors } from './colors';

interface ObjectivePanelProps {
  title: string;
  description: string;
  tip?: string;
  style?: ViewStyle;
}

export function ObjectivePanel({
  title,
  description,
  tip,
  style,
}: ObjectivePanelProps) {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Icon
            name="target"
            size={16}
            color={ComponentColors.objectivePanel.iconColor}
          />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.label}>Current Objective</Text>
          <Text style={styles.description}>{description}</Text>
          {tip && (
            <Text style={styles.tip}>Tip: {tip}</Text>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: ComponentColors.objectivePanel.background,
    borderWidth: 1,
    borderColor: ComponentColors.objectivePanel.border,
    borderRadius: 8,
    padding: 16,
    maxWidth: 280,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  iconContainer: {
    backgroundColor: ComponentColors.objectivePanel.iconBg,
    borderWidth: 1,
    borderColor: ComponentColors.objectivePanel.iconBorder,
    borderRadius: 24,
    padding: 8,
  },
  textContainer: {
    flex: 1,
    gap: 4,
  },
  label: {
    fontSize: 10,
    color: ComponentColors.objectivePanel.label,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  description: {
    fontSize: 16,
    color: ComponentColors.objectivePanel.title,
    fontWeight: '500',
  },
  tip: {
    fontSize: 14,
    color: ComponentColors.objectivePanel.tip,
    fontStyle: 'italic',
  },
});

export default ObjectivePanel;
