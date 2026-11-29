/* ONEBD BD Train Tracker — Service Worker Notification Click Handler */
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var data = event.notification.data || {};
  var targetPath = data.url || '/railway';
  var trainId = data.trainId || null;

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clientList) {
      for (var i = 0; i < clientList.length; i++) {
        var client = clientList[i];
        if ('focus' in client) {
          client.focus();
          client.postMessage({
            type: 'ONEBD_RAILWAY_OPEN_TRAIN',
            trainId: trainId,
            url: targetPath,
          });
          return;
        }
      }
      if (self.clients.openWindow) {
        var fullUrl = trainId ? targetPath + '?trainId=' + encodeURIComponent(trainId) : targetPath;
        return self.clients.openWindow(fullUrl);
      }
    })
  );
});
