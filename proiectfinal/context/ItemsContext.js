import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { SEED, co2Of } from '../data/constants';
import { load, save } from '../utils/storage';
import { useAuth } from './AuthContext';

const ITEMS = 'ecoswap_items';
const REQ = 'ecoswap_requests_';

const ItemsContext = createContext(null);
export const useItems = () => useContext(ItemsContext);

export function ItemsProvider({ children }) {
  const { user } = useAuth();
  const [userItems, setUserItems] = useState([]);
  const [itemsLoaded, setItemsLoaded] = useState(false);
  const [requested, setRequested] = useState([]);
  const [reqFor, setReqFor] = useState(null);

  // obiectele publicate de utilizatori
  useEffect(() => {
    load(ITEMS, []).then((saved) => {
      setUserItems(saved);
      setItemsLoaded(true);
    });
  }, []);
  useEffect(() => {
    if (itemsLoaded) save(ITEMS, userItems);
  }, [userItems, itemsLoaded]);

  // solicitările fiecărui utilizator se păstrează separat
  const email = user ? user.email : null;
  useEffect(() => {
    let alive = true;
    setReqFor(null);
    if (!email) {
      setRequested([]);
      return;
    }
    load(REQ + email, []).then((r) => {
      if (alive) {
        setRequested(r);
        setReqFor(email);
      }
    });
    return () => { alive = false; };
  }, [email]);
  useEffect(() => {
    if (email && reqFor === email) save(REQ + email, requested);
  }, [requested]);

  const items = useMemo(() => [...userItems, ...SEED], [userItems]);

  const saved = useMemo(
    () => items.filter((i) => requested.includes(i.id)).reduce((t, i) => t + co2Of(i), 0),
    [items, requested]
  );

  const toggleRequest = (id) =>
    setRequested((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]));

  const addItem = (data) =>
    setUserItems((list) => [
      { ...data, id: String(Date.now()), ownerId: email, owner: user.name },
      ...list,
    ]);

  const removeItem = (id) => {
    setUserItems((list) => list.filter((i) => i.id !== id));
    setRequested((r) => r.filter((x) => x !== id));
  };

  return (
    <ItemsContext.Provider value={{ items, requested, saved, toggleRequest, addItem, removeItem }}>
      {children}
    </ItemsContext.Provider>
  );
}
