import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Icon } from '../components/art';
import { Badge, base, Button, DemoNotice, Header, palette, Screen, time, useNow, ago } from '../components/ui';
import { useVehicle } from '../state/vehicle-context';
import type { VehicleEvent } from '../domain/vehicle';

export default function History() {
  const { state, device } = useVehicle();
  const [filter, setFilter] = useState<'all' | VehicleEvent['kind']>('all');
  const now = useNow();
  const events = state.events.filter(e => filter === 'all' || e.kind === filter);
  return <Screen>
    <Header title="İşlem geçmişi" sub="Kontrollerinizin açık ve anlaşılır kaydı." icon="clock"/>
    <DemoNotice/>
    <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>{([{ id: 'all', text: 'Tümü' }, { id: 'command', text: 'Komutlar' }, { id: 'connection', text: 'Bağlantı' }] as const).map(f => <Pressable key={f.id} accessibilityRole="button" accessibilityState={{ selected: filter === f.id }} onPress={() => setFilter(f.id)} style={{ paddingHorizontal: 17, paddingVertical: 11, borderRadius: 12, backgroundColor: filter === f.id ? palette.blue : '#fff', borderWidth: 1, borderColor: filter === f.id ? palette.blue : palette.line }}><Text style={{ fontSize: 14, fontWeight: '600', color: filter === f.id ? '#fff' : palette.muted }}>{f.text}</Text></Pressable>)}</View>
    <View style={base.between}><Text style={base.h2}>Bu demo oturumu</Text><Badge text={`${events.length} kayıt`} tone="neutral"/></View>
    {events.length === 0 ? <View style={[base.card, { alignItems: 'center', paddingVertical: 40, gap: 12 }]}><Icon name="clock" size={36} color="#a8b6ca"/><Text style={base.h2}>Henüz işlem yok</Text><Text style={[base.muted, { textAlign: 'center' }]}>Seçtiğiniz kategorideki demo işlemleri burada görünecek.</Text></View> : <View style={[base.card, { padding: 20 }]}>{events.map((e, i) => <View key={e.id} style={{ flexDirection: 'row', gap: 14, paddingBottom: i === events.length - 1 ? 0 : 24 }}>
      <View style={{ alignItems: 'center', width: 37 }}><View style={{ width: 37, height: 37, borderRadius: 13, backgroundColor: !e.ok ? '#fff0f0' : e.kind === 'connection' ? palette.blueLight : palette.greenLight, alignItems: 'center', justifyContent: 'center', zIndex: 1 }}><Icon name={!e.ok ? 'shield' : e.kind === 'connection' ? 'bluetooth' : 'check'} size={18} color={!e.ok ? palette.red : e.kind === 'connection' ? palette.blue : palette.green}/></View>{i !== events.length - 1 && <View style={{ position: 'absolute', top: 37, bottom: -24, width: 1, backgroundColor: palette.line }}/>}</View>
      <View style={{ flex: 1, gap: 6 }}><View style={[base.between, { alignItems: 'flex-start', gap: 10 }]}><Text style={{ color: palette.ink, fontSize: 15, fontWeight: '600', flex: 1 }}>{e.title}</Text><Text style={{ fontSize: 12, color: palette.muted, paddingTop: 2 }}>{time(e.at)}</Text></View><Text style={[base.muted, { fontSize: 13, lineHeight: 20 }]}>{e.detail}</Text><Text style={{ fontSize: 11, color: '#8b98a9' }}>{ago(e.at, now)} · Simülasyon</Text></View>
    </View>)}</View>}
    <View style={{ gap: 12 }}><Text style={[base.muted, { textAlign: 'center' }]}>Kayıtlar yalnızca bu açık demo oturumunda tutulur. Uygulama yeniden açıldığında sıfırlanır.</Text><Button label="Demo geçmişini temizle" secondary onPress={() => { device.clearEvents(); setFilter('all'); }}/></View>
  </Screen>;
}
