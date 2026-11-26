import { useState } from 'react';
import { Pressable, Switch, Text, View } from 'react-native';
import { Icon, type IconName } from '../components/art';
import { Badge, base, Button, DemoNotice, Header, palette, Screen, SectionTitle } from '../components/ui';
import { connectionLabels, vehicle, type Connection } from '../domain/vehicle';
import { useVehicle } from '../state/vehicle-context';

export default function Device() {
  const { state, device } = useVehicle();
  const [message, setMessage] = useState('');
  const [testing, setTesting] = useState(false);
  async function check() { setTesting(true); setMessage('Demo bağlantısı kontrol ediliyor…'); await new Promise(resolve => setTimeout(resolve, 700)); const connection = device.getSnapshot().connection; setMessage(connection === 'offline' ? 'Demo bağlantısı kapalı. Komutlar gönderilmiyor.' : `${connectionLabels[connection]} demo akışı hazır. Gerçek cihaza bağlantı kurulmadı.`); setTesting(false); }
  return <Screen>
    <Header title="Bağlantı ve cihaz" sub="İlk prototip: Bluetooth ile yakın kontrol." icon="device"/>
    <DemoNotice/>
    <View style={[base.card, { gap: 16 }]}><View style={base.between}><View style={{ width: 52, height: 52, borderRadius: 17, backgroundColor: '#ebf0fa', alignItems: 'center', justifyContent: 'center' }}><Icon name="device" color={palette.blue} size={27}/></View><Badge text="Demo cihazı" tone="blue"/></View><View><Text style={[base.h2, { fontSize: 21 }]}>{vehicle.device}</Text><Text style={[base.muted, { marginTop: 5 }]}>Renault Fluence · Kontak anahtarlı</Text></View><Text style={base.muted}>İlk hedef, ESP32 ile Bluetooth üzerinden kilitleme, kilit açma ve motor kontrolü. Bu sürüm simülasyondur; kartlara yazılım yüklenmedi ve gerçek Bluetooth bağlantısı kurulmadı.</Text></View>
    <View style={{ gap: 13 }}><SectionTitle title="Demo bağlantısını seçin" sub="Bluetooth akışını ve bağlantı kaybını deneyin."/>
      {([{ id: 'bluetooth', icon: 'bluetooth', title: 'Bluetooth', sub: 'ESP32 · İlk aşama · Simülasyon' }, { id: 'offline', icon: 'close', title: 'Çevrimdışı', sub: 'Bağlantı kaybını test edin' }] as const).map(mode => <Pressable key={mode.id} accessibilityRole="radio" accessibilityLabel={mode.title} accessibilityState={{ checked: state.connection === mode.id }} onPress={() => { device.setConnection(mode.id as Connection); setMessage(''); }} style={[base.card, { padding: 17, flexDirection: 'row', gap: 14, alignItems: 'center', borderColor: state.connection === mode.id ? '#bcd0ff' : palette.line, backgroundColor: state.connection === mode.id ? '#f0f5ff' : '#fff' }]}><Icon name={mode.icon} color={state.connection === mode.id ? palette.blue : palette.muted} size={24}/><View style={{ flex: 1 }}><Text style={{ fontSize: 16, fontWeight: '600', color: palette.ink }}>{mode.title}</Text><Text style={{ fontSize: 12, color: palette.muted, marginTop: 5 }}>{mode.sub}</Text></View><View style={{ width: 21, height: 21, borderRadius: 11, borderWidth: state.connection === mode.id ? 6 : 1.5, borderColor: state.connection === mode.id ? palette.blue : '#c5cfde' }}/></Pressable>)}
      <Button label={testing ? 'Kontrol ediliyor…' : 'Demo bağlantısını kontrol et'} disabled={testing} secondary icon="radio" onPress={check}/>
      {!!message && <Text accessibilityLiveRegion="polite" style={[base.muted, { color: palette.blue }]}>{message}</Text>}
    </View>
    <View style={{ gap: 14 }}><SectionTitle title="Donanımlarınız" sub="Paylaştığınız kartlara göre hazırlandı."/>
      <Hardware icon="bluetooth" title="ESP32 kontrol kartı" detail="Bluetooth LE; kullanılacak kartın tam modeli doğrulanacak" tag="Kart seçimi" pending/>
      <Hardware icon="pin" title="SIM808 · Sonraki aşama" detail="2G / GPRS + GPS; ilk Bluetooth testinde kullanılmayacak" tag="Sonraya bırakıldı" pending/>
      <Hardware icon="signal" title="SIM800L · Alternatif" detail="2G / GPRS; ilk Bluetooth testinde kullanılmayacak" tag="Sonraya bırakıldı" pending/>
      <Hardware icon="battery" title="Korumalı güç devresi" detail="Araç beslemesi ve akü koruması" tag="Elinizde mevcut"/>
      <Hardware icon="car" title="Araç kontrol arayüzü" detail="Kilit ve çalıştırma için Fluence uyumu doğrulanacak" tag="Seçilmedi" pending/>
    </View>
    <View style={[base.card, { backgroundColor: '#fdf7e9', borderColor: '#f1e6cd', gap: 10 }]}><View style={[base.row, { gap: 9 }]}><Icon name="shield" color={palette.amber}/><Text style={[base.h2, { fontSize: 16 }]}>İlk gerçek test</Text></View><Text style={[base.muted, { color: '#8b744e' }]}>Önce telefon ve ESP32 arasında yetkili Bluetooth komutlarını araçtan bağımsız doğrulayacağız. Araçta kilit ve motor kontrolü için Fluence’e uygun arayüz ve durum geri bildirimleri seçilecek. GSM, SIM kart ve konum bu aşamanın koşulu değil.</Text></View>
    <View style={{ gap: 13 }}><SectionTitle title="Emniyet senaryolarını deneyin" sub="Bu anahtarlar yalnız örnek sensör verisini değiştirir."/><View style={[base.card, { gap: 20 }]}>
      <Scenario label="Kaput açık" sub="Çalıştırma engellenir" value={!state.telemetry.hoodClosed} onChange={v => device.setScenario({ hoodClosed: !v })}/>
      <Scenario label="Vites P dışında" sub="Örnek hız 5 km/sa · Komutlar engellenir" value={state.telemetry.gear !== 'P'} onChange={v => device.setScenario({ gear: v ? 'D' : 'P' })}/>
      <Scenario label="Park freni bırakılmış" sub="Çalıştırma engellenir" value={!state.telemetry.handbrake} onChange={v => device.setScenario({ handbrake: !v })}/>
      <Scenario label="Akü gerilimi düşük" sub="Örnek gerilim 10,8 V" value={state.telemetry.battery < 11.8} onChange={v => device.setScenario({ battery: v ? 10.8 : 12.6 })}/>
    </View></View>
    <Button label="Demoyu başlangıca döndür" secondary icon="refresh" onPress={() => { device.reset(); setMessage('Demo başlangıç durumuna döndürüldü.'); }}/>
    <Text style={[base.muted, { textAlign: 'center', fontSize: 12 }]}>ARAÇ / KONTROL · Taslak sürüm 0.1.0</Text>
  </Screen>;
}
function Hardware({ icon, title, detail, tag, pending = false }: { icon: IconName; title: string; detail: string; tag: string; pending?: boolean }) {
  return <View style={[base.card, { padding: 17, gap: 11 }]}><View style={[base.row, { gap: 12 }]}><Icon name={icon} color={pending ? palette.amber : palette.blue}/><Text style={{ flex: 1, fontSize: 16, fontWeight: '600', color: palette.ink }}>{title}</Text></View><Text style={base.muted}>{detail}</Text><Badge text={tag} tone={pending ? 'amber' : 'green'}/></View>;
}
function Scenario({ label, sub, value, onChange }: { label: string; sub: string; value: boolean; onChange: (v: boolean) => void }) {
  return <View style={[base.between, { gap: 12 }]}><View style={{ flex: 1 }}><Text style={{ fontSize: 15, color: palette.ink, fontWeight: '500' }}>{label}</Text><Text style={{ fontSize: 12, color: palette.muted, lineHeight: 18, marginTop: 4 }}>{sub}</Text></View><Switch accessibilityLabel={label} value={value} onValueChange={onChange} trackColor={{ false: '#dce3ec', true: '#638af4' }} thumbColor="#fff"/></View>;
}
