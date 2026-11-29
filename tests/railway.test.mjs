import test from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = process.env.ONEBD_TEST_URL || 'http://127.0.0.1:3000';

async function jsonFetch(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const body = await res.json().catch(() => ({}));
  return { status: res.status, headers: res.headers, body };
}

test('1. Public overview reports expanded verified stations/trains/routes and non-fabricated tracking status', async () => {
  const { status, body } = await jsonFetch('/api/railway/overview');
  assert.equal(status, 200);
  assert.equal(body.success, true);
  assert.ok(body.stats.totalTrains >= 46, `Expected >= 46 verified trains, got ${body.stats.totalTrains}`);
  assert.ok(body.stats.totalStations >= 60, `Expected >= 60 verified stations, got ${body.stats.totalStations}`);
  assert.ok(body.stats.totalRoutes >= 16, `Expected >= 16 verified corridors, got ${body.stats.totalRoutes}`);
  assert.equal(body.trackingStatus.primarySource?.hasApiKeyConfigured !== undefined, true);
  assert.equal('apiKeySecret' in (body.trackingStatus.primarySource || {}), false);
});

test('2. Train search, filtering, and 404 on invalid ID', async () => {
  const searchRes = await jsonFetch('/api/railway/trains?q=Subarna&category=intercity');
  assert.equal(searchRes.status, 200);
  assert.ok(searchRes.body.trains.some((t) => t.trainNumber === '701'));

  const invalidRes = await jsonFetch('/api/railway/trains/tr-does-not-exist-999');
  assert.equal(invalidRes.status, 404);
});

test('3. Journey planner checks weekly off-days and bidirectional routes strictly (701 & 702)', async () => {
  // 2026-11-16 is a Monday (off-day for Subarna Express 701 & 702)
  const monRes = await jsonFetch('/api/railway/planner?from=st-da&to=st-ctg&date=2026-11-16');
  assert.equal(monRes.status, 200);
  assert.equal(monRes.body.operatingOptions.some((o) => o.train.trainNumber === '701'), false);
  assert.equal(monRes.body.offDayExcluded.some((o) => o.train.trainNumber === '701'), true);

  // 2026-11-17 is a Tuesday (Subarna Express 701 operates Dhaka -> CTG, 702 operates CTG -> Dhaka)
  const tueOutRes = await jsonFetch('/api/railway/planner?from=st-da&to=st-ctg&date=2026-11-17');
  assert.equal(tueOutRes.status, 200);
  assert.equal(tueOutRes.body.operatingOptions.some((o) => o.train.trainNumber === '701'), true);

  const tueRetRes = await jsonFetch('/api/railway/planner?from=st-ctg&to=st-da&date=2026-11-17');
  assert.equal(tueRetRes.status, 200);
  assert.equal(tueRetRes.body.operatingOptions.some((o) => o.train.trainNumber === '702'), true);

  // Panchagarh northern corridor check (Ekota 705)
  const pncRes = await jsonFetch('/api/railway/planner?from=st-da&to=st-pnc&date=2026-11-17');
  assert.equal(pncRes.status, 200);
  assert.equal(pncRes.body.operatingOptions.some((o) => o.train.trainNumber === '705'), true);
});

test('4. Live tracking returns explicit DATA_UNAVAILABLE with null coordinates when unconfigured', async () => {
  const { status, body } = await jsonFetch('/api/railway/tracking/tr-701');
  assert.equal(status, 200);
  assert.equal(body.livePosition.trackingState, 'DATA_UNAVAILABLE');
  assert.equal(body.livePosition.trackingAvailable, false);
  assert.equal(body.livePosition.latitude, null);
  assert.equal(body.livePosition.longitude, null);
  assert.equal(body.livePosition.reliabilityLabel, 'Live Data Unavailable');
});

