import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { C } from '../theme';
import Chip from '../components/Chip';
import ItemCard from '../components/ItemCard';

export default function MineScreen({ items, requested, onOpen }) {
  const [tab, setTab] = useState('req');
  const data =
    tab === 'req'
      ? items.filter((i) => requested.includes(i.id))
      : items.filter((i) => i.owner === 'Tu');

  return (
    <View style={{ flex: 1, paddingTop: 44 }}>
      <Text style={s.h}>Ale mele</Text>
      <View style={s.row}>
        <Chip label="Solicitările mele" active={tab === 'req'} onPress={() => setTab('req')} />
        <Chip label="Obiectele mele" active={tab === 'own'} onPress={() => setTab('own')} />
      </View>
      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <Text style={s.empty}>
            {tab === 'req'
              ? 'Nu ai solicitat încă nimic. Deschide un obiect din pagina Acasă și alege „Propune schimb”, „Primește” sau „Împrumută”.'
              : 'Nu ai publicat niciun obiect. Apasă „Adaugă” ca să oferi primul.'}
          </Text>
        }
        renderItem={({ item }) => (
          <ItemCard item={item} requested={false} onPress={() => onOpen(item.id)} />
        )}
      />
    </View>
  );
}

const s = StyleSheet.create({
  h: { fontSize: 26, fontWeight: '800', color: C.ink, paddingHorizontal: 16 },
  row: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, marginTop: 12 },
  empty: { color: C.muted, textAlign: 'center', marginTop: 40, lineHeight: 20 },
});
