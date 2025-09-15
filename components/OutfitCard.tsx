
import React, { useRef, useEffect } from 'react';
import { View, Text, Image, StyleSheet, Animated } from 'react-native';
import { Outfit } from '../data/data';

interface OutfitCardProps {
  outfit: Outfit;
}

const OutfitCard: React.FC<OutfitCardProps> = ({ outfit }) => {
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
      <View style={styles.imagesContainer}>
        <Image source={{ uri: outfit.items.top.imageUrl }} style={styles.image} />
        <Image source={{ uri: outfit.items.bottom.imageUrl }} style={styles.image} />
        <Image source={{ uri: outfit.items.footwear.imageUrl }} style={styles.image} />
        {outfit.items.outerwear && (
          <Image source={{ uri: outfit.items.outerwear.imageUrl }} style={styles.image} />
        )}
      </View>
      <Text style={styles.name}>{outfit.name}</Text>
      <View style={styles.tagsContainer}>
        {outfit.tags.map((tag) => (
          <Text key={tag} style={styles.tag}>{
            tag
          }</Text>
        ))}
      </View>
    </Animated.View>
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
  imagesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  image: {
    width: 84,
    height: 84,
    borderRadius: 12,
    backgroundColor: '#EFEDE9',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  tagsContainer: {
    flexDirection: 'row',
  },
  tag: {
    backgroundColor: '#EFEDE9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
    fontSize: 10,
  },
});

export default OutfitCard;
