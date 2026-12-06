import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { C } from '../theme';
import { useAuth } from '../context/AuthContext';
import Chip from '../components/Chip';
import ItemCard from '../components/ItemCard';

export default function MineScreen({ items, requested, onOpen }) {
  const { user, logout } = useAuth();
  const [tab, setTab] = useState('req');
  const data =
    tab === 'req'
      ? items.filter((i) => requested.includes(i.id))
      : items.filter((i) => i.ownerId === user.email);

  const header = (
    <View>
      <View style={s.profile}>
        <View style={s.avatar}>
          <Text style={s.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.name}>{user.name}</Text>
          <Text style={s.email}>{user.email}</Text>
        </View>
        <TouchableOpacity style={s.logout} onPress={logout}>
          <Text style={s.logoutText}>Ieși</Text>
        </TouchableOpacity>
      </View>
      <View style={s.row}>
        <Chip label="Solicitările mele" active={tab === 'req'} onPress={() => setTab('req')} />
        <Chip label="Obiectele mele" active={tab === 'own'} onPress={() => setTab('own')} />
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, paddingTop: 44 }}>
      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        ListHeaderComponent={header}
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <Text style={s.empty}>
            {tab === 'req'
              ? 'Nu ai solicitat încă nimic. Deschide un obiect din pagina Acasă și alege „Propune schimb”, „Primește” sau „Împrumută”.'
              : 'Nu ai publicat niciun obiect. Apasă „Adaugă” ca să oferi primul, cu poză.'}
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
  profile: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: C.card, borderRadius: 16, borderWidth: 1, borderColor: C.line, padding: 12 },
  avatar: { width: 46, height: 46, borderRadius: 23, backgroundColor: C.moss, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: '800' },
  name: { color: C.ink, fontSize: 16, fontWeight: '700' },
  email: { color: C.muted, fontSize: 12 },
  logout: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1.5, borderColor: C.danger },
  logoutText: { color: C.danger, fontWeight: '700', fontSize: 13 },
  row: { flexDirection: 'row', gap: 8, marginVertical: 14 },
  empty: { color: C.muted, textAlign: 'center', marginTop: 30, lineHeight: 20 },
});