test('5. Admin RBAC rejects unauthenticated & viewer writes, permits superadmin, blocks SSRF & detects staleness', async () => {
  // Unauthenticated blocked
  const unauthRes = await jsonFetch('/api/admin/railway/overview');
  assert.equal(unauthRes.status, 401);

  // Viewer login -> forbidden from admin mutations
  const viewerLogin = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'viewer', password: 'OneBD@Viewer2026!' }),
  });
  assert.equal(viewerLogin.status, 200);
  const viewerCookie = viewerLogin.headers.get('set-cookie')?.split(';')[0] || '';
  const viewerMut = await jsonFetch('/api/admin/railway/tracking-sources/trk-src-br-official', {
    method: 'PUT',
    headers: { Cookie: viewerCookie },
    body: JSON.stringify({ isEnabled: true }),
  });
  assert.equal(viewerMut.status, 403);

  // Superadmin login
  const adminLogin = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'superadmin',
      password: process.env.ADMIN_INITIAL_SECRET || 'OneBD@SecureAdmin2026!',
    }),
  });
  assert.equal(adminLogin.status, 200);
  const adminCookie = adminLogin.headers.get('set-cookie')?.split(';')[0] || '';

  // SSRF block check on internal metadata & loopback IP
  const ssrfRes = await jsonFetch('/api/admin/railway/tracking-sources/trk-src-br-official', {
    method: 'PUT',
    headers: { Cookie: adminCookie },
    body: JSON.stringify({ endpointUrl: 'https://169.254.169.254/latest/meta-data/' }),
  });
  assert.equal(ssrfRes.status, 400);

  // Operational staleness test (old reportedAt -> STALE_DATA, fresh -> LIVE, then reset to DATA_UNAVAILABLE)
  const stalePost = await jsonFetch('/api/admin/railway/tracking/report', {
    method: 'POST',
    headers: { Cookie: adminCookie },
    body: JSON.stringify({
      trainId: 'tr-701',
      trackingState: 'LIVE',
      currentStationId: 'st-cml',
      latitude: 23.4573,
      longitude: 91.1695,
      reportedAt: '2020-01-01T00:00:00Z',
      sourceName: 'Test Ops Verification',
      sourceUrl: 'https://railway.gov.bd/',
    }),
  });
  assert.equal(stalePost.status, 200);
  assert.equal(stalePost.body.livePosition.trackingState, 'STALE_DATA');
  assert.equal(stalePost.body.livePosition.isStale, true);

  // Reset back cleanly to DATA_UNAVAILABLE so seeded app remains strictly honest
  const resetRes = await jsonFetch('/api/admin/railway/tracking/report', {
    method: 'POST',
    headers: { Cookie: adminCookie },
    body: JSON.stringify({
      trainId: 'tr-701',
      trackingState: 'DATA_UNAVAILABLE',
      clearToUnavailable: true,
    }),
  });
  assert.equal(resetRes.status, 200);
  assert.equal(resetRes.body.livePosition.trackingState, 'DATA_UNAVAILABLE');
});

test('6. Public citizen alert subscription & discrepancy report validation', async () => {
  const alertCreate = await jsonFetch('/api/railway/alerts', {
    method: 'POST',
    headers: { 'X-OneBD-Client-Id': 'test_client_onebd_001' },
    body: JSON.stringify({
      trainId: 'tr-701',
      alertType: 'delay_update',
      browserPushConsented: true,
    }),
  });
  assert.equal(alertCreate.status, 201);
  const createdId = alertCreate.body.alert.id;

  const alertDelete = await jsonFetch(`/api/railway/alerts/${createdId}`, {
    method: 'DELETE',
    headers: { 'X-OneBD-Client-Id': 'test_client_onebd_001' },
  });
  assert.equal(alertDelete.status, 200);

  const reportRes = await jsonFetch('/api/railway/reports', {
    method: 'POST',
    body: JSON.stringify({
      entityType: 'schedule',
      entityId: 'tr-701',
      entityTitle: 'Subarna Express 701',
      issueDescription: 'Checking discrepancy workflow validation.',
      suggestedCorrection: 'No change needed',
      sourceReference: 'https://railway.gov.bd/',
    }),
  });
  assert.equal(reportRes.status, 201);
});

