import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  KeyboardAvoidingView, Platform, ActivityIndicator, StyleSheet,
} from 'react-native';
import { C } from '../theme';
import { useAuth } from '../context/AuthContext';

export default function AuthScreen() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const isLogin = mode === 'login';

  const submit = async () => {
    setBusy(true);
    setError('');
    const r = isLogin ? await login(email, password) : await register(name, email, password);
    if (!r.ok) {
      setBusy(false);
      setError(r.error);
    }
  };

  const switchMode = (m) => { setMode(m); setError(''); };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: C.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View style={s.hero}>
          <Text style={s.leaf}>🌱</Text>
          <Text style={s.brand}>EcoSwap</Text>
          <Text style={s.tag}>Schimbă, donează, împrumută. Dă-i obiectului o a doua viață.</Text>
        </View>

        <View style={s.form}>
          <View style={s.tabs}>
            <TouchableOpacity style={[s.tab, isLogin && s.tabOn]} onPress={() => switchMode('login')}>
              <Text style={[s.tabText, isLogin && { color: '#fff' }]}>Autentificare</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[s.tab, !isLogin && s.tabOn]} onPress={() => switchMode('register')}>
              <Text style={[s.tabText, !isLogin && { color: '#fff' }]}>Înregistrare</Text>
            </TouchableOpacity>
          </View>

          {!isLogin && (
            <TextInput style={s.input} placeholder="Numele tău" value={name} onChangeText={setName} />
          )}
          <TextInput
            style={s.input}
            placeholder="E-mail"
            autoCapitalize="none"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={s.input}
            placeholder={isLogin ? 'Parola' : 'Parola (minimum 6 caractere)'}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          {!!error && <Text style={s.error}>{error}</Text>}

          <TouchableOpacity style={[s.submit, busy && { opacity: 0.6 }]} onPress={submit} disabled={busy}>
            {busy ? <ActivityIndicator color="#fff" /> : (
              <Text style={s.submitText}>{isLogin ? 'Intră în cont' : 'Creează cont'}</Text>
            )}
          </TouchableOpacity>

          <Text style={s.note}>Conturile și obiectele se salvează local, pe acest telefon.</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  hero: { backgroundColor: C.moss, paddingTop: 70, paddingBottom: 36, paddingHorizontal: 24, borderBottomLeftRadius: 32, alignItems: 'center' },
  leaf: { fontSize: 44 },
  brand: { color: '#fff', fontSize: 34, fontWeight: '800', marginTop: 4 },
  tag: { color: C.mint, textAlign: 'center', marginTop: 6, lineHeight: 20 },
  form: { padding: 22 },
  tabs: { flexDirection: 'row', backgroundColor: C.mint, borderRadius: 12, padding: 4, marginBottom: 16 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 9, alignItems: 'center' },
  tabOn: { backgroundColor: C.moss },
  tabText: { color: C.moss, fontWeight: '700' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: C.line, borderRadius: 12, padding: 13, fontSize: 15, marginBottom: 10 },
  error: { color: C.danger, marginBottom: 8 },
  submit: { backgroundColor: C.clay, borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginTop: 4 },
  submitText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  note: { color: C.muted, fontSize: 12, textAlign: 'center', marginTop: 14 },
});
