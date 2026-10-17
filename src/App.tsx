import React, { useEffect, useState } from 'react';
import { AdminVerificationConsole } from './components/AdminVerificationConsole';
import { AdministrativeDirectory } from './components/AdministrativeDirectory';
import { AdministrativeLocationDatabase } from './components/AdministrativeLocationDatabase';
import { CitizenServices } from './components/CitizenServices';
import { CorrectionModal } from './components/CorrectionModal';
import { ExportDeployModal } from './components/ExportDeployModal';
import { Footer } from './components/Footer';
import { GlobalSearch } from './components/GlobalSearch';
import { GovernmentDirectory } from './components/GovernmentDirectory';
import { Header } from './components/Header';
import { HomeOverview } from './components/HomeOverview';
import { PublicDataModule } from './components/PublicDataModule';
import { PublicNotices } from './components/PublicNotices';
import { DailyCitizenPlatform } from './components/DailyCitizenPlatform';
import { SuperPlatformHub } from './components/SuperPlatformHub';
import { TravelTicketPortal } from './components/TravelTicketPortal';
import { BangladeshEncyclopedia } from './components/BangladeshEncyclopedia';
import { PoliceDirectory } from './components/PoliceDirectory';
import { EmergencyHotlinesAndSos } from './components/EmergencyHotlinesAndSos';
import { CitizenFeeCalculators } from './components/CitizenFeeCalculators';
import { OfficialApplicationDrafts } from './components/OfficialApplicationDrafts';
import { CitizenMegaPlatformHub } from './components/CitizenMegaPlatformHub';
import { RepresentativeDirectory } from './components/RepresentativeDirectory';
import { CitizenFeedback } from './components/CitizenFeedback';
import { CITIZEN_SERVICES } from './data/bangladeshData';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { CitizenService, Language } from './types';
import { trackVisit } from './services/analyticsService';

