import React, { useEffect, useState } from 'react';
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Droplets,
  RefreshCw,
  Sun,
  Wind,
} from 'lucide-react';
import { DIVISIONS } from '../data/bangladeshData';
import { fetchDivisionWeather, getWeatherInterpretation } from '../services/weatherService';
import { Language, WeatherData } from '../types';

interface WeatherWidgetProps {
  language: Language;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ language }) => {
  const [selectedDivisionId, setSelectedDivisionId] = useState<string>('dhaka');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const loadWeather = async (divId: string, isManualRefresh = false) => {
    if (isManualRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const data = await fetchDivisionWeather(divId);
      setWeatherData(data);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadWeather(selectedDivisionId);
  }, [selectedDivisionId]);

  const renderWeatherIcon = (iconName: string, sizeClass = 'w-6 h-6') => {
    switch (iconName) {
      case 'Sun':
        return <Sun className={`${sizeClass} text-amber-500`} />;
      case 'CloudSun':
        return <CloudSun className={`${sizeClass} text-amber-400`} />;
      case 'Cloud':
        return <Cloud className={`${sizeClass} text-slate-400`} />;
      case 'CloudFog':
        return <CloudFog className={`${sizeClass} text-slate-400`} />;
      case 'CloudDrizzle':
        return <CloudDrizzle className={`${sizeClass} text-sky-400`} />;
      case 'CloudRain':
      case 'CloudRainWind':
        return <CloudRain className={`${sizeClass} text-blue-500`} />;
      case 'CloudLightning':
        return <CloudLightning className={`${sizeClass} text-indigo-500`} />;
      default:
        return <Sun className={`${sizeClass} text-amber-500`} />;
    }
  };

  const weatherInterp = weatherData
    ? getWeatherInterpretation(weatherData.weatherCode, language)
    : { label: '', icon: 'Sun' };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              {language === 'bn' ? 'সরাসরি আবহাওয়া পরিক্রমা' : 'Live Weather Observation'}
            </span>
            <span className="text-xs text-slate-400 dark:text-slate-500">· Open-Meteo API</span>
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
            {language === 'bn' ? 'বিভাগীয় আবহাওয়া পূর্বাভাস' : 'Divisional Weather & Forecast'}
          </h3>
        </div>

        {/* Division Selector Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          {DIVISIONS.map((div) => (
            <button
              key={div.id}
              onClick={() => setSelectedDivisionId(div.id)}
              className={`px-2.5 py-1 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                selectedDivisionId === div.id
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {language === 'bn' ? div.nameBn : div.nameEn}
            </button>
          ))}
          <button
            onClick={() => loadWeather(selectedDivisionId, true)}
            disabled={refreshing || loading}
            title={language === 'bn' ? 'রিফ্রেশ করুন' : 'Refresh Weather'}
            className="p-1 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {loading && !weatherData ? (
        <div className="py-12 flex flex-col items-center justify-center text-slate-400">
          <RefreshCw className="w-6 h-6 animate-spin mb-2 text-emerald-600" />
          <p className="text-xs">{language === 'bn' ? 'আবহাওয়া তথ্য লোড হচ্ছে...' : 'Fetching weather observations...'}</p>
        </div>
      ) : weatherData ? (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Main Temperature Card */}
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-100 dark:border-emerald-900/50">
              {renderWeatherIcon(weatherInterp.icon, 'w-10 h-10')}
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white">
                  {weatherData.temperature}°
                </span>
                <span className="text-sm font-semibold text-slate-500">C</span>
              </div>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {weatherInterp.label}
              </p>
              <p className="text-xs text-slate-500">
                {language === 'bn' ? 'অনুভূত তাপমাত্রা' : 'Feels like'} {weatherData.apparentTemperature}°C
              </p>
            </div>
          </div>

          {/* Environmental Metrics */}
          <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-sky-500 shrink-0" />
              <div>
                <span className="block text-[11px] text-slate-500">{language === 'bn' ? 'আর্দ্রতা' : 'Humidity'}</span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">{weatherData.humidity}%</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Wind className="w-4 h-4 text-emerald-500 shrink-0" />
              <div>
                <span className="block text-[11px] text-slate-500">{language === 'bn' ? 'বাতাসের গতি' : 'Wind Speed'}</span>
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">{weatherData.windSpeed} km/h</span>
              </div>
            </div>
          </div>

          {/* 3-Day Forecast */}
          <div className="flex items-center justify-between sm:justify-around gap-2 pt-2 md:pt-0 border-t md:border-t-0 md:border-l border-slate-100 dark:border-slate-800 md:pl-4">
            {weatherData.forecast.map((fc, idx) => {
              const fcInterp = getWeatherInterpretation(fc.weatherCode, language);
              return (
                <div key={idx} className="text-center px-2">
                  <span className="block text-[11px] font-medium text-slate-500">
                    {idx === 0
                      ? language === 'bn' ? 'আজ' : 'Today'
                      : idx === 1
                      ? language === 'bn' ? 'আগামীকাল' : 'Tomorrow'
                      : language === 'bn' ? 'পরশু' : 'Day After'}
                  </span>
                  <div className="my-1 flex justify-center">
                    {renderWeatherIcon(fcInterp.icon, 'w-5 h-5')}
                  </div>
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {fc.tempMax}° / <span className="text-slate-500 font-normal">{fc.tempMin}°</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
};
