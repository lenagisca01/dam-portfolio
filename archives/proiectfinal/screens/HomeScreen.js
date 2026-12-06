import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, FlatList, ScrollView, StyleSheet } from 'react-native';
import { C } from '../theme';
import { CATEGORIES, TYPES } from '../data/constants';
import Chip from '../components/Chip';
import ItemCard from '../components/ItemCard';
import ImpactBanner from '../components/ImpactBanner';

export default function HomeScreen({ items, requested, saved, onOpen }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Toate');
  const [type, setType] = useState('all');

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items.filter(
      (i) =>
        (cat === 'Toate' || i.category === cat) &&
        (type === 'all' || i.type === type) &&
        (!t || i.title.toLowerCase().includes(t) || i.city.toLowerCase().includes(t))
    );
  }, [items, q, cat, type]);

  return (
    <View style={{ flex: 1 }}>
      <ImpactBanner kg={saved} count={requested.length} />
      <TextInput style={s.search} placeholder="Caută un obiect sau un oraș" value={q} onChangeText={setQ} />
      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
          {['Toate', ...Object.keys(CATEGORIES)].map((c) => (
            <Chip key={c} label={c} active={cat === c} onPress={() => setCat(c)} />
          ))}
        </ScrollView>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
          <Chip label="Orice tip" active={type === 'all'} onPress={() => setType('all')} />
          {Object.entries(TYPES).map(([k, t]) => (
            <Chip key={k} label={t.label} active={type === k} onPress={() => setType(k)} />
          ))}
        </ScrollView>
      </View>
      <FlatList
        data={shown}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={<Text style={s.empty}>Nu am găsit nimic. Schimbă filtrele sau adaugă tu primul obiect.</Text>}
        renderItem={({ item }) => (
          <ItemCard item={item} requested={requested.includes(item.id)} onPress={() => onOpen(item.id)} />
        )}
      />
    </View>
  );
}

const s = StyleSheet.create({
  search: { margin: 16, marginBottom: 0, backgroundColor: '#fff', borderWidth: 1, borderColor: C.line, borderRadius: 12, padding: 12, fontSize: 15 },
  chips: { paddingHorizontal: 16, paddingTop: 12, gap: 8 },
  empty: { color: C.muted, textAlign: 'center', marginTop: 40, lineHeight: 20 },
});
