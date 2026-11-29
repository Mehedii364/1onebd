import React, { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import { Compass, LocateFixed, Layers, RotateCcw } from 'lucide-react';
import type { Language } from '../../types';
import type { RailwayEnrichedTrain, RailwayStation } from '../../types/railwayTypes';

interface BangladeshRailwayMapProps {
  language: Language;
  stations: RailwayStation[];
  selectedTrain: RailwayEnrichedTrain | null;
  selectedStationId?: string | null;
  onSelectStation?: (stationId: string) => void;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const BangladeshRailwayMap: React.FC<BangladeshRailwayMapProps> = ({
  language,
  stations,
  selectedTrain,
  selectedStationId,
  onSelectStation,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layersRef = useRef<L.LayerGroup | null>(null);
  const [showAllStations, setShowAllStations] = useState<boolean>(true);

  const routeStationIds = useMemo(() => {
    if (!selectedTrain) return new Set<string>();
    const ids = new Set<string>();
    if (selectedTrain.originStationId) ids.add(selectedTrain.originStationId);
    if (selectedTrain.destinationStationId) ids.add(selectedTrain.destinationStationId);
    selectedTrain.stoppages.forEach((s) => ids.add(s.stationId));
    return ids;
  }, [selectedTrain]);

  const routeLatLngs = useMemo(() => {
    if (!selectedTrain) return [] as Array<[number, number]>;
    const coords: Array<[number, number]> = [];
    selectedTrain.stoppages.forEach((stop) => {
      if (stop.station && stop.station.latitude !== null && stop.station.longitude !== null) {
        coords.push([stop.station.latitude, stop.station.longitude]);
      }
    });
    if (
      coords.length === 0 &&
      selectedTrain.originStation?.latitude &&
      selectedTrain.originStation?.longitude &&
      selectedTrain.destinationStation?.latitude &&
      selectedTrain.destinationStation?.longitude
    ) {
      coords.push(
        [selectedTrain.originStation.latitude, selectedTrain.originStation.longitude],
        [selectedTrain.destinationStation.latitude, selectedTrain.destinationStation.longitude]
      );
    }
    return coords;
  }, [selectedTrain]);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [23.81, 90.35],
      zoom: 7,
      minZoom: 6,
      maxZoom: 15,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
    }).addTo(map);

    layersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      layersRef.current = null;
    };
  }, []);

  const handleResetView = () => {
    if (!mapRef.current) return;
    mapRef.current.setView([23.81, 90.35], 7, { animate: true });
  };

  const handleFitRoute = () => {
    if (!mapRef.current || routeLatLngs.length < 2) return;
    const bounds = L.latLngBounds(routeLatLngs);
    mapRef.current.fitBounds(bounds, { padding: [36, 36], maxZoom: 10 });
  };

  useEffect(() => {
    const map = mapRef.current;
    const group = layersRef.current;
    if (!map || !group) return;

    group.clearLayers();

    // 1. Station-to-station corridor polyline (explicitly connecting verified stoppage coordinates, not curved rail geometry)
    if (routeLatLngs.length >= 2) {
      L.polyline(routeLatLngs, {
        color: '#006A4E',
        weight: 3.5,
        opacity: 0.85,
        dashArray: '8 6',
      }).addTo(group);
    }

    // 2. Render verified station markers
    const visibleStations = stations.filter((st) => {
      if (st.latitude === null || st.longitude === null) return false;
      if (showAllStations || !selectedTrain) return true;
      return routeStationIds.has(st.id) || st.id === selectedStationId;
    });

    visibleStations.forEach((st) => {
      const isSelected = st.id === selectedStationId;
      const isOrigin = selectedTrain?.originStationId === st.id;
      const isDest = selectedTrain?.destinationStationId === st.id;
      const isCurrentReport = selectedTrain?.livePosition.currentStationId === st.id;
      const isNextReport = selectedTrain?.livePosition.nextStationId === st.id;
      const isOnSelectedRoute = routeStationIds.has(st.id);

      let fill = st.isJunction ? '#0f766e' : '#475569';
      let radius = st.isJunction ? 6.5 : 5;
      if (isOnSelectedRoute) {
        fill = '#006A4E';
        radius = 7.5;
      }
      if (isOrigin || isDest) {
        fill = '#b91c1c';
        radius = 8.5;
      }
      if (isNextReport) {
        fill = '#d97706';
        radius = 9;
      }
      if (isCurrentReport || isSelected) {
        fill = '#059669';
        radius = 9.5;
      }

      const marker = L.circleMarker([st.latitude!, st.longitude!], {
        radius,
        color: '#ffffff',
        weight: 2,
        fillColor: fill,
        fillOpacity: 0.95,
      });

      const title = escapeHtml(language === 'bn' ? st.nameBn : st.nameEn);
      const district = escapeHtml(language === 'bn' ? st.districtBn : st.districtEn);
      const division = escapeHtml(language === 'bn' ? st.divisionBn : st.divisionEn);
      const code = escapeHtml(st.code);

      const stopInfo = selectedTrain?.stoppages.find((s) => s.stationId === st.id);
      const stopTimeHtml = stopInfo
        ? `<div style="margin-top:4px;padding-top:4px;border-top:1px solid #e2e8f0;font-size:11px;color:#0f172a;">
            ${language === 'bn' ? 'নির্ধারিত সময়' : 'Schedule'}: ${escapeHtml(stopInfo.arrivalTime || '--:--')} / ${escapeHtml(stopInfo.departureTime || '--:--')}
          </div>`
        : '';

      marker.bindPopup(
        `<div style="min-width:190px;font-family:inherit;">
          <div style="font-size:12px;font-weight:800;color:#006A4E;">${title}</div>
          <div style="font-size:11px;color:#475569;margin-top:2px;">
            <strong>${code}</strong> &middot; ${district}, ${division}
          </div>
          <div style="font-size:11px;color:#64748b;margin-top:2px;font-variant-numeric:tabular-nums;">
            GPS: ${st.latitude!.toFixed(4)}, ${st.longitude!.toFixed(4)}
          </div>
          ${stopTimeHtml}
        </div>`
      );

      marker.on('click', () => {
        if (onSelectStation) onSelectStation(st.id);
      });

      marker.addTo(group);
    });

    // 3. Render live train marker ONLY when verified real-time/provider coordinates exist
    const pos = selectedTrain?.livePosition;
    const liveLat = pos?.latitude ?? null;
    const liveLng = pos?.longitude ?? null;
    if (selectedTrain && pos && pos.trackingAvailable && liveLat !== null && liveLng !== null) {
      const trainPin = L.divIcon({
        className: 'onebd-live-train-marker',
        html: `<div style="
          display:flex;align-items:center;gap:6px;
          background:#b91c1c;color:#ffffff;
          padding:5px 10px;border-radius:8px;
          font-size:11px;font-weight:800;white-space:nowrap;
          border:2px solid #ffffff;box-shadow:0 4px 12px rgba(0,0,0,0.35);
          transform:translate(-50%,-50%);
        ">
          <span>${escapeHtml(selectedTrain.trainNumber)}</span>
          <span>${escapeHtml(language === 'bn' ? selectedTrain.nameBn : selectedTrain.nameEn)}</span>
        </div>`,
        iconSize: [0, 0],
      });

      const liveMarker = L.marker([liveLat, liveLng], {
        icon: trainPin,
        zIndexOffset: 900,
      });

      liveMarker.bindPopup(
        `<div style="min-width:210px;font-family:inherit;">
          <div style="font-weight:800;font-size:13px;color:#991b1b;">
            ${escapeHtml(language === 'bn' ? selectedTrain.nameBn : selectedTrain.nameEn)} (${escapeHtml(selectedTrain.trainNumber)})
          </div>
          <div style="font-size:11px;color:#334155;margin-top:4px;">
            ${escapeHtml(pos.trackingState)} &middot; ${escapeHtml(pos.reliabilityLabel)}
          </div>
          ${
            pos.lastReportedLocation
              ? `<div style="font-size:11px;color:#475569;margin-top:2px;">${escapeHtml(pos.lastReportedLocation)}</div>`
              : ''
          }
          <div style="font-size:11px;color:#64748b;margin-top:2px;">
            ${escapeHtml(pos.sourceName)}
          </div>
        </div>`
      );
      liveMarker.addTo(group);
      map.setView([liveLat, liveLng], 9, { animate: true });
    } else if (selectedTrain && routeLatLngs.length >= 2) {
      const bounds = L.latLngBounds(routeLatLngs);
      map.fitBounds(bounds, { padding: [36, 36], maxZoom: 9 });
    } else if (selectedStationId) {
      const target = stations.find((s) => s.id === selectedStationId);
      if (target && target.latitude !== null && target.longitude !== null) {
        map.setView([target.latitude, target.longitude], 11, { animate: true });
      }
    }
  }, [language, onSelectStation, routeLatLngs, routeStationIds, selectedStationId, selectedTrain, showAllStations, stations]);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs">
      {/* Toolbar Header */}
      <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-900">
        <div className="flex items-center gap-2 min-w-0">
          <Compass className="w-4 h-4 text-[#006A4E] dark:text-emerald-400 shrink-0" />
          <span className="text-sm font-bold text-slate-900 dark:text-white truncate">
            {language === 'bn' ? 'বাংলাদেশ রেলওয়ে ইন্টারেক্টিভ মানচিত্র' : 'Bangladesh Railway Interactive Map'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {selectedTrain && (
            <button
              type="button"
              onClick={() => setShowAllStations((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 min-h-[36px] text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>
                {showAllStations
                  ? language === 'bn'
                    ? 'শুধু রুটের স্টেশন'
                    : 'Route Stops Only'
                  : language === 'bn'
                    ? 'সব স্টেশন দেখান'
                    : 'Show All Stations'}
              </span>
            </button>
          )}

          {routeLatLngs.length >= 2 && (
            <button
              type="button"
              onClick={handleFitRoute}
              className="inline-flex items-center gap-1.5 px-3 min-h-[36px] text-xs font-semibold rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-[#006A4E] dark:text-emerald-300 hover:bg-emerald-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LocateFixed className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'রুট ফোকাস' : 'Fit Route'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex items-center gap-1.5 px-3 min-h-[36px] text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'বাংলাদেশ ভিউ' : 'Reset View'}</span>
          </button>
        </div>
      </div>

      {/* Leaflet Canvas */}
      <div ref={mapContainerRef} className="w-full h-[340px] sm:h-[430px] z-10 bg-slate-100 dark:bg-slate-800" />

      {/* Map Legend & Geometry Transparency Notice */}
      <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-600 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0f766e] inline-block" />
            {language === 'bn' ? 'জংশন স্টেশন' : 'Junction Station'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-500 inline-block" />
            {language === 'bn' ? 'নিয়মিত স্টেশন' : 'Regular Station'}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#b91c1c] inline-block" />
            {language === 'bn' ? 'প্রারম্ভিক / গন্তব্য বা লাইভ ট্রেন' : 'Origin/Destination or Live Train'}
          </span>
        </div>

        <span>
          {language === 'bn'
            ? 'ড্যাশড লাইন শুধু যাচাইকৃত স্টেশন-টু-স্টেশন করিডোর নির্দেশ করে; কাল্পনিক ট্র্যাক জ্যামিতি নয়।'
            : 'Dashed corridor links verified station coordinates; non-fabricated rail corridor view.'}
        </span>
      </div>
    </div>
  );
};
