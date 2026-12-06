import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { C } from '../theme';
import { TYPES, co2Of } from '../data/constants';
import ItemImage from './ItemImage';

export default function ItemCard({ item, requested, onPress }) {
  return (
    <TouchableOpacity style={s.card} onPress={onPress} activeOpacity={0.85}>
      <ItemImage item={item} style={s.img} emoji={46} />
      <View style={s.body}>
        <Text style={s.title} numberOfLines={2}>{item.title}</Text>
        <Text style={s.meta}>
          {TYPES[item.type].icon} {TYPES[item.type].label} · {item.owner}, {item.city}
        </Text>
        <View style={s.row}>
          <Text style={s.co2}>≈ {co2Of(item)} kg CO₂ evitat</Text>
          {requested && <Text style={s.badge}>Solicitat</Text>}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: 18, borderWidth: 1, borderColor: C.line, marginBottom: 14, overflow: 'hidden' },
  img: { width: '100%', height: 150 },
  body: { padding: 12 },
  title: { color: C.ink, fontSize: 16, fontWeight: '700' },
  meta: { color: C.muted, fontSize: 12, marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 },
  co2: { color: C.clay, fontSize: 12, fontWeight: '700' },
  badge: { color: C.moss, backgroundColor: C.mint, fontSize: 11, fontWeight: '700', paddingVertical: 3, paddingHorizontal: 8, borderRadius: 8, overflow: 'hidden' },
});
