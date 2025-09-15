import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import CollectionCard from '../components/CollectionCard';
import { StackNavigationProp } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { collections } from '../data/data';

type RootStackParamList = {
  Collections: undefined;
  Outfits: undefined;
  Items: undefined;
};

type CollectionsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Collections'>;

interface Props {
  navigation: CollectionsScreenNavigationProp;
}

const filters = [
    { name: 'Work', icon: 'briefcase-outline' },
    { name: 'Leisure', icon: 'leaf-outline' },
    { name: 'Des', icon: 'desktop-outline' },
    { name: 'Party', icon: 'wine-outline' },
    { name: 'Workout', icon: 'barbell-outline' },
  ];

const CollectionsScreen: React.FC<Props> = ({ navigation }) => {
  const [activeFilter, setActiveFilter] = useState('Work');

  const filteredCollections = collections.filter(collection => collection.name === activeFilter);

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        <TouchableOpacity style={styles.addChip}>
          <Text style={styles.addChipText}>+ Add new</Text>
        </TouchableOpacity>
        {filters.map((filter) => (
          <TouchableOpacity 
            key={filter.name} 
            style={[styles.filterChip, activeFilter === filter.name && styles.activeFilterChip]} 
            onPress={() => setActiveFilter(filter.name)}
          >
            <Ionicons name={filter.icon as any} size={16} color={activeFilter === filter.name ? '#fff' : '#555'} style={{ marginRight: 5 }} />
            <Text style={[styles.filterText, activeFilter === filter.name && styles.activeFilterText]}>{filter.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}> 
        {filteredCollections.map(collection => (
          <CollectionCard key={collection.id} collection={collection} />
        ))}
      </ScrollView>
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
  filterContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  addChip: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  addChipText: {
    color: '#000',
  },
  filterChip: {
    backgroundColor: '#EFEDE9',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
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
  content: {
    paddingBottom: 100,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 28,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabText: {
    color: '#fff',
    fontSize: 28,
    lineHeight: 30,
  },
});

export default CollectionsScreen;