/**
 * ONEBD - BD Train Tracker Vanilla JS Helper (Leaflet + API)
 */
(function () {
  'use strict';

  function initRailwayMap(containerId, stations, selectedStoppages, livePosition) {
    var el = document.getElementById(containerId);
    if (!el || typeof window.L === 'undefined') return null;

    var map = window.L.map(el).setView([23.81, 90.35], 7);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

    if (Array.isArray(stations)) {
      stations.forEach(function (st) {
        if (st.latitude == null || st.longitude == null) return;
        window.L.circleMarker([Number(st.latitude), Number(st.longitude)], {
          radius: Number(st.is_junction) === 1 ? 6 : 4.5,
          color: '#ffffff',
          weight: 1.5,
          fillColor: '#006a4e',
          fillOpacity: 0.9,
        })
          .bindPopup(
            '<strong>' +
              String(st.name_en || '') +
              ' (' +
              String(st.code || '') +
              ')</strong><br>' +
              String(st.district_en || '')
          )
          .addTo(map);
      });
    }

    if (Array.isArray(selectedStoppages) && selectedStoppages.length >= 2) {
      var corridor = [];
      selectedStoppages.forEach(function (stop) {
        if (stop.latitude != null && stop.longitude != null) {
          corridor.push([Number(stop.latitude), Number(stop.longitude)]);
        }
      });
      if (corridor.length >= 2) {
        window.L.polyline(corridor, {
          color: '#006a4e',
          weight: 3.5,
          dashArray: '8 6',
        }).addTo(map);
      }
    }

    // Only plot a live train pin when verified coordinates exist
    if (
      livePosition &&
      livePosition.tracking_available &&
      livePosition.latitude != null &&
      livePosition.longitude != null
    ) {
      window.L.marker([Number(livePosition.latitude), Number(livePosition.longitude)])
        .bindPopup('Live Position: ' + String(livePosition.tracking_state || 'LIVE'))
        .addTo(map);
    }

    return map;
  }

  window.OneBDRailway = {
    initRailwayMap: initRailwayMap,
  };
})();
