import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, Animated } from 'react-native';

const ProductCard = ({ image, title, price, description, onPress, onToggleFavorite, isFavorite = false, inStock = true }) => {
  const [scaleValue] = useState(new Animated.Value(1));

  const animateScale = (toValue) => {
    Animated.spring(scaleValue, { toValue, useNativeDriver: true }).start();
  };

  const handlePress = () => onPress && onPress({ id: title, title, price, description, image });

  const handleLongPress = () => {
    Alert.alert("Actions Produit", `Que voulez-vous faire avec "${title}" ?`, [
      { text: "Voir détails", onPress: handlePress },
      { text: "Ajouter aux favoris", onPress: () => onToggleFavorite && onToggleFavorite() },
      { text: "Annuler", style: "cancel" }
    ]);
  };

  return (
    <Animated.View style={[styles.productCard, { transform: [{ scale: scaleValue }] }]}>
      <TouchableOpacity onPress={handlePress} onLongPress={handleLongPress} onPressIn={() => animateScale(0.95)} onPressOut={() => animateScale(1)} activeOpacity={0.8} style={styles.cardTouchable}>
        <Image source={image} style={styles.productImage} />
        <TouchableOpacity style={styles.favoriteButton} onPress={() => onToggleFavorite && onToggleFavorite()}>
          <Text style={styles.favoriteIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
        <View style={styles.productHeader}>
          <Text style={styles.productTitle} numberOfLines={2}>{title}</Text>
          <Text style={styles.productPrice}>{price}</Text>
        </View>
        <Text style={styles.productDescription} numberOfLines={3}>{description}</Text>
        {!inStock && (
          <View style={styles.outOfStockOverlay}>
            <Text style={styles.outOfStockText}>Rupture de stock</Text>
          </View>
        )}
        <TouchableOpacity style={[styles.buyButton, !inStock && styles.buyButtonDisabled]}>
          <Text style={styles.buyButtonText}>{inStock ? 'Acheter' : 'Indisponible'}</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  productCard: { backgroundColor: 'white', borderRadius: 12, margin: 16, padding: 0, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardTouchable: { flex: 1 },
  productImage: { width: '100%', height: 200, borderTopLeftRadius: 12, borderTopRightRadius: 12, resizeMode: 'cover' },
  favoriteButton: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(255,255,255,0.8)', borderRadius: 20, padding: 8 },
  favoriteIcon: { fontSize: 20 },
  productHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 8 },
  productTitle: { fontSize: 18, fontWeight: 'bold', color: 'black', flex: 1, lineHeight: 22 },
  productPrice: { fontSize: 20, fontWeight: '600', color: '#e74c3c', marginLeft: 8 },
  productDescription: { fontSize: 14, color: '#666', lineHeight: 20, paddingHorizontal: 16, marginBottom: 16 },
  outOfStockOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', borderRadius: 12 },
  outOfStockText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  buyButton: { backgroundColor: '#3498db', marginHorizontal: 16, marginBottom: 16, paddingVertical: 12, borderRadius: 6, alignItems: 'center' },
  buyButtonDisabled: { backgroundColor: '#95a5a6' },
  buyButtonText: { color: 'white', fontSize: 16, fontWeight: '500' },
});

export default ProductCard;