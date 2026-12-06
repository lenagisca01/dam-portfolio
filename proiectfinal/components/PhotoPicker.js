import React from 'react';
import { View, Text, Image, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { C } from '../theme';

const OPTIONS = { quality: 0.3, base64: true, allowsEditing: true, aspect: [4, 3] };

export default function PhotoPicker({ photo, onChange }) {
  const handle = (r) => {
    if (r.canceled || !r.assets || !r.assets[0]) return;
    const a = r.assets[0];
    if (a.base64) onChange(`data:${a.mimeType || 'image/jpeg'};base64,${a.base64}`);
  };

  const takePhoto = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      Alert.alert('Permisiune necesară', 'Permite accesul la cameră din setările telefonului ca să poți face poze.');
      return;
    }
    handle(await ImagePicker.launchCameraAsync(OPTIONS));
  };

  const pickFromGallery = async () => {
    handle(await ImagePicker.launchImageLibraryAsync({ ...OPTIONS, mediaTypes: ['images'] }));
  };

  return (
    <View>
      {photo ? (
        <View>
          <Image source={{ uri: photo }} style={s.preview} resizeMode="cover" />
          <TouchableOpacity style={s.remove} onPress={() => onChange(null)}>
            <Text style={s.removeText}>Șterge poza</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={s.empty}>
          <Text style={{ fontSize: 28 }}>📷</Text>
          <Text style={s.hint}>Adaugă o poză cu obiectul</Text>
        </View>
      )}
      <View style={s.row}>
        <TouchableOpacity style={s.btn} onPress={takePhoto}>
          <Text style={s.btnText}>Fă o poză</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.btn} onPress={pickFromGallery}>
          <Text style={s.btnText}>Din galerie</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  preview: { width: '100%', height: 170, borderRadius: 14 },
  remove: { position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 10, paddingVertical: 5, paddingHorizontal: 10 },
  removeText: { color: '#fff', fontSize: 12, fontWeight: '700' },
  empty: { height: 120, borderRadius: 14, borderWidth: 1.5, borderStyle: 'dashed', borderColor: C.leaf, backgroundColor: C.mint, alignItems: 'center', justifyContent: 'center' },
  hint: { color: C.muted, marginTop: 4, fontSize: 13 },
  row: { flexDirection: 'row', gap: 10, marginTop: 10 },
  btn: { flex: 1, paddingVertical: 11, borderRadius: 10, borderWidth: 1.5, borderColor: C.moss, alignItems: 'center', backgroundColor: C.card },
  btnText: { color: C.moss, fontWeight: '700', fontSize: 13 },
});
