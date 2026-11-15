import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Palette } from '@/constants/theme';

export default function MapComponent({ location }) {
  if (!location) return null;
  return (
    <View style={styles.mapContainer}>
      <Text style={styles.text}>Map preview is available on iOS and Android devices.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mapContainer: {
    height: 180,
    width: '100%',
    borderRadius: 12,
    backgroundColor: Palette.primarySurface,
    borderWidth: 1,
    borderColor: Palette.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    marginBottom: 15,
  },
  text: {
    color: Palette.primaryDark,
    fontWeight: '600',
    textAlign: 'center',
  },
});
