import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ActionButton from '@/components/ActionButton';
import EmptyState from '@/components/EmptyState';
import { daysUntil } from '@/data/items';
import { Theme } from '@/constants/theme';
import { useInventory } from '@/providers/InventoryProvider';

export default function ItemDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { items, deleteItem } = useInventory();
  const item = items.find(value => value.id === id);
  if (!item) return <SafeAreaView style={styles.safe}><EmptyState title="Živila ni bilo mogoče najti" detail="Morda je bilo že odstranjeno iz zaloge." /><ActionButton label="Nazaj na zalogo" onPress={() => router.replace('/inventory')} /></SafeAreaView>;
  const itemId = item.id;
  const days = daysUntil(item.expiry);
  const expiryLabel = days < 0 ? 'Rok je potekel' : days === 0 ? 'Poteče danes' : 'Še ' + String(days) + ' dni';
  function confirmDelete() {
    Alert.alert('Odstrani živilo?', 'Živilo bo odstranjeno iz lokalno shranjene zaloge.', [
      { text: 'Prekliči', style: 'cancel' },
      { text: 'Odstrani', style: 'destructive', onPress: async () => { try { await deleteItem(itemId); router.replace('/inventory'); } catch { Alert.alert('Napaka', 'Živila ni bilo mogoče odstraniti.'); } } },
    ]);
  }
  return <SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={styles.content}>
    <Pressable onPress={() => router.back()} accessibilityRole="button"><Text style={styles.back}>←  Nazaj</Text></Pressable>
    <View style={styles.hero}><Text style={styles.heroIcon}>{item.icon}</Text><Text style={styles.category}>{item.category}</Text><Text style={styles.name}>{item.name}</Text><Text style={styles.quantity}>{item.quantity} {item.unit}</Text><Text style={[styles.due, days <= 2 && styles.urgent]}>{expiryLabel}</Text></View>
    <View style={styles.panel}><Text style={styles.panelTitle}>PODATKI O ŽIVILU</Text><View style={styles.row}><Text style={styles.label}>Rok uporabe</Text><Text style={styles.value}>{item.expiry}</Text></View><View style={styles.row}><Text style={styles.label}>Shranjeno v</Text><Text style={styles.value}>{item.location}</Text></View><View style={styles.row}><Text style={styles.label}>Opomba</Text><Text style={styles.value}>{item.note || 'Brez opombe'}</Text></View></View>
    <ActionButton label="Uredi živilo" onPress={() => router.push({ pathname: '/item-form', params: { id: item.id } })} />
    <View style={styles.remove}><ActionButton label="Odstrani iz zaloge" tone="danger" onPress={confirmDelete} /></View>
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: Theme.colors.background }, content: { padding: 20, paddingBottom: 30 }, back: { color: Theme.colors.forest, fontSize: 15, fontWeight: '700', marginBottom: 15 }, hero: { alignItems: 'center', backgroundColor: Theme.colors.surface, borderRadius: 18, borderWidth: 1, borderColor: Theme.colors.line, padding: 24, marginBottom: 15 }, heroIcon: { fontSize: 55, marginBottom: 9 }, category: { color: Theme.colors.muted, fontSize: 13, fontWeight: '700' }, name: { color: Theme.colors.ink, fontSize: 24, fontWeight: '800', textAlign: 'center', marginTop: 6 }, quantity: { color: Theme.colors.forest, fontSize: 21, fontWeight: '800', marginTop: 10 }, due: { backgroundColor: '#EFF3E9', color: Theme.colors.forest, borderRadius: 20, overflow: 'hidden', paddingHorizontal: 12, paddingVertical: 6, marginTop: 9, fontSize: 12, fontWeight: '800' }, urgent: { color: Theme.colors.orange, backgroundColor: Theme.colors.orangeSoft }, panel: { backgroundColor: Theme.colors.surface, borderColor: Theme.colors.line, borderWidth: 1, borderRadius: 15, padding: 16, marginBottom: 16 }, panelTitle: { color: Theme.colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 0.9, marginBottom: 8 }, row: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, borderBottomWidth: 1, borderBottomColor: '#EEF0EC', paddingVertical: 13 }, label: { color: Theme.colors.muted, fontSize: 13 }, value: { color: Theme.colors.ink, fontSize: 13, fontWeight: '700', textAlign: 'right', flexShrink: 1 }, remove: { marginTop: 10 } });
