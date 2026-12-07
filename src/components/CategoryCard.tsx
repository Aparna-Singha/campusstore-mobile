import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Category } from '@/data/categories';

type Props = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: Props) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open ${category.name}`}
      onPress={() => onPress(category)}
      style={styles.card}
    >
      <Image
        source={imageFailed ? require('@/assets/images/icon.png') : { uri: category.image }}
        onError={() => setImageFailed(true)}
        style={styles.image}
        accessibilityLabel={category.name}
      />
      <View style={styles.labelBox}>
        <Text style={styles.name}>{category.name}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', backgroundColor: '#FFFFFF', borderRadius: 18, borderWidth: 1, borderColor: '#D8E1D7', overflow: 'hidden', marginBottom: 14 },
  image: { width: '100%', height: 112, backgroundColor: '#E6EDE0' },
  labelBox: { minHeight: 64, paddingHorizontal: 12, paddingVertical: 12, justifyContent: 'center' },
  name: { color: '#173F30', fontSize: 15, fontWeight: '700', lineHeight: 20 },
});
