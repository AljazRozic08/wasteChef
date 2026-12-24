import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { InventoryItem, daysUntil } from '@/data/items';
import { Theme } from '@/constants/theme';
export default function InventoryCard({ item, onPress }: { item: InventoryItem; onPress: () => void }) {
  const days = daysUntil(item.expiry);
  const dueText = days < 0 ? 'Preteklo' : days === 0 ? 'Poteče danes' : 'Še ' + String(days) + ' dni';
  return <Pressable accessibilityRole="button" accessibilityLabel={item.name + ', ' + item.quantity + ' ' + item.unit + ', ' + dueText} onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
    <View style={styles.iconBox}><Text style={styles.icon}>{item.icon}</Text></View><View style={styles.content}>
      <View style={styles.top}><Text style={styles.category}>{item.category}</Text><Text style={[styles.due, days <= 2 && styles.urgent]}>{dueText}</Text></View>
      <Text style={styles.name}>{item.name}</Text><Text style={styles.meta}>{item.quantity} {item.unit} · {item.location}</Text>
    </View>
  </Pressable>;
}
const styles = StyleSheet.create({ card: { flexDirection: 'row', gap: 12, padding: 14, borderRadius: Theme.radius.md, borderWidth: 1, borderColor: Theme.colors.line, backgroundColor: Theme.colors.surface, marginBottom: 10, alignItems: 'center' }, pressed: { opacity: 0.75 }, iconBox: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#EFF3E9', alignItems: 'center', justifyContent: 'center' }, icon: { fontSize: 25 }, content: { flex: 1 }, top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }, category: { color: Theme.colors.muted, fontSize: 12, fontWeight: '600' }, due: { backgroundColor: '#EDF3E9', color: Theme.colors.forest, overflow: 'hidden', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 4, fontSize: 11, fontWeight: '700' }, urgent: { color: Theme.colors.orange, backgroundColor: Theme.colors.orangeSoft }, name: { color: Theme.colors.ink, fontSize: 16, fontWeight: '700', marginTop: 6 }, meta: { color: Theme.colors.muted, fontSize: 13, marginTop: 3 } });
