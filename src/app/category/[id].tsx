import { useEffect, useState } from 'react';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { supabase } from '../../../utils/supabase';

type CatalogueResult = {
  category: Category | null;
  products: Product[];
  error: string;
};

type GridItem = { key: string; product: Product | null };

function isValidId(id: string) {
  // PostgreSQL bigint identity IDs are positive signed 64-bit integers.
  const maximum = '9223372036854775807';
  return /^[1-9]\d*$/.test(id)
    && (id.length < maximum.length || (id.length === maximum.length && id <= maximum));
}

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const routeId = typeof id === 'string' ? id : '';

  // A route change remounts the data view, so old category cards cannot appear
  // while a new ID is loading. The effect cleanup also ignores late responses.
  return <CategoryCatalogue key={routeId} routeId={routeId} />;
}

function CategoryCatalogue({ routeId }: { routeId: string }) {
  const [result, setResult] = useState<CatalogueResult | null>(null);
  const validId = isValidId(routeId);

  useEffect(() => {
    const client = supabase;
    if (!validId || !client) return;
    let active = true;

    async function loadCatalogue(apiClient: NonNullable<typeof supabase>) {
      try {
        const [categoryResult, productResult] = await Promise.all([
          apiClient.from('category').select('id,name,image').eq('id', routeId).maybeSingle(),
          apiClient.from('products')
            .select('id,name,image,category_id,quantity,price')
            .eq('category_id', routeId).order('id'),
        ]);
        if (!active) return;

        if (categoryResult.error || productResult.error) {
          setResult({
            category: null, products: [],
            error: 'Could not load this catalogue. Check your connection and catalogue access.',
          });
          return;
        }

        const products: Product[] = (productResult.data ?? []).map((row) => ({
          id: String(row.id),
          name: row.name,
          image: row.image,
          category_id: String(row.category_id),
          quantity: row.quantity,
          price: Number(row.price),
        }));
        if (products.some((product) => !Number.isFinite(product.price))) {
          setResult({ category: null, products: [], error: 'The catalogue contains an invalid price.' });
          return;
        }

        setResult({
          category: categoryResult.data ? {
            id: String(categoryResult.data.id),
            name: categoryResult.data.name,
            image: categoryResult.data.image,
          } : null,
          products,
          error: '',
        });
      } catch {
        if (active) setResult({
          category: null, products: [], error: 'Could not load this catalogue. Check your connection.',
        });
      }
    }

    void loadCatalogue(client);
    return () => { active = false; };
  }, [routeId, validId]);

  const category = result?.category ?? null;
  const categoryProducts = result?.products ?? [];
  const gridItems: GridItem[] = categoryProducts.map((product) => ({
    key: `product-${product.id}`, product,
  }));
  if (gridItems.length % 2 === 1) {
    gridItems.push({ key: 'empty-column', product: null });
  }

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
      {!validId ? (
        <View style={styles.invalidContent}>
          <Text style={styles.title}>Invalid category ID</Text>
          <Text style={styles.subtitle}>Use Back to return to Home.</Text>
        </View>
      ) : !supabase ? (
        <View style={styles.invalidContent}>
          <Text style={styles.subtitle}>CampusStore needs a Supabase project URL and publishable key in .env.</Text>
        </View>
      ) : !result ? (
        <View style={styles.invalidContent}>
          <Text style={styles.subtitle}>Loading products...</Text>
        </View>
      ) : result.error ? (
        <View style={styles.invalidContent}>
          <Text style={styles.subtitle}>{result.error}</Text>
        </View>
      ) : category ? (
        <FlatList
          data={gridItems}
          renderItem={({ item }) => item.product ? (
            <View style={styles.productColumn}>
              <ProductCard product={item.product} onAdd={showAddAlert} />
            </View>
          ) : (
            <View style={styles.productColumn} accessible={false} />
          )}
          keyExtractor={(item) => item.key}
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
