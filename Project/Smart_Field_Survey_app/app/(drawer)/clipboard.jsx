import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, Alert, SafeAreaView } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Palette, CardShadow } from '@/constants/theme';

export default function ClipboardScreen() {
  const [pastedText, setPastedText] = useState('');

  const copyToClipboard = async (text, type) => {
    await Clipboard.setStringAsync(text);
    Alert.alert('Success', `${type} copied to clipboard!`);
  };

  const fetchCopiedText = async () => {
    const text = await Clipboard.getStringAsync();
    setPastedText(text);
  };

  const clearClipboardData = async () => {
    await Clipboard.setStringAsync('');
    setPastedText('');
    Alert.alert('Cleared', 'Clipboard data has been cleared.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Clipboard Actions</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Copy</Text>
          <Pressable 
            style={styles.actionButton} 
            onPress={() => copyToClipboard('SRV-2023-0891', 'Survey ID')}
          >
            <Text style={styles.actionButtonText}>Copy Survey ID (SRV-2023-0891)</Text>
          </Pressable>
          
          <Pressable 
            style={styles.actionButton} 
            onPress={() => copyToClipboard('+1 234 567 8900', 'Contact Number')}
          >
            <Text style={styles.actionButtonText}>Copy Contact Number</Text>
          </Pressable>

          <Pressable 
            style={styles.actionButton} 
            onPress={() => copyToClipboard('Lat: 40.7128, Lon: -74.0060', 'Location')}
          >
            <Text style={styles.actionButtonText}>Copy Current Location</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Paste & View Notes</Text>
          <View style={styles.pasteArea}>
            <TextInput
              style={styles.textInput}
              multiline
              placeholder="Pasted notes will appear here..."
              value={pastedText}
              onChangeText={setPastedText}
            />
          </View>
          <View style={styles.row}>
            <Pressable style={[styles.button, styles.pasteButton]} onPress={fetchCopiedText}>
              <Text style={styles.buttonText}>Paste Notes</Text>
            </Pressable>
            
            <Pressable style={[styles.button, styles.clearButton]} onPress={clearClipboardData}>
              <Text style={styles.buttonText}>Clear Data</Text>
            </Pressable>
          </View>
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
    padding: 18,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Palette.text,
    marginBottom: 14,
  },
  card: {
    backgroundColor: Palette.surface,
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Palette.border,
    ...CardShadow,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 14,
    color: Palette.text,
  },
  actionButton: {
    backgroundColor: Palette.primarySurface,
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Palette.primaryLight,
  },
  actionButtonText: {
    color: Palette.primaryDark,
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  pasteArea: {
    minHeight: 120,
    borderWidth: 1,
    borderColor: Palette.border,
    borderRadius: 12,
    padding: 10,
    marginBottom: 16,
    backgroundColor: Palette.surfaceSubtle,
  },
  textInput: {
    flex: 1,
    textAlignVertical: 'top',
    fontSize: 15,
    color: Palette.text,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  pasteButton: {
    backgroundColor: Palette.primary,
  },
  clearButton: {
    backgroundColor: Palette.danger,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
