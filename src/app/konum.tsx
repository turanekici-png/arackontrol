import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import * as Linking from 'expo-linking';
import { Icon, MapArt } from '../components/art';
import { ago, Badge, base, Button, DemoNotice, Header, IconButton, palette, Screen, SectionTitle, useNow } from '../components/ui';
import { useVehicle } from '../state/vehicle-context';

export default function Location() {
  const { state, device } = useVehicle();
  const [zoom, setZoom] = useState(1);
  const [message, setMessage] = useState('');
  const now = useNow();
  async function openMap() {
    try { await Linking.openURL(`https://www.openstreetmap.org/?mlat=${state.location.latitude}&mlon=${state.location.longitude}#map=17/${state.location.latitude}/${state.location.longitude}`); }
    catch { setMessage('Harita açılamadı. İnternet bağlantınızı kontrol edin.'); }
  }
  return <Screen>
    <Header title="Aracım nerede?" sub="Konum ve bağlantı bilgileri bir arada." icon="pin"/>
    <DemoNotice/>
    <View style={{ borderRadius: 25, overflow: 'hidden', borderWidth: 1, borderColor: '#dfe6ee', backgroundColor: '#e9eef2' }}>
      <MapArt zoom={zoom} height={355}/>
      <View style={{ position: 'absolute', top: 16, left: 16 }}><Badge text="Temsili harita" tone="neutral" icon="pin"/></View>
      <View style={{ position: 'absolute', bottom: 18, right: 16, gap: 8 }}><IconButton name="plus" label="Haritayı yakınlaştır" onPress={() => setZoom(Math.min(1.8, zoom + .2))}/><IconButton name="minus" label="Haritayı uzaklaştır" onPress={() => setZoom(Math.max(.8, zoom - .2))}/></View>
      <View style={{ position: 'absolute', bottom: 18, left: 16, backgroundColor: '#fff', borderRadius: 15, paddingVertical: 10, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', gap: 8 }}><Icon name="car" size={18} color={palette.blue}/><Text style={{ fontSize: 13, color: palette.ink, fontWeight: '600' }}>Renault Fluence · Demo</Text></View>
    </View>
    <View style={[base.card, { gap: 16 }]}>
      <View style={base.between}><Badge text="Örnek konum" tone="blue"/><Text style={base.muted}>{ago(state.location.at, now)}</Text></View>
      <View><Text style={[base.h2, { fontSize: 20 }]}>Cumhuriyet Meydanı</Text><Text style={[base.muted, { marginTop: 5 }]}>Sivas Merkez · Yalnızca gösterim amaçlı</Text></View>
      <View style={[base.between, { backgroundColor: '#f4f6fa', padding: 14, borderRadius: 13 }]}><Text style={{ color: palette.muted, fontSize: 13 }}>Koordinatlar</Text><Text style={{ color: palette.ink, fontSize: 13, fontVariant: ['tabular-nums'] }}>{state.location.latitude.toFixed(5)}, {state.location.longitude.toFixed(5)}</Text></View>
      <Text style={base.muted}>Bu nokta SIM808’den okunmadı. GPS bağlandığında gerçek konum, ölçüm zamanı ve konum doğruluğu burada gösterilecek.</Text>
      <Button label="Örnek konumu haritada aç" icon="navigation" onPress={openMap}/>
      <Button label="Örnek konumu yenile" secondary icon="refresh" onPress={() => setMessage(device.refresh().message)}/>
      {!!message && <Text accessibilityLiveRegion="polite" style={[base.muted, { color: palette.blue }]}>{message}</Text>}
    </View>
    <View style={{ gap: 13 }}><SectionTitle title="Konum kaynağı"/><View style={[base.card, { flexDirection: 'row', gap: 14, padding: 17 }]}><Icon name="radio" color={palette.blue} size={26}/><View style={{ flex: 1 }}><Text style={{ fontSize: 16, color: palette.ink, fontWeight: '600' }}>SIM808 · GPS + GPRS</Text><Text style={[base.muted, { marginTop: 5 }]}>GPS uydu konumunu, GPRS ise sunucuya veri aktarımını sağlayacak.</Text></View></View></View>
    <Pressable accessibilityRole="button" accessibilityLabel="Harita görünümünü sıfırla" onPress={() => setZoom(1)}><Text style={{ textAlign: 'center', color: palette.muted, fontSize: 13 }}>Harita görünümünü sıfırla</Text></Pressable>
  </Screen>;
}
