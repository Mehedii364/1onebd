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
import { CitizenDailyUtilitySuperHub } from './components/CitizenDailyUtilitySuperHub';
import { RepresentativeDirectory } from './components/RepresentativeDirectory';
import { CitizenFeedback } from './components/CitizenFeedback';
import { LiveCitizenMetricsBar } from './components/LiveCitizenMetricsBar';
import { RoleSwitcherModal } from './components/RoleSwitcherModal';
import { NewspaperEpaperPortal } from './components/NewspaperEpaperPortal';
import { GovernmentElectionIntelligenceSystem } from './components/GovernmentElectionIntelligenceSystem';
import { ElectionEcosystemPortal } from './components/ElectionEcosystemPortal';
import { BangladeshRailwayTracker } from './components/BangladeshRailwayTracker';
import { NotificationCenter } from './components/NotificationCenter';
import { MobileBottomNav } from './components/MobileBottomNav';
import { CITIZEN_SERVICES } from './data/bangladeshData';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { useUserRole } from './hooks/useUserRole';
import { useLocationNotifications } from './hooks/useLocationNotifications';
import { useRailwayPushNotifications } from './hooks/useRailwayPushNotifications';
import { RailwayPushToastOverlay } from './components/railway/RailwayPushToastOverlay';
import { CitizenService, Language } from './types';
import { trackVisit } from './services/analyticsService';