test('7. Vite client & WebSocket transport connect cleanly on same origin without failing port 24678', async () => {
  const spaRes = await fetch(`${BASE_URL}/railway`);
  assert.equal(spaRes.status, 200);
  const html = await spaRes.text();
  assert.ok(html.includes('ONEBD'));

  const viteClientRes = await fetch(`${BASE_URL}/@vite/client`);
  assert.equal(viteClientRes.status, 200);
  const clientCode = await viteClientRes.text();
  assert.equal(clientCode.includes('const hmrPort = null;'), true);

  const tokenMatch = clientCode.match(/const wsToken = "([^"]+)";/);
  assert.ok(tokenMatch && tokenMatch[1], 'Expected wsToken in @vite/client');

  const wsUrl = `${BASE_URL.replace(/^http/, 'ws')}/?token=${tokenMatch[1]}`;
  const opened = await new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl, 'vite-hmr');
    const timer = setTimeout(() => {
      ws.close();
      reject(new Error('WebSocket handshake timed out'));
    }, 3000);
    ws.addEventListener('open', () => {
      clearTimeout(timer);
      ws.close();
      resolve(true);
    });
    ws.addEventListener('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
  });
  assert.equal(opened, true);
});

test('8. Station departure/arrival board & data referential integrity across all expanded trains', async () => {
  const stRes = await jsonFetch('/api/railway/stations/st-da');
  assert.equal(stRes.status, 200);
  assert.ok(Array.isArray(stRes.body.stationBoard) && stRes.body.stationBoard.length >= 25);

  // Verify chronological sort order on stationBoard
  for (let i = 1; i < stRes.body.stationBoard.length; i++) {
    assert.ok(
      stRes.body.stationBoard[i - 1].sortTime <= stRes.body.stationBoard[i].sortTime,
      'stationBoard entries must be sorted chronologically'
    );
  }

  // Verify all trains have resolved origin, destination, route, and non-null stop stations
  const trainsRes = await jsonFetch('/api/railway/trains');
  assert.equal(trainsRes.status, 200);
  assert.ok(trainsRes.body.trains.length >= 46);
  for (const tr of trainsRes.body.trains) {
    assert.ok(tr.originStation, `Missing originStation for ${tr.id}`);
    assert.ok(tr.destinationStation, `Missing destinationStation for ${tr.id}`);
    assert.ok(tr.route, `Missing route for ${tr.id}`);
    assert.ok(tr.stoppages.length >= 2, `Expected >= 2 stoppages for ${tr.id}`);
    for (const stop of tr.stoppages) {
      assert.ok(stop.station, `Dangling stationId ${stop.stationId} on train ${tr.id}`);
    }
  }
});

