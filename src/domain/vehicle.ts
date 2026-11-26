export type Connection = 'bluetooth' | 'internet' | 'offline';
export type Command = 'lock' | 'unlock' | 'start' | 'stop';
export type VehicleEvent = { id: string; at: number; title: string; detail: string; kind: 'command' | 'connection' | 'system'; ok: boolean };
export type Telemetry = {
  at: number; locked: boolean; engine: 'off' | 'running'; battery: number;
  fuel: number; speed: number; gear: 'P' | 'D'; handbrake: boolean;
  hoodClosed: boolean; doorsClosed: boolean;
};
export type Snapshot = {
  demo: true; connection: Connection; pending: Command | null;
  telemetry: Telemetry; engineUntil: number | null;
  location: { latitude: number; longitude: number; at: number; label: string };
  events: VehicleEvent[];
};
export const vehicle = { name: 'Renault Fluence', model: '2016 · 1.5 dCi · Otomatik', ignition: 'Kontak anahtarlı', device: 'AK-DEMO-001' };
export const commandLabels: Record<Command, string> = { lock: 'Kapıları kilitle', unlock: 'Kilidi aç', start: 'Motoru çalıştır', stop: 'Motoru durdur' };
export const connectionLabels: Record<Connection, string> = { bluetooth: 'Bluetooth', internet: 'GPRS / İnternet', offline: 'Çevrimdışı' };
export function initialSnapshot(now: number): Snapshot {
  return {
    demo: true, connection: 'bluetooth', pending: null, engineUntil: null,
    telemetry: { at: now, locked: true, engine: 'off', battery: 12.6, fuel: 64, speed: 0, gear: 'P', handbrake: true, hoodClosed: true, doorsClosed: true },
    location: { latitude: 39.7505, longitude: 37.015, at: now, label: 'Cumhuriyet Meydanı, Sivas' },
    events: [{ id: 'welcome', at: now, title: 'Demo kullanıma hazır', detail: 'Örnek araç verileri yüklendi. Gerçek cihaza bağlantı yok.', kind: 'system', ok: true }],
  };
}

/** Gerçek cihazda da uygulanması gereken koşulların yalnız demo karşılığıdır. */
export function commandBlock(snapshot: Snapshot, command: Command, now: number, outdoors = false): string | null {
  const t = snapshot.telemetry;
  if (snapshot.connection === 'offline') return 'Bağlantı kapalı. Cihaz ekranından bir demo bağlantısı seçin.';
  if (!Number.isFinite(t.at) || now - t.at > 30_000 || t.at - now > 5_000) return 'Araç durumu güncel değil. Önce durumu yenileyin.';
  if (t.speed !== 0 || t.gear !== 'P') return 'Araç park halinde ve vites P konumunda olmalı.';
  if (command === 'lock' && !t.doorsClosed) return 'Kapılardan biri açık. Önce tüm kapılar kapatılmalı.';
  if (command === 'start') {
    if (t.engine !== 'off') return 'Motor zaten çalışıyor.';
    if (!t.handbrake) return 'Park freni devrede olmalı.';
    if (!t.hoodClosed) return 'Kaput açıkken motor çalıştırılamaz.';
    if (!t.doorsClosed || !t.locked) return 'Tüm kapılar kapalı ve kilitli olmalı.';
    if (!Number.isFinite(t.battery) || t.battery < 11.8) return 'Akü gerilimi düşük. Motor çalıştırma engellendi.';
    if (!outdoors) return 'Aracın açık havada olduğunu doğrulayın.';
  }
  if (command === 'stop' && t.engine !== 'running') return 'Motor zaten kapalı.';
  return null;
}

