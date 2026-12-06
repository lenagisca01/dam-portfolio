import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { C, shadow } from '../theme';
import { CATEGORIES, co2Of, getLevel, toKm, toTreeMonths } from '../data/constants';

export default function ImpactScreen({ items, requested, saved }) {
  const { current, next, progress } = getLevel(saved);
  const mine = items.filter((i) => requested.includes(i.id));

  const byCat = Object.keys(CATEGORIES).map((c) => ({
    name: c,
    icon: CATEGORIES[c].icon,
    kg: mine.filter((i) => i.category === c).reduce((t, i) => t + co2Of(i), 0),
  }));
  const max = Math.max(1, ...byCat.map((b) => b.kg));

  return (
    <ScrollView contentContainerStyle={{ padding: 16, paddingTop: 44 }}>
      <Text style={s.h}>Impactul tău</Text>

      <View style={[s.card, { backgroundColor: C.moss }]}>
        <Text style={s.big}>{saved.toFixed(1)} kg</Text>
        <Text style={{ color: C.mint }}>CO₂ evitat prin reutilizare</Text>
        <Text style={s.level}>Nivel: {current.name}</Text>
        <View style={s.track}>
          <View style={[s.fill, { width: `${Math.round(progress * 100)}%` }]} />
        </View>
        <Text style={s.small}>
          {next ? `Încă ${(next.min - saved).toFixed(1)} kg până la nivelul „${next.name}”` : 'Ai atins nivelul maxim'}
        </Text>
      </View>

      <View style={s.row}>
        <View style={[s.card, s.half]}>
          <Text style={s.stat}>🚗 {toKm(saved)} km</Text>
          <Text style={s.small2}>de condus cu mașina, echivalent</Text>
        </View>
        <View style={[s.card, s.half]}>
          <Text style={s.stat}>🌳 {toTreeMonths(saved)} luni</Text>
          <Text style={s.small2}>de absorbție a unui copac</Text>
        </View>
      </View>

      <View style={s.card}>
        <Text style={s.sub}>Pe categorii</Text>
        {byCat.map((b) => (
          <View key={b.name} style={{ marginTop: 10 }}>
            <Text style={{ color: C.ink }}>
              {b.icon} {b.name} · {b.kg.toFixed(1)} kg
            </Text>
            <View style={[s.track, { backgroundColor: C.mint }]}>
              <View style={[s.fill, { backgroundColor: C.clay, width: `${(b.kg / max) * 100}%` }]} />
            </View>
          </View>
        ))}
      </View>

      <Text style={s.note}>
        Valorile sunt estimări orientative pe categorie de obiect, nu măsurători exacte.
      </Text>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  h: { fontSize: 26, fontWeight: '800', color: C.ink, marginBottom: 14 },
  card: { backgroundColor: C.card, borderRadius: 18, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: C.line, ...shadow },
  big: { color: '#fff', fontSize: 40, fontWeight: '800' },
  level: { color: '#fff', fontWeight: '700', marginTop: 14 },
  track: { height: 10, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.2)', marginTop: 8, overflow: 'hidden' },
  fill: { height: 10, borderRadius: 6, backgroundColor: C.leaf },
  small: { color: C.mint, fontSize: 12, marginTop: 6 },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  stat: { fontSize: 20, fontWeight: '800', color: C.ink },
  small2: { color: C.muted, fontSize: 12, marginTop: 4 },
  sub: { fontSize: 16, fontWeight: '700', color: C.ink },
  note: { color: C.muted, fontSize: 12, textAlign: 'center', marginTop: 4 },
});
