import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InventoryCard from '@/components/InventoryCard';
import EmptyState from '@/components/EmptyState';
import { useInventory } from '@/providers/InventoryProvider';
import { daysUntil } from '@/data/items';
import { Theme } from '@/constants/theme';

export default function DashboardScreen() {
  const router = useRouter();
  const { items, ready, error } = useInventory();
  const urgent = items.filter(item => daysUntil(item.expiry) <= 2);
  const soon = [...items].sort((a, b) => daysUntil(a.expiry) - daysUntil(b.expiry)).slice(0, 3);
  const today = new Date().toLocaleDateString('sl-SI', { weekday: 'long', day: 'numeric', month: 'long' }).toLocaleUpperCase('sl-SI');
  return <SafeAreaView style={styles.safe} edges={['top']}><ScrollView contentContainerStyle={styles.content}>
    <View style={styles.top}><View><Text style={styles.eyebrow}>{today}</Text><Text style={styles.title}>Dobro jutro 👋</Text><Text style={styles.subtitle}>Bistro Zeleni kotiček</Text></View><View style={styles.avatar}><Text style={styles.avatarText}>B</Text></View></View>
    <View style={styles.hero}><Text style={styles.heroTag}>✳  TEDENSKI UČINEK</Text><Text style={styles.heroTitle}>Kuhamo bolj premišljeno.</Text><Text style={styles.heroCopy}>Spremljaj zalogo in porabi živila pravočasno.</Text><Pressable onPress={() => router.push('/inventory')} style={styles.heroButton}><Text style={styles.heroButtonText}>Odpri zalogo  →</Text></Pressable><Text style={styles.heroLeaf}>🌿</Text></View>
    <View style={styles.stats}><View style={styles.stat}><Text style={styles.statLabel}>V ZALOGI</Text><Text style={styles.statValue}>{items.length} živil</Text></View><View style={styles.stat}><Text style={styles.statLabel}>KMALU POTEČE</Text><Text style={[styles.statValue, { color: Theme.colors.orange }]}>{urgent.length} živil</Text></View></View>
    {!!error && <View style={styles.error}><Text style={styles.errorText}>{error}</Text></View>}
    <View style={styles.sectionHeader}><View><Text style={styles.sectionKicker}>PREDNOSTNO</Text><Text style={styles.sectionTitle}>Porabi najprej</Text></View><Pressable accessibilityRole="link" onPress={() => router.push('/inventory')}><Text style={styles.link}>Vsa zaloga →</Text></Pressable></View>
    {!ready ? <Text style={styles.loading}>Nalaganje zaloge …</Text> : soon.length ? soon.map(item => <InventoryCard key={item.id} item={item} onPress={() => router.push({ pathname: '/item/[id]', params: { id: item.id } })} />) : <EmptyState title="Zaloga je prazna" detail="Dodaj živilo in začni spremljati njegove roke uporabe." />}
    <Pressable onPress={() => router.push('/offers')} style={styles.offerLink}><Text style={styles.offerIcon}>🥣</Text><View style={{ flex: 1 }}><Text style={styles.offerTitle}>Ideja za današnjo ponudbo</Text><Text style={styles.offerCopy}>Predlogi iz sestavin, ki kmalu potečejo.</Text></View><Text style={styles.link}>→</Text></Pressable>
  </ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Theme.colors.background }, content: { padding: 20, paddingBottom: 28 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  eyebrow: { color: Theme.colors.forest, fontSize: 11, letterSpacing: 1, fontWeight: '800' },
  title: { color: Theme.colors.ink, fontSize: 28, fontWeight: '800', marginTop: 6 },
  subtitle: { color: Theme.colors.muted, fontSize: 14, marginTop: 3 },
  avatar: { width: 42, height: 42, borderRadius: 14, backgroundColor: Theme.colors.leaf, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: Theme.colors.forest, fontSize: 19, fontWeight: '800' },
  hero: { borderRadius: 20, backgroundColor: Theme.colors.forestDark, padding: 21, overflow: 'hidden', marginBottom: 16 },
  heroTag: { color: '#D5E8B7', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  heroTitle: { color: '#fff', fontSize: 27, fontWeight: '800', lineHeight: 34, marginTop: 15, maxWidth: '80%' },
  heroCopy: { color: '#DBE5D9', fontSize: 14, lineHeight: 20, maxWidth: '80%', marginTop: 7 },
  heroButton: { backgroundColor: '#DCEBCC', alignSelf: 'flex-start', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 11, marginTop: 18 },
  heroButtonText: { color: Theme.colors.forestDark, fontWeight: '800', fontSize: 13 },
  heroLeaf: { position: 'absolute', right: 3, bottom: 12, fontSize: 90, opacity: 0.18 },
  stats: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  stat: { flex: 1, backgroundColor: Theme.colors.surface, borderColor: Theme.colors.line, borderWidth: 1, borderRadius: 14, padding: 15 },
  statLabel: { color: Theme.colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 0.7 },
  statValue: { color: Theme.colors.ink, fontSize: 21, fontWeight: '800', marginTop: 7 },
  error: { borderRadius: 10, padding: 12, backgroundColor: Theme.colors.redSoft, marginBottom: 14 }, errorText: { color: Theme.colors.red, fontSize: 13 },
  sectionHeader: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 11 },
  sectionKicker: { color: Theme.colors.muted, fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  sectionTitle: { color: Theme.colors.ink, fontSize: 20, fontWeight: '800', marginTop: 3 },
  link: { color: Theme.colors.forest, fontSize: 13, fontWeight: '700' },
  loading: { color: Theme.colors.muted, padding: 20, textAlign: 'center' },
  offerLink: { flexDirection: 'row', gap: 12, alignItems: 'center', borderRadius: 14, backgroundColor: '#EDF2E8', padding: 15, marginTop: 9 },
  offerIcon: { fontSize: 26 }, offerTitle: { color: Theme.colors.ink, fontWeight: '800', fontSize: 14 }, offerCopy: { color: Theme.colors.muted, fontSize: 12, marginTop: 4 },
});
