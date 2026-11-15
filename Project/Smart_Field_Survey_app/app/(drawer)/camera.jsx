import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Image, Alert, ActivityIndicator, SafeAreaView } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { useSurvey } from '../context/SurveyContext';
import { Palette } from '@/constants/theme';

export default function CameraScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const cameraRef = useRef(null);

  const { setCurrentPhoto } = useSurvey();

  if (!permission) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Palette.primary} />
      </View>
    );
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </Pressable>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      setLoading(true);
      try {
        const data = await cameraRef.current.takePictureAsync({
          quality: 0.7,
        });
        const photoData = {
          uri: data.uri,
          timestamp: new Date().toLocaleString(),
        };
        setPhoto(photoData);
        setCurrentPhoto(photoData);
      } catch (_error) {
        Alert.alert('Error', 'Failed to take picture');
      } finally {
        setLoading(false);
      }
    }
  };

  const deletePhoto = () => {
    Alert.alert(
      'Delete Photo',
      'Are you sure you want to delete this photo?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => setPhoto(null) },
      ]
    );
  };

  if (photo) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.previewContainer}>
          <Image source={{ uri: photo.uri }} style={styles.previewImage} />
          <Text style={styles.timestampText}>Captured at: {photo.timestamp}</Text>
          <View style={styles.actionRow}>
            <Pressable style={styles.button} onPress={() => setPhoto(null)}>
              <Text style={styles.buttonText}>Retake Photo</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.saveButton]} onPress={() => router.back()}>
              <Text style={styles.buttonText}>Save & Return</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <CameraView style={styles.camera} ref={cameraRef}>
        <View style={styles.cameraOverlay}>
          {loading ? (
            <ActivityIndicator size="large" color="#fff" />
          ) : (
            <Pressable style={styles.captureButton} onPress={takePicture}>
              <View style={styles.captureInnerCircle} />
            </Pressable>
          )}
        </View>
      </CameraView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  centerContainer: {
    flex: 1,
    backgroundColor: Palette.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  message: {
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 16,
    color: Palette.text,
  },
  camera: {
    flex: 1,
  },
  cameraOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 40,
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInnerCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
  },
  previewContainer: {
    flex: 1,
    backgroundColor: Palette.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewImage: {
    width: '100%',
    height: '70%',
    resizeMode: 'contain',
  },
  timestampText: {
    fontSize: 14,
    color: Palette.textSecondary,
    marginVertical: 10,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: Palette.primary,
    padding: 15,
    borderRadius: 12,
    minWidth: 120,
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: Palette.danger,
  },
  saveButton: {
    backgroundColor: Palette.success,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
