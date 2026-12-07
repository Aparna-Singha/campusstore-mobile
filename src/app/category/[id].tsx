import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{
        title: category?.name ?? 'Category',
        headerShown: true,
        headerStyle: { backgroundColor: '#F7F8F2' },
        headerTintColor: '#173F30',
      }} />
      {category ? (
        <View style={styles.content}>
          <Text style={styles.eyebrow}>CAMPUSSTORE CATEGORY</Text>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.id}>Category ID: {category.id}</Text>
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Products coming next</Text>
            <Text style={styles.body}>The product catalog arrives in Assignment 4.</Text>
          </View>
        </View>
      ) : (
        <View style={styles.content}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.body}>This category is unavailable. Use Back to return to Home.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F8F2' },
  content: { flex: 1, padding: 24, paddingTop: 36 },
  eyebrow: { color: '#49634F', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: '#173F30', fontSize: 30, fontWeight: '800', marginTop: 12 },
  id: { color: '#49634F', fontSize: 14, marginTop: 8 },
  panel: { backgroundColor: '#E6EDE0', borderRadius: 22, padding: 22, marginTop: 32 },
  panelTitle: { color: '#173F30', fontSize: 21, fontWeight: '700' },
  body: { color: '#49634F', fontSize: 16, lineHeight: 24, marginTop: 10 },
});
