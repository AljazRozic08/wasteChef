import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';
import { InventoryProvider } from '@/providers/InventoryProvider';
import { Theme } from '@/constants/theme';

export default function RootLayout() {
  return <InventoryProvider><StatusBar style="dark" />
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: Theme.colors.forest, tabBarInactiveTintColor: Theme.colors.muted, tabBarStyle: { backgroundColor: Theme.colors.surface, borderTopColor: Theme.colors.line, height: 66, paddingTop: 7, paddingBottom: 8 }, tabBarLabelStyle: { fontSize: 12, fontWeight: '600' } }}>
      <Tabs.Screen name="index" options={{ title: 'Pregled', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 19 }}>⌂</Text> }} />
      <Tabs.Screen name="inventory" options={{ title: 'Zaloga', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 18 }}>▦</Text> }} />
      <Tabs.Screen name="offers" options={{ title: 'Ponudbe', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 17 }}>✳</Text> }} />
      <Tabs.Screen name="item/[id]" options={{ href: null }} />
      <Tabs.Screen name="item-form" options={{ href: null }} />
    </Tabs>
  </InventoryProvider>;
}
