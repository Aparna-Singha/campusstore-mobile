import { useEffect, useState } from 'react';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';
import type { Category } from '@/types/category';
import { supabase } from '../../../utils/supabase';

type CategoryResult = {
  routeId: string;
  category: Category | null;
  error: string;
};

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [result, setResult] = useState<CategoryResult | null>(null);
  const validId = /^[1-9]\d*$/.test(id ?? '');
  const current = result?.routeId === id ? result : null;
  const category = current?.category ?? null;
  const loading = validId && Boolean(supabase) && !current;
  const error = validId && !supabase
    ? 'CampusStore needs a Supabase project URL and publishable key in .env.'
    : (current?.error ?? '');

  useEffect(() => {
    let active = true;
    const client = supabase;
    if (!client || !validId) return;

    async function loadCategory(apiClient: NonNullable<typeof supabase>) {
      try {
        const { data, error: queryError } = await apiClient.from('category')
          .select('id,name,image').eq('id', id).maybeSingle();
        if (!active) return;
        setResult({
          routeId: id,
          category: queryError || !data ? null : { id: String(data.id), name: data.name, image: data.image },
          error: queryError ? 'Could not load this category. Check your connection and catalogue access.' : '',
        });
      } catch {
        if (active) setResult({
          routeId: id, category: null, error: 'Could not load this category. Check your connection.',
        });
      }
    }
    void loadCategory(client);

    return () => { active = false; };
  }, [id, validId]);

  // A9 bridge: match the live category name to the A5 local product catalogue.
  // A10 replaces this with a server-side category_id product query.
  const localCategory = categories.find((item) => item.name === category?.name);
  const categoryProducts = products.filter((product) => product.categoryId === localCategory?.id);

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
      {loading ? (
        <View style={styles.invalidContent}>
          <Text style={styles.subtitle}>Loading category...</Text>
        </View>
      ) : error ? (
        <View style={styles.invalidContent}>
          <Text style={styles.subtitle}>{error}</Text>
        </View>
      ) : category ? (
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => (
            <View style={styles.productColumn}>
              <ProductCard product={item} onAdd={showAddAlert} />
            </View>
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.eyebrow}>CAMPUSSTORE CATEGORY</Text>
              <Text style={styles.title}>{category.name}</Text>
              <Text style={styles.subtitle}>{categoryProducts.length} products for campus life</Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyPanel}>
              <Text style={styles.emptyTitle}>Nothing on this shelf yet</Text>
              <Text style={styles.subtitle}>No products available in this category yet.</Text>
            </View>
          }
        />
      ) : (
        <View style={styles.invalidContent}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.subtitle}>This category is unavailable. Use Back to return to Home.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F8F2' },
  listContent: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 32 },
  header: { paddingHorizontal: 4, paddingBottom: 24 },
  eyebrow: { color: '#49634F', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: '#173F30', fontSize: 29, fontWeight: '800', marginTop: 12 },
  subtitle: { color: '#49634F', fontSize: 15, lineHeight: 22, marginTop: 8 },
  row: { justifyContent: 'space-between' },
  productColumn: { width: '48%' },
  emptyPanel: { backgroundColor: '#E6EDE0', borderRadius: 20, padding: 22, marginTop: 8 },
  emptyTitle: { color: '#173F30', fontSize: 20, fontWeight: '700' },
  invalidContent: { flex: 1, padding: 24, paddingTop: 36 },
});
