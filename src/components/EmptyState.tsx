import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Theme } from '@/constants/theme';
export default function EmptyState({ title, detail }: { title: string; detail: string }) {
  return <View style={styles.wrap}><Text style={styles.icon}>🌱</Text><Text style={styles.title}>{title}</Text><Text style={styles.detail}>{detail}</Text></View>;
}
const styles = StyleSheet.create({ wrap: { alignItems: 'center', paddingHorizontal: 30, paddingVertical: 40 }, icon: { fontSize: 38, marginBottom: 12 }, title: { color: Theme.colors.ink, fontSize: 18, fontWeight: '700', textAlign: 'center' }, detail: { color: Theme.colors.muted, fontSize: 14, textAlign: 'center', lineHeight: 21, marginTop: 6 } });
