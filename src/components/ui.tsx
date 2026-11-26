import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, type IconName } from './art';
export const palette = { ink: '#18263b', muted: '#69798e', blue: '#3e70ed', blueLight: '#eef3ff', green: '#2f8064', greenLight: '#e9f5ef', line: '#e5eaf1', bg: '#f3f5f9', amber: '#a87327', amberLight: '#fff5e2', red: '#bd4b52', white: '#fff' };
export const base = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' }, between: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 26, fontWeight: '700', color: palette.ink, letterSpacing: -.8 },
  h2: { fontSize: 18, fontWeight: '700', color: palette.ink, letterSpacing: -.35 },
  body: { fontSize: 16, color: palette.ink, lineHeight: 24 }, muted: { fontSize: 14, color: palette.muted, lineHeight: 21 },
  card: { backgroundColor: '#fff', borderWidth: 1, borderColor: palette.line, borderRadius: 22, padding: 20 },
  separator: { height: 1, backgroundColor: palette.line, marginVertical: 18 },
});
export function Screen({ children }: { children: React.ReactNode }) {
  const inset = useSafeAreaInsets();
  return <View style={{ flex: 1, backgroundColor: palette.bg }}><ScrollView contentContainerStyle={{ paddingTop: Math.max(inset.top, 20), paddingBottom: 28, paddingHorizontal: 22, gap: 23, width: '100%', maxWidth: 780, alignSelf: 'center' }} showsVerticalScrollIndicator={false}>{children}</ScrollView></View>;
}
export function Header({ title, sub, icon = 'car' }: { title: string; sub: string; icon?: IconName }) {
  return <View style={base.between}><View style={{ flex: 1 }}><Text style={{ fontSize: 12, fontWeight: '700', letterSpacing: 2.5, color: palette.muted, marginBottom: 8 }}>ARAÇ / KONTROL</Text><Text accessibilityRole="header" style={base.title}>{title}</Text><Text style={[base.muted, { marginTop: 5 }]}>{sub}</Text></View><View style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: '#e7edfb', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} color={palette.blue} size={24}/></View></View>;
}
export function DemoNotice() {
  return <View style={{ flexDirection: 'row', gap: 9, alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, borderRadius: 12, backgroundColor: '#e9eef9' }}><Icon name="eye" size={17} color="#6378a2"/><Text style={{ flex: 1, fontSize: 12, fontWeight: '500', color: '#586d92', lineHeight: 18 }}>DEMO MODU · Gerçek cihaza bağlı değil</Text></View>;
}
export function SectionTitle({ title, sub, right }: { title: string; sub?: string; right?: React.ReactNode }) {
  return <View style={base.between}><View style={{ flex: 1 }}><Text accessibilityRole="header" style={base.h2}>{title}</Text>{sub && <Text style={[base.muted, { marginTop: 4 }]}>{sub}</Text>}</View>{right}</View>;
}
export function Badge({ text, tone = 'blue', icon }: { text: string; tone?: 'blue' | 'green' | 'amber' | 'neutral'; icon?: IconName }) {
  const colors = { blue: [palette.blueLight, palette.blue], green: [palette.greenLight, palette.green], amber: [palette.amberLight, palette.amber], neutral: ['#eef1f5', palette.muted] }[tone];
  return <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 6, paddingHorizontal: 9, borderRadius: 9, backgroundColor: colors[0], alignSelf: 'flex-start' }}>{icon && <Icon name={icon} color={colors[1]} size={13}/>}<Text style={{ fontSize: 12, fontWeight: '600', color: colors[1] }}>{text}</Text></View>;
}
export function Button({ label, onPress, icon, secondary, disabled, danger, style }: { label: string; onPress: () => void; icon?: IconName; secondary?: boolean; disabled?: boolean; danger?: boolean; style?: StyleProp<ViewStyle> }) {
  const color = secondary ? palette.ink : '#fff';
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: !!disabled }} disabled={disabled} onPress={onPress} style={({ pressed }) => [{ minHeight: 50, paddingHorizontal: 18, paddingVertical: 13, borderRadius: 14, flexDirection: 'row', gap: 9, alignItems: 'center', justifyContent: 'center', backgroundColor: secondary ? '#f1f4f8' : danger ? palette.red : palette.blue, opacity: disabled ? .42 : pressed ? .8 : 1 }, style]}>{icon && <Icon name={icon} color={color} size={19}/>}<Text style={{ color, fontSize: 15, fontWeight: '600', textAlign: 'center' }}>{label}</Text></Pressable>;
}
export function IconButton({ name, label, onPress }: { name: IconName; label: string; onPress: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => ({ width: 42, height: 42, borderRadius: 13, backgroundColor: pressed ? '#e2e9f5' : '#f0f3f8', alignItems: 'center', justifyContent: 'center' })}><Icon name={name} size={20}/></Pressable>;
}
export function useNow() { const [now, setNow] = useState(Date.now); useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []); return now; }
export function ago(at: number, now: number) { const seconds = Math.max(0, Math.floor((now - at) / 1000)); return seconds < 5 ? 'Az önce' : seconds < 60 ? `${seconds} sn önce` : `${Math.floor(seconds / 60)} dk önce`; }
export function time(at: number) { return new Intl.DateTimeFormat('tr-TR', { hour: '2-digit', minute: '2-digit' }).format(at); }
