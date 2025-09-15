import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { outfits } from '../data/data';
import OutfitCard from '../components/OutfitCard';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  Collections: undefined;
  Outfits: undefined;
  Items: undefined;
};

type OutfitsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Outfits'>;

interface Props {
  navigation: OutfitsScreenNavigationProp;
}

const OutfitsScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={outfits}
        renderItem={({ item }) => <OutfitCard outfit={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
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

export default OutfitsScreen;