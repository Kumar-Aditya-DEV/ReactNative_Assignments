import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';

const { width, height } = Dimensions.get('window');

interface SplashScreenViewProps {
  onFinish: () => void;
}

export default function SplashScreenView({ onFinish }: SplashScreenViewProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Animation values
  const logoScale = useRef(new Animated.Value(0.3)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const screenOpacity = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Pulse loop for logo glow
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    );

    // Entrance sequence
    Animated.sequence([
      // Logo pops in
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 5,
          tension: 60,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
      // App name fades in
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 400,
        delay: 100,
        useNativeDriver: true,
      }),
      // Tagline fades in
      Animated.timing(taglineOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => {
      pulse.start();
      // Hold for 1.4 s then fade out
      setTimeout(() => {
        pulse.stop();
        Animated.timing(screenOpacity, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }).start(() => onFinish());
      }, 1400);
    });
  }, []);

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor: isDark ? '#0A1628' : '#E6F4FE', opacity: screenOpacity },
      ]}
    >
      {/* Background gradient rings */}
      <View style={[styles.ring, styles.ring1, { borderColor: isDark ? '#1E4A8A33' : '#1976D233' }]} />
      <View style={[styles.ring, styles.ring2, { borderColor: isDark ? '#1E4A8A22' : '#1976D222' }]} />

      {/* Logo */}
      <Animated.View
        style={{
          opacity: logoOpacity,
          transform: [{ scale: Animated.multiply(logoScale, pulseAnim) }],
        }}
      >
        <View style={[styles.logoWrapper, { backgroundColor: isDark ? '#1E3A5F' : '#FFFFFF' }]}>
          <Image
            source={require('../assets/images/splash-icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      </Animated.View>

      {/* App Name */}
      <Animated.Text
        style={[
          styles.appName,
          { opacity: textOpacity, color: isDark ? '#E8F4FF' : '#0D3B6E' },
        ]}
      >
        Smart Field Survey
      </Animated.Text>

      {/* Tagline */}
      <Animated.Text
        style={[
          styles.tagline,
          { opacity: taglineOpacity, color: isDark ? '#7EB5D4' : '#1976D2' },
        ]}
      >
        Survey smarter. Decide faster.
      </Animated.Text>

      {/* Loading dots */}
      <Animated.View style={[styles.dotsRow, { opacity: taglineOpacity }]}>
        <LoadingDot delay={0} isDark={isDark} />
        <LoadingDot delay={200} isDark={isDark} />
        <LoadingDot delay={400} isDark={isDark} />
      </Animated.View>
    </Animated.View>
  );
}

function LoadingDot({ delay, isDark }: { delay: number; isDark: boolean }) {
  const anim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(anim, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0.3, duration: 400, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.dot,
        { backgroundColor: isDark ? '#7EB5D4' : '#1976D2', opacity: anim },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
  },
  ring: {
    position: 'absolute',
    borderRadius: 9999,
    borderWidth: 1,
  },
  ring1: {
    width: width * 0.75,
    height: width * 0.75,
  },
  ring2: {
    width: width * 1.1,
    height: width * 1.1,
  },
  logoWrapper: {
    width: 120,
    height: 120,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1976D2',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 12,
  },
  logo: {
    width: 80,
    height: 80,
  },
  appName: {
    marginTop: 28,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  tagline: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    marginTop: 48,
    gap: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
