import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { C } from '../theme';

const TABS = [
  { key: 'home', label: 'Acasă', icon: '🏡' },
  { key: 'add', label: 'Adaugă', icon: '➕' },
  { key: 'mine', label: 'Ale mele', icon: '📦' },
  { key: 'impact', label: 'Impact', icon: '🌍' },
];

export default function TabBar({ active, onChange }) {
  return (
    <View style={s.bar}>
      {TABS.map((t) => {
        const on = active === t.key;
        return (
          <TouchableOpacity key={t.key} style={s.tab} onPress={() => onChange(t.key)}>
            <Text style={[s.icon, { opacity: on ? 1 : 0.55 }]}>{t.icon}</Text>
            <Text style={[s.label, on && { color: C.moss, fontWeight: '700' }]}>{t.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: C.card, borderTopWidth: 1, borderTopColor: C.line, paddingBottom: 14, paddingTop: 8 },
  tab: { flex: 1, alignItems: 'center' },
  icon: { fontSize: 20 },
  label: { fontSize: 11, color: C.muted, marginTop: 2 },
});
