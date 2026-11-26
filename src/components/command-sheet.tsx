import { useState } from 'react';
import { ActivityIndicator, Modal, Pressable, Text, View } from 'react-native';
import { commandBlock, commandLabels, connectionLabels, type Command } from '../domain/vehicle';
import { useVehicle } from '../state/vehicle-context';
import { Icon } from './art';
import { Badge, base, Button, IconButton, palette, useNow } from './ui';

export function CommandSheet({ command, close }: { command: Command; close: () => void }) {
  const { state, device } = useVehicle();
  const [outdoors, setOutdoors] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  const now = useNow();
  const block = commandBlock(state, command, now, true);
  const pending = !!state.pending;
  const icon = command === 'lock' ? 'lock' : command === 'unlock' ? 'unlock' : 'power';
  async function send() { setResult(await device.send(command, outdoors)); }
  return <Modal visible transparent animationType="fade" onRequestClose={() => { if (!pending) close(); }}>
    <View style={{ flex: 1, backgroundColor: 'rgba(12,24,43,.55)', justifyContent: 'flex-end', alignItems: 'center' }}>
      <Pressable accessibilityLabel="İşlemi iptal et" accessibilityRole="button" disabled={pending} onPress={close} style={{ position: 'absolute', inset: 0 }}/>
      <View accessibilityViewIsModal style={{ width: '100%', maxWidth: 500, padding: 26, paddingBottom: 34, backgroundColor: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30, gap: 19 }}>
        <View style={base.between}><Badge text="DEMO İŞLEMİ" tone="amber"/>{!pending && <IconButton name="close" label="Pencereyi kapat" onPress={close}/>}</View>
        <View style={{ width: 64, height: 64, borderRadius: 22, backgroundColor: result?.ok ? palette.greenLight : palette.blueLight, alignItems: 'center', justifyContent: 'center' }}>{pending ? <ActivityIndicator size="large" color={palette.blue}/> : <Icon name={result ? result.ok ? 'check' : 'alert' : icon} size={29} color={result?.ok ? palette.green : palette.blue}/>}</View>
        <View><Text accessibilityRole="header" style={[base.title, { fontSize: 24 }]}>{result ? result.ok ? 'Demo işlemi tamamlandı' : 'İşlem uygulanmadı' : pending ? 'Demo komutu işleniyor…' : commandLabels[command]}</Text><Text style={[base.body, { color: palette.muted, marginTop: 9 }]}>{result?.message ?? 'Bu işlem yalnızca örnek araç durumunu değiştirir. Gerçek araca komut gönderilmez.'}</Text></View>
        {!result && <>
          <View style={[base.card, { padding: 15, borderRadius: 15, backgroundColor: '#f7f9fc', gap: 10 }]}><View style={base.between}><Text style={base.muted}>Bağlantı</Text><Text style={[base.body, { fontSize: 14, fontWeight: '600' }]}>{connectionLabels[state.connection]} · Demo</Text></View>{command === 'start' && <><View style={base.between}><Text style={base.muted}>Vites / park freni</Text><Text style={[base.body, { fontSize: 14, fontWeight: '600' }]}>{state.telemetry.gear} / {state.telemetry.handbrake ? 'Devrede' : 'Kapalı'}</Text></View><View style={base.between}><Text style={base.muted}>Kaput</Text><Text style={[base.body, { fontSize: 14, fontWeight: '600' }]}>{state.telemetry.hoodClosed ? 'Kapalı' : 'Açık'}</Text></View><Text style={{ fontSize: 12, color: palette.muted, lineHeight: 18 }}>Emniyet bilgileri örnektir; gerçek sensörlerden okunmuyor.</Text></>}</View>
          {command === 'start' && <Pressable accessibilityRole="checkbox" accessibilityLabel="Aracın açık havada olduğunu doğruluyorum" accessibilityState={{ checked: outdoors, disabled: pending }} disabled={pending} onPress={() => setOutdoors(!outdoors)} style={{ flexDirection: 'row', gap: 11, alignItems: 'flex-start' }}><View style={{ width: 23, height: 23, borderRadius: 7, borderWidth: 1.5, borderColor: outdoors ? palette.blue : '#bcc8d9', backgroundColor: outdoors ? palette.blue : '#fff', justifyContent: 'center', alignItems: 'center' }}>{outdoors && <Icon name="check" size={16} color="#fff"/>}</View><Text style={[base.body, { flex: 1, fontSize: 15, lineHeight: 22 }]}>Aracın açık havada olduğunu doğruluyorum.</Text></Pressable>}
          {block && <View style={{ padding: 13, backgroundColor: '#fff0f0', borderRadius: 12, gap: 10 }}><Text accessibilityRole="alert" style={{ color: palette.red, fontSize: 14, lineHeight: 21 }}>{block}</Text>{now - state.telemetry.at > 30_000 && <Button label="Örnek durumu yenile" secondary onPress={() => device.refresh()}/>}</View>}
        </>}
        {result ? <Button label="Tamam" onPress={close}/> : <View style={{ gap: 10 }}><Button label={pending ? 'İşleniyor…' : 'Simülasyonu onayla'} disabled={pending || !!block || (command === 'start' && !outdoors)} onPress={send} icon={pending ? undefined : icon}/><Button label="Vazgeç" secondary disabled={pending} onPress={close}/></View>}
      </View>
    </View>
  </Modal>;
}
