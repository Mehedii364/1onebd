import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { DISTRICTS, DIVISIONS } from '../data/bangladeshData';
import { District, Language } from '../types';

interface BangladeshMapProps {
  language: Language;
  selectedDivisionId?: string | null;
  selectedDistrictId?: string | null;
  onSelectDivision?: (divId: string) => void;
  onSelectDistrict?: (distId: string) => void;
  onResetView?: () => void;
}

export const BangladeshMap: React.FC<BangladeshMapProps> = ({
  language,
  selectedDivisionId,
  selectedDistrictId,
  onSelectDivision,
  onSelectDistrict,
  onResetView,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const activePopupRef = useRef<L.Popup | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Center on Bangladesh (approx 23.85, 90.35)
    const map = L.map(mapContainerRef.current, {
      center: [23.85, 90.35],
      zoom: 7,
      minZoom: 6,
      maxZoom: 14,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    }).addTo(map);

    const markersGroup = L.layerGroup().addTo(map);
    markersLayerRef.current = markersGroup;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current || !markersLayerRef.current) return;

    const map = mapInstanceRef.current;
    const markersGroup = markersLayerRef.current;
    markersGroup.clearLayers();

    // Custom Division Pin Icon
    const createDivIcon = (name: string, isSelected: boolean) =>
      L.divIcon({
        className: 'custom-div-pin',
        html: `
          <div style="
            display: flex;
            align-items: center;
            gap: 5px;
            background: ${isSelected ? '#991B1B' : '#006A4E'};
            color: #ffffff;
            padding: 4px 9px;
            border-radius: 8px;
            font-size: 11px;
            font-weight: 700;
            white-space: nowrap;
            box-shadow: 0 3px 10px rgba(0,0,0,0.35);
            border: 2px solid #ffffff;
            cursor: pointer;
            transform: translate(-50%, -50%);
          ">
            <span style="width: 8px; height: 8px; border-radius: 50%; background: #F42A41; display: inline-block;"></span>
            ${name}
          </div>
        `,
        iconSize: [0, 0],
      });

    // Render Division Markers
    DIVISIONS.forEach((div) => {
      const isSelected = selectedDivisionId === div.id && !selectedDistrictId;
      const marker = L.marker([div.lat, div.lng], {
        icon: createDivIcon(language === 'bn' ? div.nameBn : div.nameEn, isSelected),
        zIndexOffset: isSelected ? 500 : 100,
      });

      const popupContent = `
        <div style="font-family: inherit; padding: 4px; min-width: 170px;">
          <h4 style="margin: 0 0 4px 0; font-size: 14px; font-weight: 800; color: #006A4E;">
            ${language === 'bn' ? div.nameBn : div.nameEn} ${language === 'bn' ? 'বিভাগ' : 'Division'}
          </h4>
          <p style="margin: 2px 0; font-size: 11px; color: #475569;">
            <strong>${language === 'bn' ? 'সদর দপ্তর' : 'HQ'}:</strong> ${language === 'bn' ? div.headquartersBn : div.headquartersEn}
          </p>
          <p style="margin: 2px 0; font-size: 11px; color: #475569;">
            <strong>${language === 'bn' ? 'জনসংখ্যা' : 'Population'}:</strong> ${div.population2022.toLocaleString()}
          </p>
          <p style="margin: 2px 0; font-size: 11px; color: #475569;">
            <strong>${language === 'bn' ? 'আয়তন' : 'Area'}:</strong> ${div.areaSqKm.toLocaleString()} ${language === 'bn' ? 'বর্গকিমি' : 'sq km'}
          </p>
          <p style="margin: 2px 0; font-size: 11px; color: #475569;">
            <strong>${language === 'bn' ? 'জেলা' : 'Districts'}:</strong> ${div.districtsCount} | 
            <strong>${language === 'bn' ? 'উপজেলা' : 'Upazilas'}:</strong> ${div.upazilasCount}
          </p>
        </div>
      `;

      marker.bindPopup(popupContent);
      marker.on('click', () => {
        if (onSelectDivision) onSelectDivision(div.id);
      });

      marker.addTo(markersGroup);
    });

    // Render District Markers for the selected Division (or all districts if active)
    const activeDistricts = selectedDivisionId
      ? DISTRICTS.filter((dst) => dst.divisionId === selectedDivisionId)
      : DISTRICTS;

    activeDistricts.forEach((dst) => {
      const isSelected = selectedDistrictId === dst.id;

      // Custom District Pin
      const distIcon = L.divIcon({
        className: 'custom-dist-pin',
        html: `
          <div style="
            display: flex;
            align-items: center;
            gap: 4px;
            background: ${isSelected ? '#006A4E' : '#FFFFFF'};
            color: ${isSelected ? '#FFFFFF' : '#0F172A'};
            padding: ${isSelected ? '4px 8px' : '2px 7px'};
            border-radius: 6px;
            font-size: ${isSelected ? '11px' : '10px'};
            font-weight: 700;
            border: ${isSelected ? '2px solid #F42A41' : '1px solid #94A3B8'};
            box-shadow: ${isSelected ? '0 4px 12px rgba(0,106,78,0.45)' : '0 1px 4px rgba(0,0,0,0.18)'};
            transform: translate(-50%, -50%);
            cursor: pointer;
            transition: all 0.2s ease;
          ">
            ${isSelected ? '<span style="width: 7px; height: 7px; border-radius: 50%; background: #F42A41; display: inline-block;"></span>' : ''}
            <span>${language === 'bn' ? dst.nameBn : dst.nameEn}</span>
          </div>
        `,
        iconSize: [0, 0],
      });

      const distMarker = L.marker([dst.lat, dst.lng], {
        icon: distIcon,
        zIndexOffset: isSelected ? 1000 : 200,
      });

      const popupHtml = `
        <div style="font-family: inherit; padding: 4px; min-width: 190px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px;">
            <h5 style="margin: 0; font-size: 14px; font-weight: 800; color: #006A4E;">
              ${language === 'bn' ? dst.nameBn : dst.nameEn} ${language === 'bn' ? 'জেলা' : 'District'}
            </h5>
            <span style="font-size: 10px; font-weight: 700; background: #E2E8F0; padding: 1px 5px; border-radius: 4px; color: #334155;">
              ${dst.upazilas.length} ${language === 'bn' ? 'উপজেলা' : 'Upazilas'}
            </span>
          </div>
          <p style="margin: 2px 0; font-size: 11px; color: #475569;">
            <strong>${language === 'bn' ? 'সদর দপ্তর' : 'Headquarters'}:</strong> ${language === 'bn' ? dst.headquartersBn : dst.headquartersEn}
          </p>
          <p style="margin: 2px 0; font-size: 11px; color: #475569;">
            <strong>${language === 'bn' ? 'জনসংখ্যা' : 'Population'}:</strong> ${dst.population2022.toLocaleString()}
          </p>
          <p style="margin: 2px 0; font-size: 11px; color: #475569;">
            <strong>${language === 'bn' ? 'আয়তন' : 'Area'}:</strong> ${dst.areaSqKm.toLocaleString()} ${language === 'bn' ? 'বর্গকিমি' : 'sq km'}
          </p>
          <p style="margin: 2px 0; font-size: 10px; color: #64748B;">
            <strong>${language === 'bn' ? 'স্থানাঙ্ক' : 'Coords'}:</strong> ${dst.lat.toFixed(4)}°N, ${dst.lng.toFixed(4)}°E
          </p>
          <div style="margin-top: 6px; padding-top: 4px; border-top: 1px solid #E2E8F0; display: flex; align-items: center; justify-content: space-between;">
            <a href="${dst.website}" target="_blank" rel="noopener noreferrer" style="font-size: 10px; color: #0284C7; font-weight: 700; text-decoration: underline;">
              ${language === 'bn' ? 'অফিশিয়াল পোর্টাল' : 'Official Portal'} →
            </a>
            <a href="https://www.google.com/maps/dir/?api=1&destination=${dst.lat},${dst.lng}" target="_blank" rel="noopener noreferrer" style="font-size: 10px; color: #006A4E; font-weight: 700;">
              ${language === 'bn' ? 'দিকনির্দেশনা' : 'Directions'} ↗
            </a>
          </div>
        </div>
      `;

      distMarker.bindPopup(popupHtml);

      distMarker.on('click', () => {
        if (onSelectDistrict) onSelectDistrict(dst.id);
      });

      distMarker.addTo(markersGroup);

      // If this is the selected district, open its popup and add circle boundary highlight
      if (isSelected) {
        L.circle([dst.lat, dst.lng], {
          radius: 12000, // 12 km indicator
          color: '#006A4E',
          fillColor: '#006A4E',
          fillOpacity: 0.12,
          weight: 2,
          dashArray: '4, 4',
        }).addTo(markersGroup);

        distMarker.openPopup();
      }
    });

    // Camera Navigation:
    if (selectedDistrictId) {
      const targetDist = DISTRICTS.find((d) => d.id === selectedDistrictId);
      if (targetDist) {
        map.flyTo([targetDist.lat, targetDist.lng], 10, {
          duration: 1.2,
          easeLinearity: 0.25,
        });
      }
    } else if (selectedDivisionId) {
      const selectedDiv = DIVISIONS.find((d) => d.id === selectedDivisionId);
      if (selectedDiv) {
        map.flyTo([selectedDiv.lat, selectedDiv.lng], 8.2, {
          duration: 1.0,
          easeLinearity: 0.25,
        });
      }
    } else {
      map.flyTo([23.85, 90.35], 7, {
        duration: 1.0,
      });
    }
  }, [language, selectedDivisionId, selectedDistrictId, onSelectDivision, onSelectDistrict]);

  return (
    <div className="relative w-full h-[460px] sm:h-[520px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm bg-slate-100 dark:bg-slate-900">
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Map Legend & Fast Actions Bar */}
      <div className="absolute top-3 right-3 z-10 flex flex-col items-end gap-2">
        <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-3 py-2 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 text-[11px] text-slate-700 dark:text-slate-300">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#006A4E] border border-white" />
              <span>{language === 'bn' ? 'বিভাগীয় সদর' : 'Divisional HQ'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-white border border-slate-500" />
              <span>{language === 'bn' ? 'জেলা' : 'District'}</span>
            </div>
          </div>
        </div>

        {/* Reset View Button */}
        {(selectedDistrictId || selectedDivisionId) && onResetView && (
          <button
            onClick={onResetView}
            className="px-2.5 py-1.5 bg-white/95 dark:bg-slate-900/95 hover:bg-slate-100 dark:hover:bg-slate-800 backdrop-blur-md text-[11px] font-semibold text-slate-700 dark:text-slate-200 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 transition flex items-center gap-1.5 cursor-pointer"
          >
            <span>↺</span>
            <span>{language === 'bn' ? 'পূর্ণ বাংলাদেশ ভিউ' : 'Reset to Full View'}</span>
          </button>
        )}
      </div>

      {/* Coordinates / Map attribution credit badge */}
      <div className="absolute bottom-2 left-2 z-10 pointer-events-none">
        <span className="text-[10px] bg-slate-900/75 text-white px-2 py-0.5 rounded backdrop-blur-sm">
          Leaflet.js · OpenStreetMap Tile Server
        </span>
      </div>
    </div>
  );
};
