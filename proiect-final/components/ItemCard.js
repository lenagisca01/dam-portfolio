import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { C, shadow } from '../theme';
import { CATEGORIES, TYPES, co2Of } from '../data/constants';

export default function ItemCard({ item, requested, onPress }) {
  return (
    <TouchableOpacity style={s.card} onPress={onPress} activeOpacity={0.8}>
      <View style={s.icon}>
        <Text style={{ fontSize: 26 }}>{CATEGORIES[item.category].icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.title} numberOfLines={2}>{item.title}</Text>
        <Text style={s.meta}>
          {TYPES[item.type].icon} {TYPES[item.type].label} · {item.owner}, {item.city}
        </Text>
        <Text style={s.co2}>≈ {co2Of(item)} kg CO₂ evitat</Text>
      </View>
      {requested && <Text style={s.badge}>Solicitat</Text>}
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.card, borderRadius: 16, borderWidth: 1, borderColor: C.line, padding: 12, marginBottom: 10, ...shadow },
  icon: { width: 52, height: 52, borderRadius: 14, backgroundColor: C.mint, alignItems: 'center', justifyContent: 'center' },
  title: { color: C.ink, fontSize: 15, fontWeight: '600' },
  meta: { color: C.muted, fontSize: 12, marginTop: 3 },
  co2: { color: C.clay, fontSize: 12, fontWeight: '600', marginTop: 3 },
  badge: { color: C.moss, backgroundColor: C.mint, fontSize: 11, fontWeight: '700', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8, overflow: 'hidden' },
});