export default function App() {
  const [language, setLanguage] = useState<Language>('bn');
  const [electionPath, setElectionPath] = useState<string>(() => {
    if (typeof window !== 'undefined' && window.location.pathname.startsWith('/elections')) {
      return window.location.pathname;
    }
    return '/elections';
  });
  const [activeTab, setActiveTab] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      if (window.location.pathname.startsWith('/elections')) return 'elections';
      if (window.location.pathname.startsWith('/railway')) return 'bd-railway';
    }
    return 'home';
  });
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const { role, setRole } = useUserRole();
  const [isRoleModalOpen, setIsRoleModalOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState<boolean>(false);
  const [railwayRequestedTrainId, setRailwayRequestedTrainId] = useState<string | null>(null);
  const [railwayRequestedSection, setRailwayRequestedSection] = useState<
    'search' | 'tracking' | 'alerts' | null
  >(null);

  const locationNotifs = useLocationNotifications();
  const activeLocationLabel =
    language === 'bn'
      ? `${locationNotifs.selectedDistrict.nameBn} জেলা, ${locationNotifs.selectedDivision.nameBn} বিভাগ`
      : `${locationNotifs.selectedDistrict.nameEn}, ${locationNotifs.selectedDivision.nameEn}`;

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
    trackVisit(activeTab === 'elections' ? electionPath : '/' + activeTab);
  }, [activeTab, electionPath]);

  // Sync browser Back/Forward navigation for /elections/* and /railway routes
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path.startsWith('/elections')) {
        setElectionPath(path);
        setActiveTab('elections');
      } else if (path.startsWith('/railway')) {
        setActiveTab('bd-railway');
      } else if (activeTab === 'elections' || activeTab === 'bd-railway') {
        setActiveTab('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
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

  const handleNavigateElectionPath = (path: string) => {
    const normalized = path.startsWith('/elections') ? path : '/elections';
    setElectionPath(normalized);
    setActiveTab('elections');
    if (typeof window !== 'undefined' && window.location.pathname !== normalized) {
      window.history.pushState({ tab: 'elections', path: normalized }, '', normalized);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'elections') {
      handleNavigateElectionPath('/elections');
      return;
    }
    if (tab === 'bd-railway') {
      setActiveTab('bd-railway');
      if (typeof window !== 'undefined' && window.location.pathname !== '/railway') {
        window.history.pushState({ tab: 'bd-railway', path: '/railway' }, '', '/railway');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (tab === 'civic') {
      setSuperHubModule('civic');
      setActiveTab('superhub');
    } else {
      setActiveTab(tab);
    }
    if (
      typeof window !== 'undefined' &&
      (window.location.pathname.startsWith('/elections') || window.location.pathname.startsWith('/railway'))
    ) {
      window.history.pushState({ tab }, '', '/');
    }
  };

  const handleOpenRailwayTrain = (
    trainId: string | null,
    section: 'search' | 'tracking' | 'alerts' = trainId ? 'tracking' : 'alerts'
  ) => {
    if (trainId) setRailwayRequestedTrainId(trainId);
    setRailwayRequestedSection(section);
    setActiveTab('bd-railway');
    if (typeof window !== 'undefined' && window.location.pathname !== '/railway') {
      window.history.pushState({ tab: 'bd-railway', path: '/railway' }, '', '/railway');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const railwayPush = useRailwayPushNotifications(language, (trainId) =>
    handleOpenRailwayTrain(trainId, trainId ? 'tracking' : 'alerts')
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 overflow-x-hidden pb-16 lg:pb-0">
      {/* Offline Toast Banner */}
      {!isOnline && (
        <div className="fixed bottom-20 lg:bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white shadow-xl">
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
        currentRole={role}
        onOpenRoleModal={() => setIsRoleModalOpen(true)}
        unreadNotificationsCount={locationNotifs.unreadCount}
        onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
        userLocationLabel={activeLocationLabel}
      />

      {/* Main Page Container: max-w-[1560px] for expansive widescreen balance without blank margins */}
      <main className="flex-1 max-w-[1560px] mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-6 sm:py-8">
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
            onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
            localAlertsCount={locationNotifs.localTotalCount}
          />
        )}

        {activeTab === 'services' && (
          <CitizenServices
            language={language}
            onOpenCorrection={handleOpenCorrection}
          />
        )}

        {activeTab === 'bazar-utility' && (
          <CitizenDailyUtilitySuperHub language={language} />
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
          <PublicDataModule
            language={language}
            onNavigateToTab={setActiveTab}
          />
        )}

        {activeTab === 'notices' && (
          <PublicNotices
            language={language}
            selectedLocationLabel={activeLocationLabel}
            localAlertsCount={locationNotifs.localTotalCount}
            onOpenNotificationCenter={() => setIsNotificationDrawerOpen(true)}
          />
        )}

        {activeTab === 'notifications' && (
          <NotificationCenter
            language={language}
            variant="page"
            onNavigateToTab={handleTabChange}
            location={locationNotifs.location}
            setLocation={locationNotifs.setLocation}
            selectedDivision={locationNotifs.selectedDivision}
            selectedDistrict={locationNotifs.selectedDistrict}
            alerts={locationNotifs.allRelevantAlerts}
            unreadCount={locationNotifs.unreadCount}
            localUnreadCount={locationNotifs.localUnreadCount}
            dismissedCount={locationNotifs.dismissedCount}
            preferences={locationNotifs.preferences}
            toggleCategoryPreference={locationNotifs.toggleCategoryPreference}
            toggleIncludeNational={locationNotifs.toggleIncludeNational}
            isDetectingGeo={locationNotifs.isDetectingGeo}
            geoError={locationNotifs.geoError}
            detectUserLocation={locationNotifs.detectUserLocation}
            markAsRead={locationNotifs.markAsRead}
            toggleReadStatus={locationNotifs.toggleReadStatus}
            markAllAsRead={locationNotifs.markAllAsRead}
            togglePin={locationNotifs.togglePin}
            dismissAlert={locationNotifs.dismissAlert}
            restoreDismissedAlerts={locationNotifs.restoreDismissedAlerts}
          />
        )}

        {activeTab === 'verifier' && (
          <AdminVerificationConsole
            language={language}
            currentRole={role}
            onRoleChange={setRole}
            onOpenExportModal={() => setIsExportModalOpen(true)}
          />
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

        {activeTab === 'newspapers' && (
          <NewspaperEpaperPortal language={language} />
        )}

        {activeTab === 'gov-election' && (
          <GovernmentElectionIntelligenceSystem
            language={language}
            userRole={role}
            onNavigateToTab={handleTabChange}
          />
        )}

        {activeTab === 'elections' && (
          <ElectionEcosystemPortal
            language={language}
            userRole={role}
            currentPath={electionPath}
            onNavigatePath={handleNavigateElectionPath}
            onNavigateTab={handleTabChange}
          />
        )}

        {activeTab === 'bd-railway' && (
          <BangladeshRailwayTracker
            language={language}
            railwayPush={railwayPush}
            requestedTrainId={railwayRequestedTrainId}
            requestedSection={railwayRequestedSection}
            onRequestedHandled={() => {
              setRailwayRequestedTrainId(null);
              setRailwayRequestedSection(null);
            }}
          />
        )}
      </main>

      {/* Live Citizen Visitors & Service Clicker Metrics Bar (Bottom) */}
      <LiveCitizenMetricsBar
        language={language}
        currentRole={role}
        onOpenRoleModal={() => setIsRoleModalOpen(true)}
        onSelectTab={handleTabChange}
      />

      {/* Global Footer */}
      <Footer
        language={language}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onTabChange={setActiveTab}
      />

      {/* Citizen Portal Role Switcher Modal (User, Editor, Moderator, Admin) */}
      <RoleSwitcherModal
        language={language}
        isOpen={isRoleModalOpen}
        onClose={() => setIsRoleModalOpen(false)}
        currentRole={role}
        onSelectRole={(newRole) => {
          setRole(newRole);
          if (newRole === 'admin' || newRole === 'moderator' || newRole === 'editor') {
            setActiveTab('verifier');
          }
        }}
        onNavigateToConsole={() => {
          setIsRoleModalOpen(false);
          setActiveTab('verifier');
        }}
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

      {/* Location-Aware Notification Center Slide-over Drawer */}
      <NotificationCenter
        language={language}
        variant="drawer"
        isOpen={isNotificationDrawerOpen}
        onClose={() => setIsNotificationDrawerOpen(false)}
        onNavigateToTab={handleTabChange}
        location={locationNotifs.location}
        setLocation={locationNotifs.setLocation}
        selectedDivision={locationNotifs.selectedDivision}
        selectedDistrict={locationNotifs.selectedDistrict}
        alerts={locationNotifs.allRelevantAlerts}
        unreadCount={locationNotifs.unreadCount}
        localUnreadCount={locationNotifs.localUnreadCount}
        dismissedCount={locationNotifs.dismissedCount}
        preferences={locationNotifs.preferences}
        toggleCategoryPreference={locationNotifs.toggleCategoryPreference}
        toggleIncludeNational={locationNotifs.toggleIncludeNational}
        isDetectingGeo={locationNotifs.isDetectingGeo}
        geoError={locationNotifs.geoError}
        detectUserLocation={locationNotifs.detectUserLocation}
        markAsRead={locationNotifs.markAsRead}
        toggleReadStatus={locationNotifs.toggleReadStatus}
        markAllAsRead={locationNotifs.markAllAsRead}
        togglePin={locationNotifs.togglePin}
        dismissAlert={locationNotifs.dismissAlert}
        restoreDismissedAlerts={locationNotifs.restoreDismissedAlerts}
      />

      {/* Correction Report Modal */}
      <CorrectionModal
        language={language}
        isOpen={correctionTarget.isOpen}
        onClose={handleCloseCorrection}
        entityType={correctionTarget.entityType}
        entityTitle={correctionTarget.entityTitle}
      />

      {/* Live Railway Push Notification Toast Overlay */}
      <RailwayPushToastOverlay
        language={language}
        toasts={railwayPush.activeToasts}
        onDismiss={railwayPush.dismissToast}
        onOpenTrain={(trainId, toastId) => {
          railwayPush.markInboxRead(toastId);
          railwayPush.dismissToast(toastId);
          handleOpenRailwayTrain(trainId, trainId ? 'tracking' : 'alerts');
        }}
      />

      {/* Sticky Mobile & Tablet Bottom Navigation Bar */}
      <MobileBottomNav
        language={language}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        unreadNotificationsCount={locationNotifs.unreadCount}
      />
    </div>
  );
}