test('9. Browser push notification feed & SSE stream emit verified pinned train status changes', async () => {
  const clientHeader = { 'X-OneBD-Client-Id': 'test_push_client_onebd_009' };

  // Pin tr-701 via favorites
  const favToggle = await jsonFetch('/api/railway/favorites', {
    method: 'POST',
    headers: clientHeader,
    body: JSON.stringify({ trainId: 'tr-701' }),
  });
  assert.equal(favToggle.status, 200);
  const pinnedNow = favToggle.body.favorited;
  if (!pinnedNow) {
    // Re-toggle so tr-701 is definitely pinned for this client
    const favAgain = await jsonFetch('/api/railway/favorites', {
      method: 'POST',
      headers: clientHeader,
      body: JSON.stringify({ trainId: 'tr-701' }),
    });
    assert.equal(favAgain.status, 200);
    assert.equal(favAgain.body.favorited, true);
  }

  // Superadmin login to emit genuine operational telemetry update
  const adminLogin = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'superadmin',
      password: process.env.ADMIN_INITIAL_SECRET || 'OneBD@SecureAdmin2026!',
    }),
  });
  assert.equal(adminLogin.status, 200);
  const adminCookie = adminLogin.headers.get('set-cookie')?.split(';')[0] || '';

  const beforeFeed = await jsonFetch('/api/railway/notifications/feed?trainIds=tr-701', {
    headers: clientHeader,
  });
  assert.equal(beforeFeed.status, 200);
  assert.equal(beforeFeed.body.success, true);
  const sinceCursor = beforeFeed.body.serverTime;

  // Report a major delay (+25 min) at Cumilla station
  const delayReport = await jsonFetch('/api/admin/railway/tracking/report', {
    method: 'POST',
    headers: { Cookie: adminCookie },
    body: JSON.stringify({
      trainId: 'tr-701',
      trackingState: 'DELAYED',
      currentStationId: 'st-cml',
      delayMinutes: 25,
      reportedAt: new Date().toISOString(),
      sourceName: 'Ops Telemetry Test',
      sourceUrl: 'https://railway.gov.bd/',
    }),
  });
  assert.equal(delayReport.status, 200);
  assert.equal(delayReport.body.livePosition.trackingState, 'DELAYED');

  const afterFeed = await jsonFetch(
    `/api/railway/notifications/feed?trainIds=tr-701&since=${encodeURIComponent(sinceCursor)}`,
    { headers: clientHeader }
  );
  assert.equal(afterFeed.status, 200);
  assert.ok(Array.isArray(afterFeed.body.events));
  const majorEvent = afterFeed.body.events.find(
    (ev) => ev.trainId === 'tr-701' && ev.eventType === 'major_delay'
  );
  assert.ok(majorEvent, 'Expected major_delay RailwayStatusEvent for pinned tr-701');
  assert.equal(majorEvent.delayMinutes, 25);
  assert.equal(afterFeed.body.watchedTrains.length, 1);
  assert.equal(afterFeed.body.watchedTrains[0].trainId, 'tr-701');
  assert.equal(afterFeed.body.watchedTrains[0].trackingState, 'DELAYED');

  // Publish an official notice and verify official_notice event arrives
  const noticeRes = await jsonFetch('/api/admin/railway/notices', {
    method: 'POST',
    headers: { Cookie: adminCookie },
    body: JSON.stringify({
      titleBn: 'টেস্ট রেলওয়ে বিজ্ঞপ্তি',
      titleEn: 'Test Railway Push Advisory',
      summaryBn: 'পুশ ইভেন্ট যাচাইয়ের জন্য অফিশিয়াল বিজ্ঞপ্তি।',
      summaryEn: 'Verifying official railway notice push event emission.',
      noticeType: 'ticketing_advisory',
      severity: 'warning',
      sourceName: 'Bangladesh Railway Official Portal',
      sourceUrl: 'https://railway.gov.bd/',
    }),
  });
  assert.equal(noticeRes.status, 201);

  const noticeFeed = await jsonFetch(
    `/api/railway/notifications/feed?trainIds=tr-701&includeNotices=true&since=${encodeURIComponent(sinceCursor)}`,
    { headers: clientHeader }
  );
  assert.equal(noticeFeed.status, 200);
  assert.ok(
    noticeFeed.body.events.some((ev) => ev.eventType === 'official_notice'),
    'Expected official_notice RailwayStatusEvent'
  );

  // Verify SSE endpoint streams connected event cleanly
  const controller = new AbortController();
  const sseRes = await fetch(`${BASE_URL}/api/railway/notifications/stream?trainIds=tr-701`, {
    headers: clientHeader,
    signal: controller.signal,
  });
  assert.equal(sseRes.status, 200);
  assert.ok((sseRes.headers.get('content-type') || '').includes('text/event-stream'));
  const reader = sseRes.body.getReader();
  const { value } = await reader.read();
  const chunk = new TextDecoder().decode(value || new Uint8Array());
  assert.ok(chunk.includes('event: connected'), `Expected connected SSE event, got: ${chunk}`);
  controller.abort();

  // Reset tr-701 back to DATA_UNAVAILABLE and remove notice + favorite cleanly
  const resetRes = await jsonFetch('/api/admin/railway/tracking/report', {
    method: 'POST',
    headers: { Cookie: adminCookie },
    body: JSON.stringify({
      trainId: 'tr-701',
      trackingState: 'DATA_UNAVAILABLE',
      clearToUnavailable: true,
    }),
  });
  assert.equal(resetRes.status, 200);
  assert.equal(resetRes.body.livePosition.trackingState, 'DATA_UNAVAILABLE');

  if (noticeRes.body?.notice?.id) {
    await jsonFetch(`/api/admin/railway/notices/${noticeRes.body.notice.id}`, {
      method: 'DELETE',
      headers: { Cookie: adminCookie },
    });
  }
  await jsonFetch('/api/railway/favorites', {
    method: 'POST',
    headers: clientHeader,
    body: JSON.stringify({ trainId: 'tr-701' }),
  });
});