/** Fiziksel I/O, Bluetooth veya ağ kodu içermez. Gerçek taşıma katmanı ayrı geliştirilir. */
export class DemoVehicle {
  private state: Snapshot;
  private listeners = new Set<() => void>();
  private epoch = 0;
  private counter = 0;
  private request = 0;
  private now: () => number;
  private pause: (ms: number) => Promise<void>;
  constructor(options: { now?: () => number; pause?: (ms: number) => Promise<void> } = {}) {
    this.now = options.now ?? Date.now;
    this.pause = options.pause ?? ((ms) => new Promise(resolve => setTimeout(resolve, ms)));
    this.state = initialSnapshot(this.now());
  }
  getSnapshot = () => this.state;
  subscribe = (listener: () => void) => { this.listeners.add(listener); return () => { this.listeners.delete(listener); }; };
  private write(patch: Partial<Snapshot>) { this.state = { ...this.state, ...patch }; this.listeners.forEach(listener => listener()); }
  private event(title: string, detail: string, kind: VehicleEvent['kind'] = 'command', ok = true) {
    const entry = { id: `demo-${++this.counter}`, at: this.now(), title, detail, kind, ok };
    this.write({ events: [entry, ...this.state.events].slice(0, 100) });
  }
  setConnection(connection: Connection) {
    if (connection === this.state.connection) return;
    this.epoch++;
    this.write({ connection });
    this.event(connection === 'offline' ? 'Demo bağlantısı kapatıldı' : `${connectionLabels[connection]} simülasyonu seçildi`, 'Bu seçim gerçek donanımla bağlantı kurmaz.', 'connection');
  }
  refresh(): { ok: boolean; message: string } {
    if (this.state.connection === 'offline') return { ok: false, message: 'Bağlantı kapalı. Önce bir demo bağlantısı seçin.' };
    this.write({ telemetry: { ...this.state.telemetry, at: this.now() }, location: { ...this.state.location, at: this.now() } });
    this.event('Örnek araç durumu yenilendi', `${connectionLabels[this.state.connection]} simülasyonu · GPS donanımından veri alınmadı.`, 'system');
    return { ok: true, message: 'Örnek araç verileri yenilendi.' };
  }
  setScenario(patch: Partial<Pick<Telemetry, 'gear' | 'hoodClosed' | 'handbrake' | 'battery' | 'doorsClosed'>>) {
    this.write({ telemetry: { ...this.state.telemetry, ...patch, speed: patch.gear === 'D' ? 5 : patch.gear === 'P' ? 0 : this.state.telemetry.speed, at: this.now() } });
    this.event('Demo senaryosu değiştirildi', 'Emniyet verileri test amacıyla güncellendi; sensör verisi değildir.', 'system');
  }
  reset() { this.epoch++; this.request++; this.write(initialSnapshot(this.now())); }
  clearEvents() { this.write({ events: [] }); this.event('Geçmiş temizlendi', 'Yalnızca bu demo oturumundaki kayıtlar temizlendi.', 'system'); }
  tick() {
    if (this.state.engineUntil && this.now() >= this.state.engineUntil) {
      if (this.state.telemetry.gear === 'P' && this.state.telemetry.speed === 0) {
        this.write({ telemetry: { ...this.state.telemetry, engine: 'off', at: this.now() }, engineUntil: null });
        this.event('Demo çalışma süresi doldu', 'Park halindeki örnek motor durduruldu.');
      } else {
        this.write({ engineUntil: null });
        this.event('Sürüşe müdahale edilmedi', 'Örnek araç park halinde olmadığı için zamanlayıcı motoru durdurmadı.', 'system');
      }
    }
  }
  async send(command: Command, outdoors = false): Promise<{ ok: boolean; message: string }> {
    if (this.state.pending) return { ok: false, message: 'Önceki demo işleminin tamamlanmasını bekleyin.' };
    const error = commandBlock(this.state, command, this.now(), outdoors);
    if (error) { this.event('İşlem engellendi', error, 'command', false); return { ok: false, message: error }; }
    const epoch = this.epoch;
    const request = ++this.request;
    const expiresAt = this.now() + 5_000;
    this.write({ pending: command });
    try {
      await this.pause(command === 'start' ? 1600 : 650);
      if (request !== this.request) return { ok: false, message: 'Demo yeniden başlatıldığı için işlem iptal edildi.' };
      const failed = epoch !== this.epoch ? 'Bağlantı değişti. Bekleyen komut uygulanmadı.'
        : this.now() >= expiresAt ? 'Komutun süresi doldu. Yeniden onaylayın.'
        : commandBlock(this.state, command, this.now(), outdoors);
      if (failed) { this.event('İşlem uygulanmadı', failed, 'command', false); return { ok: false, message: failed }; }
      const telemetry = { ...this.state.telemetry, at: this.now() };
      if (command === 'lock') telemetry.locked = true;
      if (command === 'unlock') telemetry.locked = false;
      if (command === 'start') telemetry.engine = 'running';
      if (command === 'stop') telemetry.engine = 'off';
      this.write({ telemetry, ...(command === 'start' ? { engineUntil: this.now() + 600_000 } : command === 'stop' ? { engineUntil: null } : {}) });
      const message = { lock: 'Kapılar demo içinde kilitlendi.', unlock: 'Kilit demo içinde açıldı.', start: 'Motor demo içinde çalıştırıldı.', stop: 'Motor demo içinde durduruldu.' }[command];
      this.event(commandLabels[command], `${message} Gerçek araca komut gönderilmedi.`);
      return { ok: true, message };
    } finally { if (request === this.request) this.write({ pending: null }); }
  }
}
