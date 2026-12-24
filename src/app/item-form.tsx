import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ActionButton from '@/components/ActionButton';
import { categories, InventoryItem } from '@/data/items';
import { Theme } from '@/constants/theme';
import { useInventory } from '@/providers/InventoryProvider';

type Errors = { name?: string; quantity?: string; expiry?: string };
const emptyForm = { name: '', category: categories[0], quantity: '', unit: 'kg', expiry: '', location: 'Hladilnik A', note: '' };
export default function ItemFormScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { items, ready, saveItem, error } = useInventory();
  const existing = items.find(item => item.id === id);
  const [form, setForm] = useState(() => existing
    ? { name: existing.name, category: existing.category, quantity: String(existing.quantity), unit: existing.unit, expiry: existing.expiry, location: existing.location, note: existing.note }
    : emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);
  function set<K extends keyof typeof emptyForm>(key: K, value: (typeof emptyForm)[K]) {
    setForm(previous => ({ ...previous, [key]: value }));
  }
  async function submit() {
    const next: Errors = {};
    if (!form.name.trim()) next.name = 'Vnesi ime živila.';
    const quantity = Number(form.quantity.replace(',', '.'));
    if (!form.quantity.trim() || !Number.isFinite(quantity) || quantity <= 0) next.quantity = 'Količina mora biti večja od 0.';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.expiry) || Number.isNaN(new Date(form.expiry + 'T00:00:00').getTime())) next.expiry = 'Vnesi datum v obliki LLLL-MM-DD.';
    setErrors(next);
    if (Object.keys(next).length) return;
    const saved: InventoryItem = { id: id || String(Date.now()), name: form.name.trim(), category: form.category, quantity, unit: form.unit.trim() || 'kg', expiry: form.expiry, icon: existing?.icon || '🥬', location: form.location.trim() || 'Shramba', note: form.note.trim() };
    setSaving(true);
    try {
      await saveItem(saved);
      Alert.alert('Shranjeno', id ? 'Živilo je bilo posodobljeno.' : 'Živilo je bilo dodano v zalogo.');
      router.back();
    } catch {
      // The provider exposes a visible storage error.
    } finally { setSaving(false); }
  }
  const inputStyle = (invalid?: string) => [styles.input, invalid ? styles.inputError : null];
  return <SafeAreaView style={styles.safe} edges={['top']}><KeyboardAvoidingView style={styles.safe} behavior={Platform.OS === 'ios' ? 'padding' : undefined}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
    <Pressable onPress={() => router.back()} accessibilityRole="button"><Text style={styles.back}>←  Nazaj</Text></Pressable>
    <Text style={styles.kicker}>UREJANJE ZALOGE</Text><Text style={styles.title}>{id ? 'Uredi živilo' : 'Dodaj živilo'}</Text><Text style={styles.subtitle}>Izpolni podatke o sestavini.</Text>
    <View style={styles.field}><Text style={styles.label}>Ime živila *</Text><TextInput accessibilityLabel="Ime živila" value={form.name} onChangeText={value => set('name', value)} placeholder="npr. Češnjev paradižnik" placeholderTextColor={Theme.colors.muted} style={inputStyle(errors.name)} maxLength={70} /><Text accessibilityLiveRegion="polite" style={styles.error}>{errors.name || ' '}</Text></View>
    <Text style={styles.label}>Kategorija *</Text><View style={styles.categories}>{categories.map(category => <Pressable key={category} accessibilityRole="button" accessibilityState={{ selected: form.category === category }} onPress={() => set('category', category)} style={[styles.chip, form.category === category && styles.chipSelected]}><Text style={[styles.chipText, form.category === category && styles.chipTextSelected]}>{category}</Text></Pressable>)}</View>
    <View style={styles.twoFields}><View style={[styles.field, { flex: 1 }]}><Text style={styles.label}>Količina *</Text><TextInput accessibilityLabel="Količina" value={form.quantity} onChangeText={value => set('quantity', value)} keyboardType="decimal-pad" placeholder="0" placeholderTextColor={Theme.colors.muted} style={inputStyle(errors.quantity)} /><Text accessibilityLiveRegion="polite" style={styles.error}>{errors.quantity || ' '}</Text></View><View style={[styles.field, { width: 82 }]}><Text style={styles.label}>Enota</Text><TextInput accessibilityLabel="Merska enota" value={form.unit} onChangeText={value => set('unit', value)} placeholder="kg" placeholderTextColor={Theme.colors.muted} style={styles.input} maxLength={5} /></View></View>
    <View style={styles.field}><Text style={styles.label}>Rok uporabe *</Text><TextInput accessibilityLabel="Rok uporabe" value={form.expiry} onChangeText={value => set('expiry', value)} placeholder="2026-12-31" placeholderTextColor={Theme.colors.muted} style={inputStyle(errors.expiry)} autoCapitalize="none" /><Text accessibilityLiveRegion="polite" style={styles.error}>{errors.expiry || 'Vnesi kot LLLL-MM-DD'}</Text></View>
    <View style={styles.field}><Text style={styles.label}>Lokacija</Text><TextInput accessibilityLabel="Lokacija shranjevanja" value={form.location} onChangeText={value => set('location', value)} placeholder="Hladilnik A" placeholderTextColor={Theme.colors.muted} style={styles.input} /></View>
    <View style={styles.field}><Text style={styles.label}>Opomba</Text><TextInput accessibilityLabel="Opomba" value={form.note} onChangeText={value => set('note', value)} placeholder="Dobavitelj, posebnosti …" placeholderTextColor={Theme.colors.muted} style={[styles.input, styles.note]} multiline maxLength={200} /></View>
    {!!error && <Text accessibilityLiveRegion="polite" style={styles.storageError}>{error}</Text>}
    <ActionButton label={id ? 'Shrani spremembe' : 'Dodaj v zalogo'} onPress={submit} loading={saving || !ready} />
  </ScrollView></KeyboardAvoidingView></SafeAreaView>;
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Theme.colors.background }, content: { padding: 20, paddingBottom: 34 }, back: { color: Theme.colors.forest, fontSize: 15, fontWeight: '700', marginBottom: 14 },
  kicker: { color: Theme.colors.forest, fontSize: 10, fontWeight: '800', letterSpacing: 1 }, title: { color: Theme.colors.ink, fontSize: 28, fontWeight: '800', marginTop: 5 }, subtitle: { color: Theme.colors.muted, fontSize: 14, marginTop: 4, marginBottom: 18 },
  field: { marginBottom: 9 }, label: { color: Theme.colors.ink, fontSize: 14, fontWeight: '700', marginBottom: 7 }, input: { minHeight: 49, borderRadius: 10, paddingHorizontal: 13, borderWidth: 1, borderColor: Theme.colors.line, backgroundColor: Theme.colors.surface, color: Theme.colors.ink, fontSize: 15 }, inputError: { borderColor: Theme.colors.red }, error: { minHeight: 16, color: Theme.colors.red, fontSize: 12, marginTop: 3 },
  categories: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginBottom: 14 }, chip: { borderRadius: 20, borderWidth: 1, borderColor: Theme.colors.line, backgroundColor: Theme.colors.surface, paddingHorizontal: 11, paddingVertical: 8 }, chipSelected: { backgroundColor: Theme.colors.forest, borderColor: Theme.colors.forest }, chipText: { color: Theme.colors.muted, fontSize: 12, fontWeight: '600' }, chipTextSelected: { color: '#fff' },
  twoFields: { flexDirection: 'row', gap: 12 }, note: { minHeight: 74, paddingTop: 12, textAlignVertical: 'top' }, storageError: { color: Theme.colors.red, backgroundColor: Theme.colors.redSoft, padding: 11, borderRadius: 9, marginBottom: 10, fontSize: 13 },
});
