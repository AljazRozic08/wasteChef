import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { Theme } from '@/constants/theme';
type Props = { label: string; onPress: () => void; disabled?: boolean; loading?: boolean; tone?: 'primary' | 'light' | 'danger' };
export default function ActionButton({ label, onPress, disabled = false, loading = false, tone = 'primary' }: Props) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled || loading} onPress={onPress} style={({ pressed }) => [styles.button, tone === 'light' && styles.light, tone === 'danger' && styles.danger, (disabled || loading) && styles.disabled, pressed && styles.pressed]}>
    {loading ? <ActivityIndicator color={tone === 'primary' ? '#fff' : Theme.colors.forest} /> : <Text style={[styles.text, tone === 'light' && styles.lightText, tone === 'danger' && styles.dangerText]}>{label}</Text>}
  </Pressable>;
}
const styles = StyleSheet.create({ button: { minHeight: 50, borderRadius: Theme.radius.md, paddingHorizontal: Theme.spacing.xl, alignItems: 'center', justifyContent: 'center', backgroundColor: Theme.colors.forest }, light: { backgroundColor: Theme.colors.leaf }, danger: { backgroundColor: Theme.colors.redSoft }, disabled: { opacity: 0.55 }, pressed: { opacity: 0.8, transform: [{ scale: 0.99 }] }, text: { color: '#fff', fontSize: 16, fontWeight: '700' }, lightText: { color: Theme.colors.forestDark }, dangerText: { color: Theme.colors.red } });
