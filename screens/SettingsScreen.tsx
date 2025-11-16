import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import Header from '../components/Header';
import SettingsRow from '../components/SettingsRow';
import LogoutModal from '../components/LogoutModal';
import { COLORS } from '../constants/colors';
import { useState } from 'react';

export default function SettingsScreen() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Header />
      <ScrollView>
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Image
              source={'../assets/images/android-icon-background.png'}
              style={styles.avatarImg}
            />
          </View>
          <Text style={styles.name}>Lucas Scott</Text>
          <Text style={styles.email}>lucas.scott@example.com</Text>
        </View>

        <View style={styles.list}>
          <SettingsRow title="Saved Messages" onPress={() => {}} />
          <SettingsRow title="Appearance" onPress={() => {}} />
          <SettingsRow title="Language" onPress={() => {}} />
          <SettingsRow title="Privacy & Security" onPress={() => {}} />
          <SettingsRow title="Storage" onPress={() => {}} />
          <SettingsRow title="Log out" onPress={() => setModalVisible(true)} />
        </View>
      </ScrollView>

      <LogoutModal
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onLogout={() => {
          setModalVisible(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  profile: {
    alignItems: 'center',
    paddingVertical: 40,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E0E0E0',
    overflow: 'hidden',
    marginBottom: 16,
  },
  avatarImg: { width: '100%', height: '100%' },
  name: { fontSize: 20, fontWeight: 'bold' },
  email: { fontSize: 16, color: COLORS.textSecondary, marginTop: 4 },
  list: { marginTop: 20 },
});