export default function App() {
  const [language, setLanguage] = useState<Language>('bn');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);

  // Correction Modal State
  const [correctionTarget, setCorrectionTarget] = useState<{
    isOpen: boolean;
    entityType: string;
    entityTitle: string;
  }>({
    isOpen: false,
    entityType: '',
    entityTitle: '',
  });

  const isOnline = useOnlineStatus();

  // Dark mode effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Track page visits for analytics
  useEffect(() => {
    trackVisit('/' + activeTab);
  }, [activeTab]);

  const handleOpenCorrection = (entityType: string, entityTitle: string) => {
    setCorrectionTarget({
      isOpen: true,
      entityType,
      entityTitle,
    });
  };

  const handleCloseCorrection = () => {
    setCorrectionTarget({
      isOpen: false,
      entityType: '',
      entityTitle: '',
    });
  };

  const [superHubModule, setSuperHubModule] = useState<string>('wallet');
  const [policeSearchQuery, setPoliceSearchQuery] = useState<string>('');
  const [civicLocationContext, setCivicLocationContext] = useState<{
    districtBn?: string;
    upazilaBn?: string;
    landmarkBn?: string;
  } | undefined>(undefined);

  const handleNavigateToPolice = (query?: string) => {
    if (query) setPoliceSearchQuery(query);
    setActiveTab('police');
  };

  const handleNavigateToCivic = (locationContext?: {
    districtBn?: string;
    upazilaBn?: string;
    landmarkBn?: string;
  }) => {
    if (locationContext) setCivicLocationContext(locationContext);
    setSuperHubModule('civic');
    setActiveTab('superhub');
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'civic') {
      setSuperHubModule('civic');
      setActiveTab('superhub');
    } else {
      setActiveTab(tab);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Offline Toast Banner */}
      {!isOnline && (
        <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white shadow-xl">
          <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
          <span>
            {language === 'bn'
              ? 'অফলাইন মোড — সংরক্ষিত ক্যাশ ডাটা প্রদর্শন করা হচ্ছে।'
              : 'Offline Mode — Displaying cached records.'}
          </span>
        </div>
      )}

      {/* Global Header */}
      <Header
        language={language}
        onLanguageChange={setLanguage}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenExportModal={() => setIsExportModalOpen(true)}
      />

      {/* Main Page Container */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'home' && (
          <HomeOverview
            language={language}
            onTabChange={handleTabChange}
            onOpenSearch={() => setIsSearchOpen(true)}
            onSelectService={(_svc: CitizenService) => {
              setActiveTab('services');
            }}
            onSelectDivision={(_divId: string) => {
              setActiveTab('administration');
            }}
            onSelectPolice={handleNavigateToPolice}
            onSelectCivic={handleNavigateToCivic}
          />
        )}

        {activeTab === 'services' && (
          <CitizenServices
            language={language}
            onOpenCorrection={handleOpenCorrection}
          />
        )}

        {activeTab === 'tickets' && (
          <TravelTicketPortal language={language} />
        )}

        {activeTab === 'dailyhub' && (
          <DailyCitizenPlatform language={language} />
        )}

        {activeTab === 'megahub' && (
          <CitizenMegaPlatformHub
            language={language}
            onNavigateToTab={setActiveTab}
          />
        )}

        {activeTab === 'superhub' && (
          <SuperPlatformHub
            language={language}
            initialModule={superHubModule}
            initialCivicLocation={civicLocationContext}
            onNavigateToPolice={handleNavigateToPolice}
          />
        )}

        {activeTab === 'police' && (
          <PoliceDirectory
            language={language}
            initialSearchQuery={policeSearchQuery}
            onNavigateToCivic={handleNavigateToCivic}
            onNavigateToDrafts={() => setActiveTab('drafts')}
            onNavigateToEmergency={() => setActiveTab('emergency')}
          />
        )}

        {activeTab === 'emergency' && (
          <EmergencyHotlinesAndSos
            language={language}
            onNavigateToPolice={handleNavigateToPolice}
            onNavigateToCalculators={() => setActiveTab('calculators')}
          />
        )}

        {activeTab === 'calculators' && (
          <CitizenFeeCalculators language={language} />
        )}

        {activeTab === 'drafts' && (
          <OfficialApplicationDrafts
            language={language}
            onNavigateToPolice={() => setActiveTab('police')}
          />
        )}

        {activeTab === 'locations' && (
          <AdministrativeLocationDatabase
            language={language}
            onNavigateToPolice={handleNavigateToPolice}
            onNavigateToCivic={handleNavigateToCivic}
          />
        )}

        {activeTab === 'administration' && (
          <AdministrativeDirectory
            language={language}
            onNavigateToLocations={() => setActiveTab('locations')}
          />
        )}

        {activeTab === 'directory' && (
          <GovernmentDirectory language={language} />
        )}

        {activeTab === 'statistics' && (
          <PublicDataModule language={language} />
        )}

        {activeTab === 'notices' && (
          <PublicNotices language={language} />
        )}

        {activeTab === 'verifier' && (
          <AdminVerificationConsole language={language} />
        )}

        {activeTab === 'representatives' && (
          <RepresentativeDirectory language={language} />
        )}

        {activeTab === 'feedback' && (
          <CitizenFeedback
            language={language}
            onNavigateToTab={setActiveTab}
          />
        )}

        {activeTab === 'encyclopedia' && (
          <BangladeshEncyclopedia language={language} />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        language={language}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onTabChange={setActiveTab}
      />

      {/* Global Search Modal */}
      <GlobalSearch
        language={language}
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectService={(_serviceId: string) => {
          setActiveTab('services');
        }}
        onSelectDivision={(_divId: string) => {
          setActiveTab('administration');
        }}
        onSelectPolice={handleNavigateToPolice}
        onSelectCivic={() => handleNavigateToCivic()}
        onSelectTab={setActiveTab}
      />

      {/* InfinityFree PHP & Android Export Modal */}
      <ExportDeployModal
        language={language}
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />

      {/* Correction Report Modal */}
      <CorrectionModal
        language={language}
        isOpen={correctionTarget.isOpen}
        onClose={handleCloseCorrection}
        entityType={correctionTarget.entityType}
        entityTitle={correctionTarget.entityTitle}
      />
    </div>
  );
}
