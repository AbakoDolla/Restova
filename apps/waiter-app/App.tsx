import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.kicker}>RESTOVA / FLOOR</Text>
      <Text style={styles.title}>Your service, in sync.</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Open tables</Text>
        <Text style={styles.value}>12</Text>
        <Text style={styles.detail}>3 orders need attention</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#F6F8F7', flex: 1, padding: 24 },
  kicker: { color: '#0F766E', fontSize: 12, fontWeight: '800', letterSpacing: 2 },
  title: { color: '#1F2937', fontSize: 36, fontWeight: '800', marginTop: 14 },
  card: { backgroundColor: '#fff', borderRadius: 18, marginTop: 32, padding: 22 },
  label: { color: '#687681', fontSize: 14 },
  value: { color: '#1F2937', fontSize: 48, fontWeight: '800', marginVertical: 10 },
  detail: { color: '#0F766E', fontWeight: '700' },
});