import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { C } from '../theme';
import { useAuth } from '../context/AuthContext';

export default function ImpactBanner({ kg, count }) {
  const { user } = useAuth();
  return (
    <View style={s.header}>
      <Text style={s.brand}>EcoSwap</Text>
      <Text style={s.tag}>{user ? `Salut, ${user.name}! ` : ''}Dă-i obiectului o a doua viață</Text>
      <View style={s.box}>
        <Text style={s.num}>{kg.toFixed(1)} kg</Text>
        <Text style={s.label}>CO₂ evitat prin cele {count} obiecte solicitate</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  header: { backgroundColor: C.moss, padding: 20, paddingTop: 36, borderBottomLeftRadius: 28 },
  brand: { color: '#fff', fontSize: 30, fontWeight: '800' },
  tag: { color: C.leaf, fontSize: 14, marginTop: 2 },
  box: { marginTop: 14, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 14, padding: 14 },
  num: { color: '#fff', fontSize: 26, fontWeight: '700' },
  label: { color: '#DDE8D5', fontSize: 13, marginTop: 2 },
});
