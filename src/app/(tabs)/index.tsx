import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import type { Category } from '@/types/category';
import { supabase } from '../../../utils/supabase';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryList, setCategoryList] = useState<Category[]>([]);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [error, setError] = useState('');
  const configurationError = supabase ? '' : 'CampusStore needs a Supabase project URL and publishable key in .env.';
  const router = useRouter();

  useEffect(() => {
    let active = true;
    const client = supabase;
    if (!client) return;

    async function loadCategories(apiClient: NonNullable<typeof supabase>) {
      try {
        const { data, error: queryError } = await apiClient.from('category').select('id,name,image').order('id');
        if (!active) return;
        if (queryError) {
          setError('Could not load categories. Check your connection and catalogue access.');
        } else {
          setCategoryList((data ?? []).map((row): Category => ({
            id: String(row.id), name: row.name, image: row.image,
          })));
        }
      } catch {
        if (active) setError('Could not load categories. Check your connection.');
      } finally {
        if (active) setLoading(false);
      }
    }
    void loadCategories(client);

    return () => { active = false; };
  }, []);

  function showCategory(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <Text style={styles.brandLabel}>YOUR CAMPUS COMPANION</Text>
            <View style={styles.monogram}><Text style={styles.monogramText}>CS</Text></View>
          </View>
          <Text style={styles.title}>CampusStore</Text>
          <Text style={styles.tagline}>Ready for your next class.</Text>
          <View style={styles.locationBox}>
            <Text style={styles.locationLabel}>YOUR CAMPUS</Text>
            <Text style={styles.campus}>Scaler School of Technology</Text>
            <Text style={styles.location}>Bengaluru, Karnataka</Text>
          </View>
        </View>

        <View style={styles.searchSection}>
          <Text style={styles.sectionLabel}>FIND YOUR ESSENTIALS</Text>
          <View style={styles.searchRow}>
            <TextInput
            style={styles.searchInput}
            accessibilityLabel="Search campus essentials"
            placeholder="Search notebooks, snacks, study gear..."
            placeholderTextColor="#62786A"
            returnKeyType="search"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
            {searchQuery.length > 0 && (
              <Pressable accessibilityRole="button" accessibilityLabel="Clear search" onPress={() => setSearchQuery('')} style={styles.clearButton}>
                <Text style={styles.clearText}>Clear</Text>
              </Pressable>
            )}
          </View>
          {searchQuery.trim().length > 0 && <Text style={styles.searchPreview}>Searching for: {searchQuery.trim()}</Text>}
        </View>

        <View style={styles.categorySection}>
          <Text style={styles.categoryTitle}>Shop by Category</Text>
          <Text style={styles.bodyText}>
            Everything you need for campus life, from classroom stationery and study gear to snacks and everyday hostel essentials.
          </Text>
          {loading ? (
            <Text style={styles.catalogueState}>Loading categories...</Text>
          ) : configurationError || error ? (
            <Text style={styles.catalogueState}>{configurationError || error}</Text>
          ) : categoryList.length === 0 ? (
            <Text style={styles.catalogueState}>No categories available yet.</Text>
          ) : (
            <View style={styles.categoryGrid}>
              {categoryList.map((category) => (
                <CategoryCard key={category.id} category={category} onPress={showCategory} />
              ))}
            </View>
          )}
        </View>

        <View style={styles.infoPanel}>
          <Text style={styles.sectionLabel}>MADE FOR STUDENTS</Text>
          <Text style={styles.infoTitle}>Study. Snack. Repeat.</Text>
          <Text style={styles.bodyText}>
            From classroom essentials to everyday hostel necessities, CampusStore brings your student essentials together.
          </Text>
        </View>
        <Text style={styles.footer}>CampusStore · Built for campus life</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F7F8F2' },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 32 },
  header: { backgroundColor: '#174D3B', borderRadius: 28, padding: 24 },
  brandRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 },
  brandLabel: { color: '#E0EEE4', fontSize: 11, fontWeight: '700', letterSpacing: 1.5, flexShrink: 1 },
  monogram: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E6EDE0', alignItems: 'center', justifyContent: 'center', marginLeft: 12 },
  monogramText: { color: '#174D3B', fontSize: 14, fontWeight: '800' },
  title: { color: '#FFFFFF', fontSize: 34, fontWeight: '800', letterSpacing: -1 },
  tagline: { color: '#E0EEE4', fontSize: 17, marginTop: 8 },
  locationBox: { borderTopWidth: 1, borderTopColor: '#6D9682', marginTop: 28, paddingTop: 20 },
  locationLabel: { color: '#E0EEE4', fontSize: 11, fontWeight: '700', letterSpacing: 1.5, marginBottom: 8 },
  campus: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  location: { color: '#E0EEE4', fontSize: 14, marginTop: 4 },
  searchSection: { marginTop: 30 },
  sectionLabel: { color: '#49634F', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  searchRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  clearButton: { paddingHorizontal: 12, paddingVertical: 12, marginLeft: 8 },
  clearText: { color: '#174D3B', fontSize: 14, fontWeight: '700' },
  searchPreview: { color: '#49634F', fontSize: 14, marginTop: 10 },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 20 },
  catalogueState: { color: '#49634F', fontSize: 15, lineHeight: 22, marginTop: 20 },
  searchInput: { flex: 1, backgroundColor: '#FFFFFF', color: '#173F30', borderColor: '#D8E1D7', borderWidth: 1, borderRadius: 16, minHeight: 56, paddingHorizontal: 16, paddingVertical: 12, fontSize: 15 },
  categorySection: { marginTop: 36 },
  categoryTitle: { color: '#173F30', fontSize: 27, fontWeight: '800', letterSpacing: -0.5, marginBottom: 12 },
  bodyText: { color: '#49634F', fontSize: 16, lineHeight: 24 },
  infoPanel: { backgroundColor: '#E6EDE0', borderRadius: 22, padding: 22, marginTop: 28 },
  infoTitle: { color: '#173F30', fontSize: 21, fontWeight: '700', marginTop: 12, marginBottom: 8 },
  footer: { color: '#49634F', fontSize: 12, textAlign: 'center', marginTop: 30 },
});
