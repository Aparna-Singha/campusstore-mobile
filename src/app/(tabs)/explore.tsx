import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.description}>Explore campus essentials by selecting a category on the Home screen.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F8F2' },
  content: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { color: '#173F30', fontSize: 28, fontWeight: '800' },
  description: { color: '#49634F', fontSize: 16, lineHeight: 24, marginTop: 12 },
});
