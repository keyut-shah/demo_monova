import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { collections } from '../data/data';

interface Props {
  collection: typeof collections[0];
}

const CollectionCard: React.FC<Props> = ({ collection }) => {
  const { items, name } = collection;
  return (
    <View style={styles.container}>
      <View style={styles.imageGrid}>
        {items[0] && <Image source={{ uri: items[0].imageUrl }} style={[styles.image, styles.large]} />}
        <View style={styles.rightColumn}>
          {items[1] && <Image source={{ uri: items[1].imageUrl }} style={styles.image} />}
          {items[2] && <Image source={{ uri: items[2].imageUrl }} style={styles.image} />}
        </View>
      </View>
      <View style={styles.row}>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.count}>{items.length}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  imageGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  rightColumn: {
    flex: 1,
    gap: 8,
  },
  image: {
    flex: 1,
    height: 90,
    borderRadius: 12,
    backgroundColor: '#EFEDE9',
  },
  large: {
    flex: 1.2,
    height: 188,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
  },
  count: {
    fontSize: 12,
    color: '#777',
  },
});

export default CollectionCard;