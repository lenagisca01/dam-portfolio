import React, { useState, useMemo } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { C } from './theme';
import { SEED, co2Of } from './data/constants';
import TabBar from './components/TabBar';
import ItemDetail from './components/ItemDetail';
import AddItemModal from './components/AddItemModal';
import HomeScreen from './screens/HomeScreen';
import MineScreen from './screens/MineScreen';
import ImpactScreen from './screens/ImpactScreen';

export default function App() {
  const [tab, setTab] = useState('home');
  const [items, setItems] = useState(SEED);
  const [requested, setRequested] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [adding, setAdding] = useState(false);

  const saved = useMemo(
    () => items.filter((i) => requested.includes(i.id)).reduce((t, i) => t + co2Of(i), 0),
    [items, requested]
  );

  const toggleRequest = (id) =>
    setRequested((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));

  const addItem = (data) => {
    setItems((list) => [{ ...data, id: String(Date.now()), owner: 'Tu', city: 'Cahul' }, ...list]);
    setAdding(false);
    setTab('mine');
  };

  const removeItem = (id) => {
    setItems((list) => list.filter((i) => i.id !== id));
    setRequested((r) => r.filter((x) => x !== id));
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
      <AddItemModal visible={adding} onClose={() => setAdding(false)} onSave={addItem} />
    </View>
  );
}

const s = StyleSheet.create({ root: { flex: 1, backgroundColor: C.bg } });
