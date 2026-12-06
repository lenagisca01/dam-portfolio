import React, { useState } from 'react';
import {
  View, Text, TextInput, Modal, TouchableOpacity, ScrollView,
  KeyboardAvoidingView, Platform, StyleSheet,
} from 'react-native';
import { C } from '../theme';
import { CATEGORIES, TYPES } from '../data/constants';
import Chip from './Chip';
import PhotoPicker from './PhotoPicker';

const EMPTY = { title: '', city: 'Cahul', note: '', photo: null, category: 'Cărți', type: 'swap' };

export default function AddItemModal({ visible, onClose, onSave }) {
  const [f, setF] = useState(EMPTY);
  const valid = f.title.trim().length > 2;

  const submit = () => {
    if (!valid) return;
    onSave({
      ...f,
      title: f.title.trim(),
      city: f.city.trim() || 'Cahul',
      note: f.note.trim(),
    });
    setF(EMPTY);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView style={s.overlay} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={s.sheet}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <Text style={s.h}>Obiect nou</Text>

            <PhotoPicker photo={f.photo} onChange={(photo) => setF({ ...f, photo })} />

            <TextInput style={[s.input, { marginTop: 14 }]} placeholder="Ce oferi? (ex: ghiozdan școlar)" value={f.title} onChangeText={(title) => setF({ ...f, title })} />
            <TextInput style={[s.input, { marginTop: 10 }]} placeholder="Orașul" value={f.city} onChangeText={(city) => setF({ ...f, city })} />
            <TextInput style={[s.input, { marginTop: 10, height: 70 }]} multiline placeholder="Stare, detalii, condiții (opțional)" value={f.note} onChangeText={(note) => setF({ ...f, note })} />

            <Text style={s.label}>Categorie</Text>
            <View style={s.wrap}>
              {Object.keys(CATEGORIES).map((c) => (
                <Chip key={c} label={`${CATEGORIES[c].icon} ${c}`} active={f.category === c} onPress={() => setF({ ...f, category: c })} />
              ))}
            </View>
            <Text style={s.label}>Cum îl oferi?</Text>
            <View style={s.wrap}>
              {Object.entries(TYPES).map(([k, t]) => (
                <Chip key={k} label={`${t.icon} ${t.label}`} active={f.type === k} onPress={() => setF({ ...f, type: k })} />
              ))}
            </View>

            <View style={{ flexDirection: 'row', gap: 12, marginTop: 20, marginBottom: 8 }}>
              <TouchableOpacity style={[s.btn, { flex: 1 }]} onPress={onClose}>
                <Text style={{ color: C.ink, fontWeight: '700' }}>Anulează</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[s.btn, s.solid, { flex: 1, opacity: valid ? 1 : 0.45 }]} onPress={submit}>
                <Text style={{ color: '#fff', fontWeight: '700' }}>Publică</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.35)' },
  sheet: { backgroundColor: C.bg, padding: 20, maxHeight: '94%', borderTopLeftRadius: 26, borderTopRightRadius: 26 },
  h: { fontSize: 20, fontWeight: '700', color: C.ink, marginBottom: 12 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: C.line, borderRadius: 10, padding: 12, fontSize: 15 },
  label: { marginTop: 14, marginBottom: 6, color: C.ink, fontWeight: '600' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { paddingVertical: 13, borderRadius: 12, alignItems: 'center', borderWidth: 1.5, borderColor: C.moss },
  solid: { backgroundColor: C.moss },
});
