import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { CarArt, Icon } from '../components/art';
import { CommandSheet } from '../components/command-sheet';
import { Badge, base, DemoNotice, Header, IconButton, palette, Screen, SectionTitle, useNow, ago } from '../components/ui';
import { connectionLabels, vehicle, type Command } from '../domain/vehicle';
import { useVehicle } from '../state/vehicle-context';

export default function Home() {
  const { state, device } = useVehicle();
  const [command, setCommand] = useState<Command | null>(null);
  const [feedback, setFeedback] = useState('');
  const now = useNow();
  const t = state.telemetry;
  const running = t.engine === 'running';
  const unavailable = state.connection === 'offline' || !!state.pending;
  const remaining = state.engineUntil ? Math.max(0, Math.ceil((state.engineUntil - now) / 1000)) : 0;
  const duration = `${Math.floor(remaining / 60).toString().padStart(2, '0')}:${(remaining % 60).toString().padStart(2, '0')}`;
  return <Screen>
    <Header title="Aracınız, elinizin altında." sub="İlk aşama: Bluetooth ile kapı ve motor kontrolü."/>
    <DemoNotice/>
    <LinearGradient colors={['#263a55', '#111d30', '#0b1526']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ borderRadius: 26, padding: 22, paddingBottom: 16, overflow: 'hidden' }}>
      <View style={{ position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: '#648cff', opacity: .09, right: -40, top: 0 }}/>
      <View style={base.between}><View><Text style={{ color: '#99abc4', fontSize: 12, letterSpacing: 1.4, fontWeight: '600' }}>BENİM ARACIM</Text><Text style={{ color: '#fff', fontSize: 25, fontWeight: '700', letterSpacing: -.8, marginTop: 7 }}>{vehicle.name}</Text></View><View style={{ width: 38, height: 38, borderRadius: 13, backgroundColor: 'rgba(255,255,255,.09)', alignItems: 'center', justifyContent: 'center' }}><Icon name={t.locked ? 'lock' : 'unlock'} color={t.locked ? '#bfe990' : '#f4d396'} size={19}/></View></View>
      <Text style={{ color: '#afbdd0', fontSize: 13, marginTop: 5 }}>{vehicle.model}</Text>
      <View style={{ marginHorizontal: -17, marginTop: -5, marginBottom: -4 }}><CarArt running={running}/></View>
      <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,.10)', marginBottom: 14 }}/>
      <View style={base.between}><View style={[base.row, { gap: 7 }]}><View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: running ? '#bce88d' : '#8493aa' }}/><Text style={{ color: '#e6ecf5', fontSize: 13 }}>{running ? `Motor çalışıyor · ${duration}` : 'Motor kapalı'}</Text></View><Text style={{ color: '#afbdd0', fontSize: 13 }}>Vites {t.gear} · {t.locked ? 'Kilitli' : 'Kilit açık'}</Text></View>
    </LinearGradient>

    <View style={{ gap: 14 }}>
      <SectionTitle title="Hızlı kontrol" right={<Badge text="Simülasyon" tone="neutral"/>}/>
      <View style={{ flexDirection: 'row', gap: 12 }}>
        {([{ name: 'lock', title: 'Kilitle', icon: 'lock', selected: t.locked }, { name: 'unlock', title: 'Kilidi aç', icon: 'unlock', selected: !t.locked }] as const).map(action => <Pressable key={action.name} accessibilityRole="button" accessibilityLabel={action.title} accessibilityState={{ disabled: unavailable || action.selected }} disabled={unavailable || action.selected} onPress={() => setCommand(action.name)} style={({ pressed }) => ({ flex: 1, borderWidth: 1, borderColor: action.selected ? '#cddcfb' : palette.line, borderRadius: 19, paddingVertical: 19, paddingHorizontal: 18, backgroundColor: action.selected ? '#edf3ff' : '#fff', opacity: unavailable ? .5 : pressed ? .7 : 1, flexDirection: 'row', alignItems: 'center', gap: 11 })}><Icon name={action.icon} size={25} color={action.selected ? palette.blue : '#6e7b8e'}/><View><Text style={{ color: action.selected ? palette.blue : palette.ink, fontSize: 16, fontWeight: '600' }}>{action.title}</Text><Text style={{ color: '#8291a6', fontSize: 11, marginTop: 4 }}>{action.selected ? 'Örnek durum' : 'Demo komutu'}</Text></View>{action.selected && <View style={{ marginLeft: 'auto' }}><Icon name="check" size={15} color={palette.blue}/></View>}</Pressable>)}
      </View>
      <Pressable accessibilityRole="button" accessibilityLabel={running ? 'Motoru durdur' : 'Motoru çalıştır'} accessibilityState={{ disabled: unavailable }} disabled={unavailable} onPress={() => setCommand(running ? 'stop' : 'start')} style={({ pressed }) => ({ backgroundColor: running ? '#e9f4ed' : '#fff', borderColor: running ? '#d0e5d6' : palette.line, borderWidth: 1, borderRadius: 22, padding: 19, flexDirection: 'row', alignItems: 'center', gap: 15, opacity: unavailable ? .5 : pressed ? .75 : 1 })}>
        <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: running ? '#d8edcb' : '#eaf0ff', borderWidth: 1, borderColor: running ? '#c4ddb6' : '#d9e3ff', alignItems: 'center', justifyContent: 'center' }}><Icon name="power" color={running ? '#467b39' : palette.blue} size={26}/></View>
        <View style={{ flex: 1 }}><Text style={{ color: palette.ink, fontSize: 17, fontWeight: '700' }}>{running ? 'Motoru durdur' : 'Motoru çalıştır'}</Text><Text style={[base.muted, { fontSize: 13, marginTop: 4 }]}>{running ? 'Örnek çalışma süresi 10 dakika' : 'Emniyet kontrolüyle demo başlatma'}</Text></View><Icon name="chevron" size={18} color="#93a0b2"/>
      </Pressable>
    </View>

    <View style={{ gap: 14 }}>
      <SectionTitle title="Araç durumu" sub={`Örnek veriler · ${ago(t.at, now)}`} right={<IconButton name="refresh" label="Araç durumunu yenile" onPress={() => setFeedback(device.refresh().message)}/>}/>
      {feedback !== '' && <Text accessibilityLiveRegion="polite" style={[base.muted, { color: palette.blue }]}>{feedback}</Text>}
      <View style={{ flexDirection: 'row', gap: 12 }}><Metric icon="battery" label="Akü gerilimi" value={`${t.battery.toFixed(1)} V`} note={t.battery < 11.8 ? 'Düşük · Demo' : 'Normal · Demo'} warning={t.battery < 11.8}/><Metric icon="fuel" label="Yakıt seviyesi" value={`%${t.fuel}`} note="Örnek gösterge"/></View>
      <Pressable accessibilityRole="button" accessibilityLabel="Cihaz bağlantısını yönet" onPress={() => router.push('/cihaz')} style={[base.card, { padding: 16, flexDirection: 'row', alignItems: 'center', gap: 13 }]}><View style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: palette.blueLight, alignItems: 'center', justifyContent: 'center' }}><Icon name={state.connection === 'bluetooth' ? 'bluetooth' : 'signal'} color={palette.blue}/></View><View style={{ flex: 1 }}><Text style={{ fontWeight: '600', fontSize: 15, color: palette.ink }}>{connectionLabels[state.connection]}</Text><Text style={[base.muted, { fontSize: 12 }]}>{state.connection === 'offline' ? 'Demo bağlantısı kapalı' : 'Simüle bağlantı · Gerçek cihaz yok'}</Text></View><Icon name="chevron" size={17}/></Pressable>
    </View>

    <View style={{ gap: 14 }}><SectionTitle title="Son işlemler" right={<Pressable accessibilityRole="button" accessibilityLabel="Tüm işlemleri gör" onPress={() => router.push('/gecmis')}><Text style={{ color: palette.blue, fontSize: 14, fontWeight: '600' }}>Tümünü gör</Text></Pressable>}/><View style={[base.card, { gap: 17, padding: 17 }]}>{state.events.slice(0, 2).map(e => <View key={e.id} style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}><View style={{ width: 35, height: 35, backgroundColor: e.ok ? palette.greenLight : '#fff0f0', borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}><Icon name={e.ok ? 'check' : 'alert'} size={17} color={e.ok ? palette.green : palette.red}/></View><View style={{ flex: 1 }}><Text style={{ fontSize: 14, color: palette.ink, fontWeight: '500' }}>{e.title}</Text><Text style={{ fontSize: 12, color: palette.muted, marginTop: 3 }}>{ago(e.at, now)} · Demo</Text></View></View>)}</View></View>
    {command && <CommandSheet key={command} command={command} close={() => setCommand(null)}/>}
  </Screen>;
}
function Metric({ icon, label, value, note, warning = false }: { icon: 'battery' | 'fuel'; label: string; value: string; note: string; warning?: boolean }) {
  return <View style={[base.card, { flex: 1, padding: 17, gap: 10 }]}><View style={base.between}><Text style={{ fontSize: 12, color: palette.muted }}>{label}</Text><Icon name={icon} size={19} color={warning ? palette.amber : '#7a8da9'}/></View><Text style={{ color: palette.ink, fontSize: 25, fontWeight: '700', letterSpacing: -.7 }}>{value}</Text><Text style={{ fontSize: 11, color: warning ? palette.amber : palette.muted }}>{note}</Text></View>;
}
