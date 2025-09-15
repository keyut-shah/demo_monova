
import React, { useRef, useEffect } from 'react';
import { View, Text, Image, StyleSheet, Dimensions, Animated } from 'react-native';
import { Item } from '../data/data';

interface ItemCardProps {
  item: Item;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <View style={styles.badges}>
        <Text style={styles.badge}>{item.category}</Text>
        <Text style={styles.badge}>{item.color}</Text>
        <Text style={styles.badge}>{item.style}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    marginHorizontal: 8,
    marginVertical: 6,
  },
  image: {
    width: '100%',
    height: cardWidth * 1.25,
    borderRadius: 16,
    backgroundColor: '#EFEDE9',
  },
  name: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: '600',
  },
  badges: {
    flexDirection: 'row',
    marginTop: 4,
  },
  badge: {
    backgroundColor: '#EFEDE9',
    color: '#555',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 4,
    fontSize: 10,
    overflow: 'hidden',
    textTransform: 'capitalize',
  },
});

export default ItemCard;
