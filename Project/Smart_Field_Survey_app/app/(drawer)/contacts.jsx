import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TextInput, 
  Pressable, 
  RefreshControl,
  SafeAreaView,
  Alert
} from 'react-native';
import * as Contacts from 'expo-contacts';
import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';
import { useSurvey } from '../context/SurveyContext';
import { Palette, CardShadow } from '@/constants/theme';

export default function ContactsScreen() {
  const router = useRouter();
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [permission, setPermission] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const { setCurrentContact } = useSurvey();

  useEffect(() => {
    requestPermissions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const requestPermissions = async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    setPermission(status === 'granted');
    if (status === 'granted') {
      loadContacts();
    }
  };

  const loadContacts = async () => {
    const { data } = await Contacts.getContactsAsync({
      fields: [Contacts.Fields.PhoneNumbers, Contacts.Fields.Name],
      sort: Contacts.SortTypes.FirstName
    });

    if (data.length > 0) {
      setContacts(data);
      setFilteredContacts(data);
    } else {
      setContacts([]);
      setFilteredContacts([]);
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    if (permission) {
      await loadContacts();
    }
    setRefreshing(false);
  }, [permission]);

  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text) {
      const filtered = contacts.filter(contact => 
        contact.name && contact.name.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredContacts(filtered);
    } else {
      setFilteredContacts(contacts);
    }
  };

  const copyPhoneNumber = async (phoneNumber) => {
    if (phoneNumber) {
      await Clipboard.setStringAsync(phoneNumber);
      Alert.alert('Success', 'Phone number copied to clipboard!');
    }
  };

  const handleSelectContact = (contact) => {
    setCurrentContact(contact);
    Alert.alert(
      'Attached', 
      `${contact.name} attached to current survey.`,
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  const getInitials = (name) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length > 1) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const renderContactItem = ({ item }) => {
    const phoneNumber = item.phoneNumbers && item.phoneNumbers.length > 0 
      ? item.phoneNumbers[0].number 
      : null;

    return (
      <Pressable style={styles.contactCard} onPress={() => handleSelectContact(item)}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials(item.name)}</Text>
        </View>
        <View style={styles.contactInfo}>
          <Text style={styles.contactName}>{item.name || 'Unknown'}</Text>
          <Text style={styles.contactNumber}>
            {phoneNumber || 'No Number'}
          </Text>
        </View>
        <Pressable 
          style={[styles.copyButton, !phoneNumber && styles.copyButtonDisabled]} 
          onPress={() => copyPhoneNumber(phoneNumber)}
          disabled={!phoneNumber}
        >
          <Text style={styles.copyButtonText}>Copy</Text>
        </Pressable>
      </Pressable>
    );
  };

  if (permission === false) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.message}>We need your permission to show contacts</Text>
        <Pressable style={styles.button} onPress={requestPermissions}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search contacts..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
        <Text style={styles.counterText}>Total Contacts: {filteredContacts.length}</Text>
      </View>

      {filteredContacts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No contacts found</Text>
        </View>
      ) : (
        <FlatList
          data={filteredContacts}
          keyExtractor={(item) => item.id}
          renderItem={renderContactItem}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Palette.background,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: Palette.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    padding: 16,
    backgroundColor: Palette.surface,
    borderBottomWidth: 1,
    borderBottomColor: Palette.border,
  },
  searchInput: {
    backgroundColor: Palette.surfaceSubtle,
    borderWidth: 1,
    borderColor: Palette.border,
    padding: 12,
    borderRadius: 12,
    fontSize: 15,
    color: Palette.text,
    marginBottom: 8,
  },
  counterText: {
    fontSize: 13,
    color: Palette.textMuted,
    fontWeight: '700',
  },
  listContent: {
    padding: 16,
  },
  contactCard: {
    flexDirection: 'row',
    backgroundColor: Palette.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.border,
    ...CardShadow,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Palette.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '700',
    color: Palette.text,
    marginBottom: 3,
  },
  contactNumber: {
    fontSize: 13,
    color: Palette.textSecondary,
  },
  copyButton: {
    backgroundColor: Palette.primaryLight,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
  },
  copyButtonDisabled: {
    backgroundColor: Palette.surfaceSubtle,
  },
  copyButtonText: {
    color: Palette.primaryDark,
    fontWeight: '700',
    fontSize: 13,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    color: Palette.text,
    marginBottom: 20,
  },
  button: {
    backgroundColor: Palette.primary,
    padding: 15,
    borderRadius: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: Palette.textMuted,
  },
});
