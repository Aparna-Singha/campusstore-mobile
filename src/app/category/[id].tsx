import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function showAddAlert(product: Product) {
    Alert.alert(`${product.name} — cart coming soon!`);
  }

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{
        title: category?.name ?? 'Category',
        headerShown: true,
        headerStyle: { backgroundColor: '#F7F8F2' },
        headerTintColor: '#173F30',
      }} />
      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.eyebrow}>CAMPUSSTORE CATEGORY</Text>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.subtitle}>{categoryProducts.length} products for campus life</Text>
          <View style={styles.productList}>
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={showAddAlert} />
            ))}
          </View>
        </ScrollView>
      ) : (
        <View style={styles.content}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.subtitle}>This category is unavailable. Use Back to return to Home.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F8F2' },
  content: { padding: 20, paddingTop: 28, paddingBottom: 32 },
  eyebrow: { color: '#49634F', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: '#173F30', fontSize: 29, fontWeight: '800', marginTop: 12 },
  subtitle: { color: '#49634F', fontSize: 15, lineHeight: 22, marginTop: 8 },
  productList: { marginTop: 24 },
});
