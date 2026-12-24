import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { daysUntil } from '@/data/items';
import { Theme } from '@/constants/theme';
import { useInventory } from '@/providers/InventoryProvider';

const offers = [
  { title: 'Kremna paradižnikova juha z baziliko', icon: '🍅', ingredients: ['Rdeči paradižnik', 'Sveža bazilika'], kind: 'JUHA', color: '#F3EEE1' },
  { title: 'Pica hiše z mocarelo in rukolo', icon: '🍕', ingredients: ['Mocarela', 'Rukola'], kind: 'GLAVNA JED', color: '#E8F0E4' },
  { title: 'Piščanec z limonino omako', icon: '🍗', ingredients: ['Piščančje prsi', 'Limonin sok'], kind: 'PRIPOROČAMO', color: '#F3E9E1' },
];

export default function OffersScreen() {
  const router = useRouter();
  const { items } = useInventory();
  const soon = items.filter(item => daysUntil(item.expiry) <= 3).sort((a, b) => daysUntil(a.expiry) - daysUntil(b.expiry));
  const suggestions = offers.map(offer => ({
    ...offer,
    available: offer.ingredients.filter(name => items.some(item => item.name === name)),
    urgent: offer.ingredients.filter(name => soon.some(item => item.name === name)),
  })).filter(offer => offer.available.length > 0);
  return <SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={styles.content}>
    <Text style={styles.kicker}>DANES V BISTROJU</Text><Text style={styles.title}>Dnevne ponudbe</Text><Text style={styles.subtitle}>Ideje iz sestavin, ki jih že imaš.</Text>
    <View style={styles.notice}><Text style={styles.noticeIcon}>✳</Text><View style={{ flex: 1 }}><Text style={styles.noticeTitle}>Porabi pravočasno</Text><Text style={styles.noticeCopy}>{soon.length ? String(soon.length) + ' sestavin kmalu poteče. Predlogi jih pomagajo porabiti.' : 'Trenutno nobeno živilo ne poteče v naslednjih dneh.'}</Text></View></View>
    {suggestions.length ? suggestions.map(offer => <View key={offer.title} style={styles.card}>
      <View style={[styles.art, { backgroundColor: offer.color }]}><Text style={styles.artEmoji}>{offer.icon}</Text><Text style={styles.artLabel}>{offer.kind}</Text></View>
      <View style={styles.body}><Text style={styles.dish}>{offer.title}</Text><Text style={styles.ingredientLabel}>SESTAVINE IZ ZALOGE</Text>
        <View style={styles.ingredients}>{offer.available.map(name => <Text key={name} style={[styles.ingredient, offer.urgent.includes(name) && styles.urgent]}>{name}{offer.urgent.includes(name) ? ' · kmalu poteče' : ''}</Text>)}</View>
        <Pressable accessibilityRole="button" onPress={() => { const first = items.find(item => offer.available.includes(item.name)); if (first) router.push({ pathname: '/item/[id]', params: { id: first.id } }); }}><Text style={styles.detailLink}>Poglej sestavino →</Text></Pressable>
      </View>
    </View>) : <Text style={styles.empty}>Za predloge trenutno ni sestavin. Dodaj živila v zalogo.</Text>}
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Theme.colors.background }, content: { padding: 20, paddingBottom: 28 }, kicker: { color: Theme.colors.forest, fontSize: 10, fontWeight: '800', letterSpacing: 1 }, title: { color: Theme.colors.ink, fontSize: 28, fontWeight: '800', marginTop: 5 }, subtitle: { color: Theme.colors.muted, fontSize: 14, marginTop: 4 },
  notice: { flexDirection: 'row', gap: 11, alignItems: 'center', padding: 14, borderRadius: 14, backgroundColor: '#EAF1E4', marginVertical: 17 }, noticeIcon: { color: Theme.colors.forest, fontSize: 24 }, noticeTitle: { color: Theme.colors.forestDark, fontSize: 14, fontWeight: '800' }, noticeCopy: { color: Theme.colors.muted, fontSize: 12, lineHeight: 17, marginTop: 3 },
  card: { backgroundColor: Theme.colors.surface, borderColor: Theme.colors.line, borderWidth: 1, borderRadius: 16, overflow: 'hidden', marginBottom: 13 }, art: { height: 105, alignItems: 'center', justifyContent: 'center', position: 'relative' }, artEmoji: { fontSize: 52 }, artLabel: { position: 'absolute', left: 12, top: 12, color: Theme.colors.forest, backgroundColor: '#FFFFFFD9', overflow: 'hidden', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, fontSize: 9, fontWeight: '800' }, body: { padding: 14 }, dish: { color: Theme.colors.ink, fontSize: 17, fontWeight: '800' },
  ingredientLabel: { color: Theme.colors.muted, fontSize: 9, fontWeight: '800', letterSpacing: 0.8, marginTop: 12 }, ingredients: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 7 }, ingredient: { color: Theme.colors.forest, backgroundColor: '#EFF3E9', overflow: 'hidden', borderRadius: 20, paddingHorizontal: 9, paddingVertical: 5, fontSize: 11, fontWeight: '700' }, urgent: { color: Theme.colors.orange, backgroundColor: Theme.colors.orangeSoft }, detailLink: { color: Theme.colors.forest, fontWeight: '700', fontSize: 13, marginTop: 14 }, empty: { color: Theme.colors.muted, textAlign: 'center', padding: 25 },
});
