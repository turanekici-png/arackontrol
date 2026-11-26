import { test, expect } from '@playwright/test';

test('dar ve geniş ekranda taşma ve JavaScript hatası yok; demo görünür', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Aracınız, elinizin altında.' })).toBeVisible();
    await expect(page.getByText('DEMO MODU · Gerçek cihaza bağlı değil')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  expect(errors).toEqual([]);
});

test('kilit açma ve yeniden kilitleme onayla uygulanır', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Kilidi aç', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Kilidi aç', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Simülasyonu onayla' }).click();
  await expect(page.getByText('Kilit demo içinde açıldı.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Tamam', exact: true }).click();
  await page.getByRole('button', { name: 'Kilitle', exact: true }).click();
  await page.getByRole('button', { name: 'Simülasyonu onayla' }).click();
  await expect(page.getByText('Kapılar demo içinde kilitlendi.', { exact: true })).toBeVisible();
});

test('motor açık hava onayıyla başlar; durdurma ve geçmiş çalışır', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Motoru çalıştır', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Simülasyonu onayla' })).toBeDisabled();
  await page.getByRole('checkbox', { name: 'Aracın açık havada olduğunu doğruluyorum' }).click();
  await page.getByRole('button', { name: 'Simülasyonu onayla' }).click();
  await expect(page.getByText('Motor demo içinde çalıştırıldı.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Tamam', exact: true }).click();
  await page.getByRole('button', { name: 'Motoru durdur', exact: true }).click();
  await page.getByRole('button', { name: 'Simülasyonu onayla' }).click();
  await expect(page.getByText('Motor demo içinde durduruldu.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Tamam', exact: true }).click();
  await page.getByRole('tab', { name: /Geçmiş/ }).click();
  await page.getByRole('button', { name: 'Komutlar', exact: true }).click();
  await expect(page.getByText('Motor demo içinde durduruldu. Gerçek araca komut gönderilmedi.', { exact: true })).toBeVisible();
});

test('kaput senaryosu çalıştırmayı engeller; modemler sonraki aşama olarak gösterilir', async ({ page }) => {
  await page.goto('/cihaz');
  await expect(page.getByText('SIM808 · Sonraki aşama')).toBeVisible();
  await expect(page.getByText('SIM800L · Alternatif')).toBeVisible();
  await page.getByRole('switch', { name: 'Kaput açık', exact: true }).click();
  await page.getByRole('tab', { name: /Aracım/ }).click();
  await page.getByRole('button', { name: 'Motoru çalıştır', exact: true }).click();
  await expect(page.getByText('Kaput açıkken motor çalıştırılamaz.', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Simülasyonu onayla' })).toBeDisabled();
});

test('çevrimdışı komut devre dışı; Bluetooth seçilince tekrar etkin', async ({ page }) => {
  await page.goto('/cihaz');
  await page.getByRole('radio', { name: 'Çevrimdışı', exact: true }).click();
  await page.getByRole('tab', { name: /Aracım/ }).click();
  await expect(page.getByRole('button', { name: 'Kilidi aç', exact: true })).toBeDisabled();
  await page.getByRole('tab', { name: /Cihaz/ }).click();
  await page.getByRole('radio', { name: 'Bluetooth', exact: true }).click();
  await page.getByRole('tab', { name: /Aracım/ }).click();
  await expect(page.getByRole('button', { name: 'Kilidi aç', exact: true })).toBeEnabled();
});

test('konum ekranı örnek veriyi açıkça belirtir; yenileme ve zoom çalışır', async ({ page }) => {
  await page.goto('/konum');
  await expect(page.getByRole('heading', { name: 'Aracım nerede?' })).toBeVisible();
  await expect(page.getByText('Örnek konum', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Haritayı yakınlaştır' }).click();
  await page.getByRole('button', { name: 'Haritayı uzaklaştır' }).click();
  await page.getByRole('button', { name: 'Örnek konumu yenile' }).click();
  await expect(page.getByText('Örnek araç verileri yenilendi.', { exact: true })).toBeVisible();
});
