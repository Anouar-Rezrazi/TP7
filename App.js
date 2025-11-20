import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, Modal, TouchableOpacity, ScrollView } from 'react-native';
import ProductCard from './components/ProductCard';
import { productImages } from './assets/images';

export default function App() {
  const [favorites, setFavorites] = useState(new Set());
  const [showProductDetail, setShowProductDetail] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    { id: 1, image: productImages.smartphone, title: 'Smartphone Premium', price: '599€', description: 'Un smartphone haut de gamme avec écran OLED, caméra professionnelle et batterie longue durée.', inStock: true },
    { id: 2, image: productImages.casque, title: 'Casque Audio Bluetooth', price: '129€', description: 'Casque sans fil avec réduction de bruit active et autonomie de 30 heures.', inStock: true },
    { id: 3, image: productImages.montre, title: 'Montre Connectée', price: '249€', description: 'Montre intelligente avec suivi fitness, notifications et écran tactile HD.', inStock: false },
    { id: 4, image: productImages.samsungS22, title: 'Smartphone Basique', price: '299€', description: 'Smartphone entrée de gamme avec toutes les fonctionnalités essentielles.', inStock: true }
  ];

  const handleProductPress = (product) => {
    setSelectedProduct(product);
    setShowProductDetail(true);
  };

  const handleToggleFavorite = (productId) => {
    const newFavorites = new Set(favorites);
    newFavorites.has(productId) ? newFavorites.delete(productId) : newFavorites.add(productId);
    setFavorites(newFavorites);
  };

  const renderProduct = ({ item }) => (
    <ProductCard
      image={item.image}
      title={item.title}
      price={item.price}
      description={item.description}
      isFavorite={favorites.has(item.id)}
      inStock={item.inStock}
      onPress={() => handleProductPress(item)}
      onToggleFavorite={() => handleToggleFavorite(item.id)}
    />
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.title}>Produits Phares</Text>
      <Text style={styles.sectionTitle}>📱 Tous les produits</Text>
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        style={styles.productsList}
      />
      <Modal visible={showProductDetail} animationType="slide" onRequestClose={() => setShowProductDetail(false)}>
        <View style={styles.modal}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Détail du produit</Text>
            <TouchableOpacity onPress={() => setShowProductDetail(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          {selectedProduct && (
            <ScrollView style={styles.modalContent}>
              <Text style={styles.modalProductTitle}>{selectedProduct.title}</Text>
              <Text style={styles.modalProductPrice}>{selectedProduct.price}</Text>
              <Text style={styles.modalProductDescription}>{selectedProduct.description}</Text>
            </ScrollView>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e0e0e0', paddingTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginHorizontal: 16, marginBottom: 10 },
  productsList: { flex: 1 },
  modal: { flex: 1, backgroundColor: 'white' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, borderBottomWidth: 1, borderBottomColor: '#eee', marginTop: 40 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  closeButton: { fontSize: 24, color: '#666' },
  modalContent: { flex: 1, padding: 20 },
  modalProductTitle: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  modalProductPrice: { fontSize: 22, fontWeight: '600', color: '#e74c3c', marginBottom: 15 },
  modalProductDescription: { fontSize: 16, lineHeight: 24, color: '#666' },
});
