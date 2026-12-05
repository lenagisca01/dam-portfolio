import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import { C } from '../theme';
import { CATEGORIES, TYPES, co2Of } from '../data/constants';

export default function ItemDetail({ item, requested, onClose, onToggle, onRemove }) {
  if (!item) return null;
  const mine = item.owner === 'Tu';
  const verb = item.type === 'loan' ? 'Împrumută' : item.type === 'gift' ? 'Primește' : 'Propune schimb';

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={s.overlay}>
        <View style={s.sheet}>
          <Text style={s.emoji}>{CATEGORIES[item.category].icon}</Text>
          <Text style={s.title}>{item.title}</Text>
          <Text style={s.meta}>
            {item.category} · {TYPES[item.type].label} · {item.owner}, {item.city}
          </Text>
          {!!item.note && <Text style={s.note}>{item.note}</Text>}
          <View style={s.co2Box}>
            <Text style={s.co2}>≈ {co2Of(item)} kg CO₂ evitat</Text>
            {item.type === 'loan' && <Text style={s.hint}>La împrumut se numără jumătate din valoare.</Text>}
          </View>

          {mine ? (
            <TouchableOpacity style={[s.btn, s.danger]} onPress={() => { onRemove(item.id); onClose(); }}>
              <Text style={[s.btnText, { color: '#fff' }]}>Șterge obiectul</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={[s.btn, requested ? s.outline : s.solid]} onPress={() => onToggle(item.id)}>
              <Text style={[s.btnText, { color: requested ? C.moss : '#fff' }]}>
                {requested ? 'Anulează solicitarea' : verb}
              </Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={onClose} style={{ marginTop: 12, alignItems: 'center' }}>
            <Text style={{ color: C.muted }}>Închide</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.35)' },
  sheet: { backgroundColor: C.bg, padding: 22, borderTopLeftRadius: 26, borderTopRightRadius: 26 },
  emoji: { fontSize: 40 },
  title: { fontSize: 20, fontWeight: '700', color: C.ink, marginTop: 6 },
  meta: { color: C.muted, marginTop: 4 },
  note: { color: C.ink, marginTop: 12, lineHeight: 20 },
  co2Box: { backgroundColor: C.mint, borderRadius: 12, padding: 12, marginTop: 14 },
  co2: { color: C.moss, fontWeight: '700' },
  hint: { color: C.muted, fontSize: 12, marginTop: 2 },
  btn: { marginTop: 16, paddingVertical: 14, borderRadius: 12, alignItems: 'center', borderWidth: 1.5, borderColor: C.moss },
  solid: { backgroundColor: C.moss },
  outline: { backgroundColor: 'transparent' },
  danger: { backgroundColor: C.danger, borderColor: C.danger },
  btnText: { fontWeight: '700', fontSize: 15 },
});
