import React, { useState } from 'react';
import CollectionsScreen from './CollectionsScreen';
import OutfitsScreen from './OutfitsScreen';
import ItemsScreen from './ItemsScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type TabKey = 'Collections' | 'Outfits' | 'Items';

const BookmarkScreen = () => {
  const [tab, setTab] = useState<TabKey>('Collections');

  const renderContent = () => {
    if (tab === 'Collections') return <CollectionsScreen navigation={undefined as any} />;
    if (tab === 'Outfits') return <OutfitsScreen navigation={undefined as any} />;
    return <ItemsScreen navigation={undefined as any} />;
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#F7F4F0' }}>
      <Text style={styles.header}>Saved</Text>
      <View style={styles.tabsContainer}>
        <View style={styles.tabs}>
          {(['Collections','Outfits','Items'] as TabKey[]).map((t) => (
            <TouchableOpacity key={t} onPress={() => setTab(t)} style={[styles.tab, tab === t && styles.activeTab]}>
              <Text style={[styles.tabText, tab === t && styles.activeTabText]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={{ flex: 1 , borderWidth:1 }}>{renderContent()}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
    paddingHorizontal: 16,
    paddingTop: 16,
  
  },
  tabsContainer: {
    borderWidth: 1,
    borderColor: 'lightpink',
    borderRadius: 20,
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    
  },
  tabs: {
    flexDirection: 'row',
    justifyContent:"space-between",
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
    height: 40,
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: 'white',
    borderColor: 'lightpink',
    borderWidth: 1,
  },
  tabText: {
    color: 'gray',
  },
  activeTabText: {
    color: 'black',
    fontWeight: 'bold',
  },
});

export default BookmarkScreen;