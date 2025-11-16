import { View, Text, StyleSheet, Platform, StatusBar } from 'react-native';
import { COLORS } from '../constants/colors';

export default function Header() {
  const statusBarHeight = Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 40;

  return (
    <View style={[styles.container, { paddingTop: statusBarHeight }]}>
      <Text style={styles.time}>9:41</Text>
      <View style={styles.icons}>
        <Text style={styles.icon}>Signal</Text>
        <Text style={styles.icon}>Wi-Fi</Text>
        <Text style={styles.icon}>Battery</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: COLORS.background,
  },
  time: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.text,
  },
  icons: {
    flexDirection: 'row',
    gap: 8,
  },
  icon: {
    fontSize: 17,
    color: COLORS.text,
  },
});