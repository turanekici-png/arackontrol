import { test } from 'node:test';
import assert from 'node:assert/strict';
import { commandBlock, DemoVehicle, initialSnapshot, type Telemetry } from '../src/domain/vehicle.ts';

const instant = () => Promise.resolve();
test('normal demo motoru çalıştırır, kapılar kilitli kalır', async () => {
  const d = new DemoVehicle({ pause: instant });
  assert.equal((await d.send('start', true)).ok, true);
  assert.equal(d.getSnapshot().telemetry.engine, 'running');
  assert.equal(d.getSnapshot().telemetry.locked, true);
  assert.ok(d.getSnapshot().engineUntil);
  assert.match(d.getSnapshot().events[0].detail, /Gerçek araca komut gönderilmedi/);
});
for (const [name, patch] of [
  ['kaput açık', { hoodClosed: false }], ['vites D', { gear: 'D' }], ['park freni kapalı', { handbrake: false }],
  ['düşük akü', { battery: 10.8 }], ['açık kapı', { doorsClosed: false }],
] as [string, Partial<Telemetry>][]) test(`${name}: çalıştırma engellenir`, async () => {
  const d = new DemoVehicle({ pause: instant });
  d.setScenario(patch);
  assert.equal((await d.send('start', true)).ok, false);
  assert.equal(d.getSnapshot().telemetry.engine, 'off');
});
test('açık hava onayı olmadan çalıştırılmaz', async () => {
  const d = new DemoVehicle({ pause: instant });
  assert.equal((await d.send('start')).ok, false);
});
test('kilidi açık araçta çalıştırma reddedilir; yeniden kilitleyince çalışır', async () => {
  const d = new DemoVehicle({ pause: instant });
  assert.equal((await d.send('unlock')).ok, true);
  assert.equal((await d.send('start', true)).ok, false);
  assert.equal((await d.send('lock')).ok, true);
  assert.equal((await d.send('start', true)).ok, true);
});
test('eski ve gelecek tarihli telemetri kabul edilmez', () => {
  const state = initialSnapshot(100_000);
  assert.match(commandBlock(state, 'unlock', 140_000) ?? '', /güncel değil/);
  assert.match(commandBlock(state, 'unlock', 90_000) ?? '', /güncel değil/);
});
test('çevrimdışı komutlar uygulanmaz', async () => {
  const d = new DemoVehicle({ pause: instant }); d.setConnection('offline');
  assert.equal((await d.send('unlock')).ok, false);
  assert.equal(d.getSnapshot().telemetry.locked, true);
  assert.equal(d.refresh().ok, false);
});
test('komut beklerken bağlantı değişirse eski komut uygulanmaz', async () => {
  let finish = () => {};
  const d = new DemoVehicle({ pause: () => new Promise(resolve => { finish = () => resolve(); }) });
  const p = d.send('unlock'); d.setConnection('internet'); finish();
  assert.equal((await p).ok, false);
  assert.equal(d.getSnapshot().telemetry.locked, true);
});
test('5 saniyeyi aşan komut sonradan uygulanmaz', async () => {
  let now = 100_000;
  const d = new DemoVehicle({ now: () => now, pause: async () => { now += 5_001; } });
  assert.match((await d.send('unlock')).message, /süresi doldu/);
  assert.equal(d.getSnapshot().telemetry.locked, true);
});
test('işlem sürerken açılan kaput son kontrolde çalıştırmayı engeller', async () => {
  let finish = () => {};
  const d = new DemoVehicle({ pause: () => new Promise(resolve => { finish = () => resolve(); }) });
  const p = d.send('start', true); d.setScenario({ hoodClosed: false }); finish();
  assert.equal((await p).ok, false);
  assert.equal(d.getSnapshot().telemetry.engine, 'off');
});
test('çift tıklama iki işlem başlatmaz', async () => {
  let finish = () => {};
  const d = new DemoVehicle({ pause: () => new Promise(resolve => { finish = () => resolve(); }) });
  const first = d.send('unlock');
  assert.equal((await d.send('start', true)).ok, false);
  finish(); assert.equal((await first).ok, true);
});
test('reset eski işlemi iptal eder ve yeni işlemin pending durumunu bozmaz', async () => {
  const finishes: (() => void)[] = [];
  const d = new DemoVehicle({ pause: () => new Promise(resolve => finishes.push(() => resolve())) });
  const old = d.send('unlock'); d.reset(); const fresh = d.send('start', true);
  finishes[0](); assert.equal((await old).ok, false);
  assert.equal(d.getSnapshot().pending, 'start');
  finishes[1](); assert.equal((await fresh).ok, true);
});
test('park halinde süre dolunca örnek motor durur', async () => {
  let now = 100_000;
  const d = new DemoVehicle({ now: () => now, pause: instant }); await d.send('start', true);
  now += 600_001; d.tick();
  assert.equal(d.getSnapshot().telemetry.engine, 'off');
});
test('zamanlayıcı hareket halindeki örnek motoru durdurmaz', async () => {
  let now = 100_000;
  const d = new DemoVehicle({ now: () => now, pause: instant }); await d.send('start', true); d.setScenario({ gear: 'D' });
  assert.equal((await d.send('stop')).ok, false);
  now += 600_001; d.tick();
  assert.equal(d.getSnapshot().telemetry.engine, 'running');
  assert.equal(d.getSnapshot().engineUntil, null);
});
