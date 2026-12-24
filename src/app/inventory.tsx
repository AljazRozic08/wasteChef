import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InventoryCard from '@/components/InventoryCard';
import EmptyState from '@/components/EmptyState';
import ActionButton from '@/components/ActionButton';
import { categories, daysUntil } from '@/data/items';
import { Theme } from '@/constants/theme';
import { useInventory } from '@/providers/InventoryProvider';

export default function InventoryScreen() {
  const router = useRouter();
  const { items, ready, error } = useInventory();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('Vse');
  const filtered = useMemo(() => items.filter(item => item.name.toLocaleLowerCase('sl').includes(query.toLocaleLowerCase('sl')) && (selected === 'Vse' || item.category === selected)), [items, query, selected]);
  const urgent = items.filter(item => daysUntil(item.expiry) <= 2).length;
  return <SafeAreaView style={styles.safe} edges={['top']}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
    <Text style={styles.kicker}>TVOJA KUHINJA</Text><Text style={styles.title}>Moja zaloga</Text><Text style={styles.subtitle}>Spremljaj sestavine in roke uporabe.</Text>
    <View style={styles.summary}><View><Text style={styles.summaryLabel}>VSA ŽIVILA</Text><Text style={styles.summaryValue}>{items.length}</Text></View><View><Text style={styles.summaryLabel}>KMALU POTEČE</Text><Text style={[styles.summaryValue, { color: Theme.colors.orange }]}>{urgent}</Text></View></View>
    <TextInput accessibilityLabel="Išči živila" placeholder="Išči živilo …" placeholderTextColor={Theme.colors.muted} value={query} onChangeText={setQuery} style={styles.search} returnKeyType="search" />
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>{['Vse', ...categories].map(category => <Pressable key={category} accessibilityRole="button" accessibilityState={{ selected: selected === category }} onPress={() => setSelected(category)} style={[styles.chip, selected === category && styles.chipSelected]}><Text style={[styles.chipText, selected === category && styles.chipTextSelected]}>{category}</Text></Pressable>)}</ScrollView>
    {!!error && <Text accessibilityLiveRegion="polite" style={styles.error}>{error}</Text>}
    {!ready ? <Text style={styles.empty}>Nalaganje zaloge …</Text> : filtered.length ? filtered.map(item => <InventoryCard key={item.id} item={item} onPress={() => router.push({ pathname: '/item/[id]', params: { id: item.id } })} />) : <EmptyState title="Ni najdenih živil" detail={items.length ? 'Poskusi spremeniti iskalni niz ali kategorijo.' : 'Dodaj prvo živilo v svojo zalogo.'} />}
    <View style={styles.addButton}><ActionButton label="＋  Dodaj živilo" onPress={() => router.push('/item-form')} /></View>
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Theme.colors.background }, content: { padding: 20, paddingBottom: 28 },
  kicker: { color: Theme.colors.forest, fontSize: 10, fontWeight: '800', letterSpacing: 1 }, title: { color: Theme.colors.ink, fontSize: 28, fontWeight: '800', marginTop: 5 }, subtitle: { color: Theme.colors.muted, fontSize: 14, marginTop: 4 },
  summary: { backgroundColor: Theme.colors.surface, borderColor: Theme.colors.line, borderWidth: 1, borderRadius: 14, padding: 15, flexDirection: 'row', gap: 38, marginTop: 17, marginBottom: 14 },
  summaryLabel: { color: Theme.colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 0.7 }, summaryValue: { color: Theme.colors.ink, fontSize: 21, fontWeight: '800', marginTop: 5 },
  search: { backgroundColor: Theme.colors.surface, borderColor: Theme.colors.line, borderWidth: 1, borderRadius: 11, minHeight: 48, paddingHorizontal: 14, color: Theme.colors.ink, fontSize: 15 },
  chips: { gap: 8, paddingVertical: 12 }, chip: { backgroundColor: Theme.colors.surface, borderColor: Theme.colors.line, borderWidth: 1, borderRadius: 30, paddingHorizontal: 13, paddingVertical: 8 }, chipSelected: { backgroundColor: Theme.colors.forest, borderColor: Theme.colors.forest },
  chipText: { color: Theme.colors.muted, fontSize: 12, fontWeight: '700' }, chipTextSelected: { color: '#fff' }, error: { color: Theme.colors.red, backgroundColor: Theme.colors.redSoft, borderRadius: 9, padding: 11, marginBottom: 10, fontSize: 13 }, empty: { textAlign: 'center', color: Theme.colors.muted, padding: 25 }, addButton: { marginTop: 3 },
});
