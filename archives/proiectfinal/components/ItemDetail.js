import React from 'react';
import { View, Text, Modal, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { C } from '../theme';
import { TYPES, co2Of } from '../data/constants';
import { useAuth } from '../context/AuthContext';
import ItemImage from './ItemImage';

export default function ItemDetail({ item, requested, onClose, onToggle, onRemove }) {
  const { user } = useAuth();
  if (!item) return null;
  const mine = user && item.ownerId === user.email;
  const verb = item.type === 'loan' ? 'Împrumută' : item.type === 'gift' ? 'Primește' : 'Propune schimb';

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={s.overlay}>
        <View style={s.sheet}>
          <ScrollView>
            <ItemImage item={item} style={s.img} emoji={64} />
            <View style={s.content}>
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
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.35)' },
  sheet: { backgroundColor: C.bg, maxHeight: '92%', borderTopLeftRadius: 26, borderTopRightRadius: 26, overflow: 'hidden' },
  img: { width: '100%', height: 220 },
  content: { padding: 22 },
  title: { fontSize: 20, fontWeight: '700', color: C.ink },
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
