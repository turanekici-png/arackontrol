import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, type IconName } from '../components/art';
import { palette } from '../components/ui';
import { VehicleProvider } from '../state/vehicle-context';

function AppTabs() {
  const inset = useSafeAreaInsets();
  const icon = (name: IconName) => function TabIcon({ color }: { color: unknown }) { return <Icon name={name} color={typeof color === 'string' ? color : palette.muted} size={23}/>; };
  return <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: palette.blue, tabBarInactiveTintColor: '#8390a3', tabBarLabelStyle: { fontSize: 12, lineHeight: 16, flexShrink: 0, fontWeight: '600', marginTop: 4 }, tabBarStyle: { backgroundColor: '#fff', borderTopColor: '#e6ebf3', height: 84 + inset.bottom, paddingTop: 8, paddingBottom: Math.max(inset.bottom, 12), elevation: 0 }, sceneStyle: { backgroundColor: palette.bg } }}>
    <Tabs.Screen name="index" options={{ title: 'Aracım', tabBarIcon: icon('car') }}/>
    <Tabs.Screen name="konum" options={{ title: 'Konum', tabBarIcon: icon('pin') }}/>
    <Tabs.Screen name="gecmis" options={{ title: 'Geçmiş', tabBarIcon: icon('clock') }}/>
    <Tabs.Screen name="cihaz" options={{ title: 'Cihaz', tabBarIcon: icon('device') }}/>
  </Tabs>;
}
export default function RootLayout() {
  return <SafeAreaProvider><VehicleProvider><StatusBar style="dark"/><View style={{ flex: 1, alignItems: 'center', backgroundColor: '#e8edf5' }}><View style={{ flex: 1, width: '100%', maxWidth: 560 }}><AppTabs/></View></View></VehicleProvider></SafeAreaProvider>;
}
