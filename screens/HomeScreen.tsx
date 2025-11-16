import { View, Text, StyleSheet, FlatList, Platform } from 'react-native';
import PrimaryButton from '../components/PrimaryButton';
import Header from '../components/Header';
import { useNavigation } from '@react-navigation/native';
import { SCREENS } from '../constants/screens';
import { COLORS } from '../constants/colors';

const PRODUCTS = [
  { id: '1', title: 'SPA', price: '$99' },
  { id: '2', title: 'Pool', price: '$109' },
  { id: '3', title: 'Turkey SPA', price: '$149' },
];

export default function HomeScreen() {
  const navigation = useNavigation<any>();

  const openDetails = (productId: string) => {
    navigation.navigate(SCREENS.Profile, { productId }); // приклад передачі
  };

  return (
    <View style={styles.container}>
      <Header />
      <FlatList
        data={PRODUCTS}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.price}>{item.price}</Text>
            <PrimaryButton
              title="Деталі"
              onPress={() => openDetails(item.id)}
            />
          </View>
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  list: { padding: 20 },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
      android: { elevation: 3 },
    }),
  },
  title: { fontSize: 18, fontWeight: '600' },
  price: { fontSize: 16, color: COLORS.primary, marginVertical: 8 },
});