import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { Colors, ComponentColors, Gradients, getBlockGradient } from './colors';

interface GameBlockProps {
  type?: 'floor' | 'wall' | 'pillar' | 'altar' | 'interactive';
  variant?: 'stone' | 'ice' | 'dark';
  height?: number;
  isInteractive?: boolean;
  isHighlighted?: boolean;
  onClick?: () => void;
  style?: ViewStyle;
}

export function GameBlock({
  type = 'floor',
  variant = 'stone',
  height = 1,
  isInteractive = false,
  isHighlighted = false,
  onClick,
  style,
}: GameBlockProps) {
  const highlightOpacity = useRef(new Animated.Value(0.3)).current;
  const hoverOpacity = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(10)).current;

  const topGradient = getBlockGradient(variant, 'top');
  const sideGradient = getBlockGradient(variant, 'side');
  const variantColors = ComponentColors.gameBlock[variant];

  useEffect(() => {
    if (isHighlighted) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(highlightOpacity, {
            toValue: 0.6,
            duration: 750,
            useNativeDriver: true,
          }),
          Animated.timing(highlightOpacity, {
            toValue: 0.3,
            duration: 750,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [isHighlighted, highlightOpacity]);

  useEffect(() => {
    if (isInteractive) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(bounceAnim, {
            toValue: 5,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(bounceAnim, {
            toValue: 10,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [isInteractive, bounceAnim]);

  const blockHeight = 24 + height * 12;

  return (
    <TouchableOpacity
      onPress={onClick}
      disabled={!onClick}
      activeOpacity={isInteractive ? 0.9 : 1}
      style={[styles.container, { width: 48, height: blockHeight }, style]}
    >
      {/* Isometric Block Container */}
      <View style={styles.blockContainer}>
        {/* Top Face */}
        <LinearGradient
          colors={topGradient.colors as unknown as readonly [string, string, ...string[]]}
          start={topGradient.start}
          end={topGradient.end}
          style={[styles.topFace, { borderColor: variantColors.accent }]}
        >
          {isHighlighted && (
            <Animated.View
              style={[
                styles.highlightOverlay,
                { opacity: highlightOpacity },
              ]}
            />
          )}
        </LinearGradient>

        {/* Left Face */}
        <LinearGradient
          colors={sideGradient.colors as unknown as readonly [string, string, ...string[]]}
          start={sideGradient.start}
          end={sideGradient.end}
          style={[
            styles.leftFace,
            { height: height * 12, borderColor: variantColors.accent },
          ]}
        />

        {/* Right Face */}
        <LinearGradient
          colors={sideGradient.colors as unknown as readonly [string, string, ...string[]]}
          start={sideGradient.start}
          end={sideGradient.end}
          style={[
            styles.rightFace,
            { height: height * 12, borderColor: variantColors.accent },
          ]}
        />
      </View>

      {/* Interactive Indicator */}
      {isInteractive && (
        <Animated.View
          style={[
            styles.interactiveIndicator,
            { transform: [{ translateY: bounceAnim }] },
          ]}
        >
          <View style={styles.interactiveTooltip}>
            <Feather name="eye" size={12} color={Colors.cyan[400]} />
            <Text style={styles.interactiveText}>Inspect</Text>
          </View>
        </Animated.View>
      )}
    </TouchableOpacity>
  );
}

interface AltarBlockProps {
  isLit?: boolean;
  style?: ViewStyle;
}

export function AltarBlock({ isLit = false, style }: AltarBlockProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    if (isLit) {
      Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(scaleAnim, {
              toValue: 1.1,
              duration: 1000,
              useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
              toValue: 1,
              duration: 1000,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(opacityAnim, {
              toValue: 1,
              duration: 1000,
              useNativeDriver: true,
            }),
            Animated.timing(opacityAnim, {
              toValue: 0.8,
              duration: 1000,
              useNativeDriver: true,
            }),
          ]),
        ])
      ).start();
    }
  }, [isLit, scaleAnim, opacityAnim]);

  return (
    <View style={[styles.altarContainer, style]}>
      {/* Pedestal */}
      <GameBlock type="pillar" variant="dark" height={3} />
      
      {/* Flame/Light */}
      {isLit && (
        <Animated.View
          style={[
            styles.flameContainer,
            {
              transform: [{ scale: scaleAnim }],
              opacity: opacityAnim,
            },
          ]}
        >
          <LinearGradient
            colors={Gradients.flameOuter.colors as unknown as readonly [string, string, ...string[]]}
            start={Gradients.flameOuter.start}
            end={Gradients.flameOuter.end}
            style={styles.flameOuter}
          />
          <LinearGradient
            colors={Gradients.flameInner.colors as unknown as readonly [string, string, ...string[]]}
            start={Gradients.flameInner.start}
            end={Gradients.flameInner.end}
            style={styles.flameInner}
          />
        </Animated.View>
      )}
    </View>
  );
}

interface GoldenBlockProps {
  icon?: string;
  style?: ViewStyle;
}

export function GoldenBlock({ icon = 'diamond', style }: GoldenBlockProps) {
  const translateYAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const shineOpacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    // Float animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(translateYAnim, {
          toValue: -4,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(translateYAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Rotate animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: 0,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: -1,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: 0,
          duration: 750,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Shine animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(shineOpacity, {
          toValue: 0.6,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(shineOpacity, {
          toValue: 0.3,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [translateYAnim, rotateAnim, shineOpacity]);

  const rotateZ = rotateAnim.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-5deg', '0deg', '5deg'],
  });

  return (
    <Animated.View
      style={[
        styles.goldenContainer,
        {
          transform: [{ translateY: translateYAnim }, { rotateZ }],
        },
        style,
      ]}
    >
      <LinearGradient
        colors={Gradients.golden.colors as unknown as readonly [string, string, ...string[]]}
        start={Gradients.golden.start}
        end={Gradients.golden.end}
        style={styles.goldenDiamond}
      >
        <Animated.View
          style={[styles.goldenShine, { opacity: shineOpacity }]}
        />
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  blockContainer: {
    position: 'relative',
    width: '100%',
    height: '100%',
  },
  topFace: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 24,
    borderWidth: 1,
  },
  leftFace: {
    position: 'absolute',
    left: 0,
    bottom: 0,
    width: 24,
    borderLeftWidth: 1,
    borderBottomWidth: 1,
  },
  rightFace: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 24,
    borderRightWidth: 1,
    borderBottomWidth: 1,
  },
  highlightOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: ComponentColors.gameBlock.highlight,
  },
  interactiveIndicator: {
    position: 'absolute',
    bottom: -24,
    left: '50%',
    marginLeft: -30,
  },
  interactiveTooltip: {
    backgroundColor: ComponentColors.gameBlock.interactive.bg,
    borderWidth: 1,
    borderColor: ComponentColors.gameBlock.interactive.border,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  interactiveText: {
    fontSize: 10,
    color: ComponentColors.gameBlock.interactive.text,
  },
  altarContainer: {
    position: 'relative',
    width: 48,
    height: 96,
  },
  flameContainer: {
    position: 'absolute',
    top: -16,
    left: '50%',
    marginLeft: -16,
    width: 32,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flameOuter: {
    position: 'absolute',
    width: 32,
    height: 48,
    borderRadius: 16,
  },
  flameInner: {
    position: 'absolute',
    width: 24,
    height: 40,
    borderRadius: 12,
  },
  goldenContainer: {
    position: 'relative',
    width: 48,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldenDiamond: {
    width: 32,
    height: 32,
    borderWidth: 2,
    borderColor: ComponentColors.goldenBlock.border,
    transform: [{ rotate: '45deg' }],
    overflow: 'hidden',
  },
  goldenShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: ComponentColors.goldenBlock.shine,
  },
});

export default GameBlock;
