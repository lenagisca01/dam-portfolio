import React, { useState } from 'react';
import { View, ActivityIndicator, StyleSheet, StatusBar } from 'react-native';
import { C } from './theme';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ItemsProvider, useItems } from './context/ItemsContext';
import TabBar from './components/TabBar';
import ItemDetail from './components/ItemDetail';
import AddItemModal from './components/AddItemModal';
import HomeScreen from './screens/HomeScreen';
import MineScreen from './screens/MineScreen';
import ImpactScreen from './screens/ImpactScreen';
import AuthScreen from './screens/AuthScreen';

function Main() {
  const { items, requested, saved, toggleRequest, addItem, removeItem } = useItems();
  const [tab, setTab] = useState('home');
  const [selectedId, setSelectedId] = useState(null);
  const [adding, setAdding] = useState(false);

  const onSave = (data) => {
    addItem(data);
    setAdding(false);
    setTab('mine');
  };

  const onTab = (key) => (key === 'add' ? setAdding(true) : setTab(key));
  const selected = items.find((i) => i.id === selectedId) || null;

  return (
    <View style={s.root}>
      <StatusBar barStyle={tab === 'home' ? 'light-content' : 'dark-content'} />
      <View style={{ flex: 1 }}>
        {tab === 'home' && <HomeScreen items={items} requested={requested} saved={saved} onOpen={setSelectedId} />}
        {tab === 'mine' && <MineScreen items={items} requested={requested} onOpen={setSelectedId} />}
        {tab === 'impact' && <ImpactScreen items={items} requested={requested} saved={saved} />}
      </View>
      <TabBar active={tab} onChange={onTab} />
      <ItemDetail
        item={selected}
        requested={selected ? requested.includes(selected.id) : false}
        onClose={() => setSelectedId(null)}
        onToggle={toggleRequest}
        onRemove={removeItem}
      />
      <AddItemModal visible={adding} onClose={() => setAdding(false)} onSave={onSave} />
    </View>
  );
}

function Root() {
  const { ready, user } = useAuth();
  if (!ready) {
    return (
      <View style={[s.root, { alignItems: 'center', justifyContent: 'center' }]}>
        <ActivityIndicator color={C.moss} size="large" />
      </View>
    );
  }
  return user ? <Main /> : <AuthScreen />;
}

export default function App() {
  return (
    <AuthProvider>
      <ItemsProvider>
        <Root />
      </ItemsProvider>
    </AuthProvider>
  );
}

const s = StyleSheet.create({ root: { flex: 1, backgroundColor: C.bg } });
