// ホーム画面に追加できるようにするための、ごく小さな設定（中身は、ネットから、そのまま読み込みます）
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {});
