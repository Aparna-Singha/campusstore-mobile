import { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/types/product';

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      <Image
        source={imageFailed ? require('@/assets/images/icon.png') : { uri: product.image }}
        onError={() => setImageFailed(true)}
        style={styles.image}
        accessibilityLabel={product.name}
      />
      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <Text style={styles.price}>₹{product.price.toFixed(2)}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
          onPress={() => onAdd(product)}
          style={styles.addButton}
        >
          <Text style={styles.addText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%', backgroundColor: '#FFFFFF', borderRadius: 18, borderWidth: 1, borderColor: '#D8E1D7', overflow: 'hidden', marginBottom: 16 },
  image: { width: '100%', height: 150, backgroundColor: '#E6EDE0' },
  details: { padding: 14 },
  name: { color: '#173F30', fontSize: 17, fontWeight: '700', lineHeight: 22, minHeight: 44 },
  quantity: { color: '#49634F', fontSize: 13, marginTop: 4 },
  price: { color: '#173F30', fontSize: 19, fontWeight: '800', marginTop: 12 },
  addButton: { backgroundColor: '#174D3B', borderRadius: 10, alignItems: 'center', justifyContent: 'center', minHeight: 42, marginTop: 12 },
  addText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800', letterSpacing: 1 },
});
