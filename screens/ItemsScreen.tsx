import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { items as allItems, Item } from '../data/data';
import ItemCard from '../components/ItemCard';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  Collections: undefined;
  Outfits: undefined;
  Items: undefined;
};

type ItemsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Items'>;

interface Props {
  navigation: ItemsScreenNavigationProp;
}

const filters = ['Type', 'Style', 'Mood', 'Color'];

const ItemsScreen: React.FC<Props> = ({ navigation }) => {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleFilter = (filter: string) => {
    setActiveFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    );
  };

  const filteredItems = allItems.filter((item) => {
    if (activeFilters.length === 0) return true;
    return activeFilters.every((filter) => {
      return (
        item.category.toLowerCase() === filter.toLowerCase() ||
        item.color.toLowerCase() === filter.toLowerCase() ||
        item.style.toLowerCase() === filter.toLowerCase()
      );
    });
  });

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[styles.filterChip, activeFilters.includes(filter) && styles.activeFilterChip]}
            onPress={() => toggleFilter(filter)}
          >
            <Text style={[styles.filterText, activeFilters.includes(filter) && styles.activeFilterText]}>{filter}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <FlatList
        data={filteredItems}
        renderItem={({ item }) => <ItemCard item={item} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        ListEmptyComponent={() => (
          <View style={styles.centerContainer}>
            <Text>No items found.</Text>
          </View>
        )}
      />
      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabText}>✨</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F4F0',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  filterChip: {
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
  },
  activeFilterChip: {
    backgroundColor: '#000',
  },
  filterText: {
    color: '#555',
  },
  activeFilterText: {
    color: '#fff',
  },
  list: {
    paddingBottom: 120,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 28,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    alignItems: 'center'
  },
  fabText: {
    color: '#fff',
    fontSize: 28,
    lineHeight: 30,
  },
});

export default ItemsScreen;