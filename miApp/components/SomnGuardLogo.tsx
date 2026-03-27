// components/SomnGuardLogo.tsx
// Requires: npx expo install react-native-svg
import { theme } from '@/constants/theme';
import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

const AnimatedG = Animated.createAnimatedComponent(G);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Props {
  size?: number;
}

export default function SomnGuardLogo({ size = 80 }: Props) {
  const eyeAnim = useRef(new Animated.Value(0)).current;
  const scale = size / 80;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(1800),
        Animated.timing(eyeAnim, {
          toValue: 1,
          duration: 650,
          easing: Easing.inOut(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.delay(1800),
        Animated.timing(eyeAnim, {
          toValue: 0,
          duration: 650,
          easing: Easing.inOut(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [eyeAnim]);

  const translateX = eyeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 16 * scale],
  });

  return (
    <View style={styles.container}>
      {/*
       * ─────────────────────────────────────────────────────────────
       *  ESPACIO PARA TU SVG ANIMADO
       *  Reemplaza el contenido de este <Svg> con tu animación
       *  del ojito/boca que ya tienes. El contenido actual es
       *  un placeholder funcional con la misma animación.
       * ─────────────────────────────────────────────────────────────
       */}
      <Svg
        width={80 * scale}
        height={96 * scale}
        viewBox="0 0 80 96"
        fill="none"
      >
        {/* Escudo */}
        <Path
          d="M40 4 L73 16 L73 48 C73 69 57.5 84 40 92.5 C22.5 84 7 69 7 48 L7 16 Z"
          stroke={theme.colors.accent}
          strokeWidth={2.5}
          fill="rgba(0,200,200,0.04)"
          strokeLinejoin="round"
        />

        {/* Track del toggle */}
        <Rect
          x={18}
          y={33}
          width={44}
          height={19}
          rx={9.5}
          fill="rgba(0,200,200,0.06)"
          stroke={theme.colors.accent}
          strokeWidth={1.5}
        />

        {/* Ojito animado */}
        <AnimatedCircle
          cx={Animated.add(27, translateX as any)}
          cy={42.5}
          r={7}
          fill={theme.colors.accent}
        />

        {/* Boca */}
        <Path
          d="M26 63 Q40 73 54 63"
          stroke={theme.colors.accent}
          strokeWidth={2.2}
          fill="none"
          strokeLinecap="round"
        />
      </Svg>

      <Text style={[styles.brandName, { fontSize: 20 * scale }]}>
        SOMNGUARD
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 10,
  },
  brandName: {
    color: theme.colors.accent,
    fontFamily: undefined,   // ← coloca aquí tu fuente custom (ej: 'Orbitron_800ExtraBold')
    fontWeight: '800',
    letterSpacing: 4,
  },
});