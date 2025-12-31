import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Ellipse, Path } from 'react-native-svg';
import { Colors, ComponentColors, Gradients, Shadows, getPlayerGlowColor } from './colors';

interface PlayerCharacterProps {
  variant?: 'standing' | 'frozen';
  glowColor?: 'cyan' | 'blue' | 'purple';
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

const sizeMap = {
  sm: { width: 48, height: 80 },
  md: { width: 64, height: 112 },
  lg: { width: 80, height: 144 },
};

export function PlayerCharacter({
  variant = 'standing',
  glowColor = 'cyan',
  size = 'md',
  style,
}: PlayerCharacterProps) {
  const dimensions = sizeMap[size];
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowOpacityAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    if (variant === 'frozen') {
      // Scale animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 0.98,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();

      // Glow opacity animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowOpacityAnim, {
            toValue: 0.6,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(glowOpacityAnim, {
            toValue: 0.3,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [variant, scaleAnim, glowOpacityAnim]);

  const getShadowStyle = () => {
    switch (glowColor) {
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
    <Animated.View
      style={[
        styles.container,
        { width: dimensions.width, height: dimensions.height },
        { transform: [{ scale: scaleAnim }] },
        getShadowStyle(),
        style,
      ]}
    >
      {/* Player Silhouette */}
      <Svg
        width={dimensions.width}
        height={dimensions.height}
        viewBox="0 0 100 200"
      >
        {/* Head */}
        <Ellipse
          cx="50"
          cy="30"
          rx="18"
          ry="20"
          fill={ComponentColors.playerCharacter.body}
        />
        
        {/* Body */}
        <Path
          d="M 50 50 L 40 90 L 40 140 L 45 180 L 45 200 L 55 200 L 55 180 L 60 140 L 60 90 Z"
          fill={ComponentColors.playerCharacter.body}
        />
        
        {/* Left Arm */}
        <Path
          d="M 40 60 L 25 80 L 20 100 L 30 95 L 40 85"
          fill={ComponentColors.playerCharacter.body}
        />
        
        {/* Right Arm */}
        <Path
          d="M 60 60 L 75 80 L 80 100 L 70 95 L 60 85"
          fill={ComponentColors.playerCharacter.body}
        />
      </Svg>

      {/* Glow Effect for Frozen Variant */}
      {variant === 'frozen' && (
        <Animated.View
          style={[
            styles.glowEffect,
            {
              backgroundColor: getPlayerGlowColor(glowColor),
              opacity: glowOpacityAnim,
            },
          ]}
        />
      )}
    </Animated.View>
  );
}

interface PlayerCharacter3DProps {
  style?: ViewStyle;
}

export function PlayerCharacter3D({ style }: PlayerCharacter3DProps) {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: -1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [rotateAnim]);

  const rotateY = rotateAnim.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-5deg', '0deg', '5deg'],
  });

  return (
    <Animated.View
      style={[
        styles.player3DContainer,
        { transform: [{ rotateY }] },
        style,
      ]}
    >
      {/* Head */}
      <LinearGradient
        colors={Gradients.playerBody.colors as unknown as readonly [string, string, ...string[]]}
        style={styles.player3DHead}
      />
      
      {/* Body */}
      <LinearGradient
        colors={Gradients.playerBody.colors as unknown as readonly [string, string, ...string[]]}
        style={styles.player3DBody}
      />
      
      {/* Legs */}
      <View style={styles.player3DLegs}>
        <LinearGradient
          colors={Gradients.playerLegs.colors as unknown as readonly [string, string, ...string[]]}
          style={styles.player3DLeg}
        />
        <LinearGradient
          colors={Gradients.playerLegs.colors as unknown as readonly [string, string, ...string[]]}
          style={styles.player3DLeg}
        />
      </View>

      {/* Shadow */}
      <View style={styles.player3DShadow} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  glowEffect: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 100,
  },
  player3DContainer: {
    width: 80,
    height: 128,
    alignItems: 'center',
  },
  player3DHead: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.slate[600],
  },
  player3DBody: {
    width: 48,
    height: 64,
    borderRadius: 8,
    marginTop: -4,
    borderWidth: 1,
    borderColor: Colors.slate[700],
  },
  player3DLegs: {
    flexDirection: 'row',
    gap: 4,
    marginTop: -4,
  },
  player3DLeg: {
    width: 20,
    height: 32,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderWidth: 1,
    borderColor: Colors.slate[700],
  },
  player3DShadow: {
    position: 'absolute',
    bottom: -8,
    width: 48,
    height: 8,
    backgroundColor: ComponentColors.playerCharacter.shadow,
    borderRadius: 24,
  },
});

export default PlayerCharacter;
