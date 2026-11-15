import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Alert, ActivityIndicator, SafeAreaView } from 'react-native';
import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';
import MapComponent from '../../components/MapComponent';
import { useSurvey } from '../context/SurveyContext';
import { Palette, CardShadow } from '@/constants/theme';

export default function LocationScreen() {
  const router = useRouter();
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const { setCurrentLocation } = useSurvey();

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        setLoading(false);
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);
      setCurrentLocation(loc);
    } catch (_error) {
      setErrorMsg('Failed to fetch location. Make sure GPS is enabled.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    if (location) {
      const locationString = `Lat: ${location.coords.latitude}, Lon: ${location.coords.longitude}`;
      await Clipboard.setStringAsync(locationString);
      Alert.alert('Success', 'Location copied to clipboard!');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Current Location</Text>

        {loading ? (
          <ActivityIndicator size="large" color={Palette.primary} style={styles.loader} />
        ) : errorMsg ? (
          <View style={styles.card}>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </View>
        ) : location ? (
          <View style={styles.card}>
            <MapComponent location={location} />
            <View style={styles.row}>
              <Text style={styles.label}>Latitude</Text>
              <Text style={styles.value}>{location.coords.latitude.toFixed(6)}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Longitude</Text>
              <Text style={styles.value}>{location.coords.longitude.toFixed(6)}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Accuracy</Text>
              <Text style={styles.value}>{location.coords.accuracy.toFixed(2)} meters</Text>
            </View>

            <Pressable style={[styles.button, styles.copyButton, { marginTop: 20 }]} onPress={copyToClipboard}>
              <Text style={styles.buttonText}>Copy to Clipboard</Text>
            </Pressable>

            <Pressable style={[styles.button, { marginTop: 10, backgroundColor: Palette.text }]} onPress={() => router.back()}>
              <Text style={styles.buttonText}>Save & Return</Text>
            </Pressable>
          </View>
        ) : (
          <Text style={styles.text}>Location not available</Text>
        )}

        <View style={styles.buttonContainer}>
          <Pressable style={styles.button} onPress={getLocation}>
            <Text style={styles.buttonText}>Refresh Location</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.background,
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 24,
    color: Palette.text,
  },
  loader: {
    marginVertical: 40,
  },
  card: {
    backgroundColor: Palette.surface,
    width: '100%',
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Palette.border,
    marginBottom: 24,
    ...CardShadow,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: Palette.textSecondary,
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: Palette.text,
  },
  errorText: {
    color: Palette.danger,
    fontSize: 15,
    textAlign: 'center',
  },
  text: {
    fontSize: 15,
    color: Palette.textMuted,
    marginBottom: 24,
  },
  buttonContainer: {
    width: '100%',
    gap: 15,
  },
  button: {
    backgroundColor: Palette.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
  },
  copyButton: {
    backgroundColor: Palette.success,
  },
  disabledButton: {
    backgroundColor: Palette.primaryLight,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
