import React, { useState } from 'react';
import { Image, View, Text } from 'react-native';
import { CATEGORIES } from '../data/constants';

// Afișează poza obiectului. Dacă lipsește sau nu se poate încărca
// (de exemplu fără internet), se arată o ilustrație pe categorie.
export default function ItemImage({ item, style, emoji = 40 }) {
  const [failed, setFailed] = useState(false);

  if (item.photo && !failed) {
    return (
      <Image
        source={{ uri: item.photo }}
        style={[style, { backgroundColor: CATEGORIES[item.category].tint }]}
        resizeMode="cover"
        onError={() => setFailed(true)}
      />
    );
  }
  const cat = CATEGORIES[item.category];
  return (
    <View style={[style, { backgroundColor: cat.tint, alignItems: 'center', justifyContent: 'center' }]}>
      <Text style={{ fontSize: emoji }}>{cat.icon}</Text>
    </View>
  );
}
