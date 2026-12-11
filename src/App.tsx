/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { DEFAULT_DEMO_FARMER } from './data/demoData';
import { FarmerProfile, Language, ProtectionTab, ScreenId } from './types/farmer';
import { AppShell } from './components/AppShell';
import { WelcomeLoginScreen } from './screens/WelcomeLoginScreen';
import { RegistrationScreen } from './screens/RegistrationScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { CropRecommendationScreen } from './screens/CropRecommendationScreen';
import { MarketPricesScreen } from './screens/MarketPricesScreen';
import { DiseaseDetectionScreen } from './screens/DiseaseDetectionScreen';
import { ProtectionScreen } from './screens/ProtectionScreen';
import { ChatbotScreen } from './screens/ChatbotScreen';
import { WeatherScreen } from './screens/WeatherScreen';
import { SchemesScreen } from './screens/SchemesScreen';
import { ProfileScreen } from './screens/ProfileScreen';

const STORAGE_KEY_PROFILE = 'sfa_farmer_profile_v1';
const STORAGE_KEY_LANG = 'sfa_language_v1';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG);
      return saved === 'te' ? 'te' : 'en';
    } catch {
      return 'en';
    }
  });

  const [farmer, setFarmer] = useState<FarmerProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
      return saved ? (JSON.parse(saved) as FarmerProfile) : null;
    } catch {
      return null;
    }
  });

  const [screen, setScreen] = useState<ScreenId>(() => (farmer ? 'dashboard' : 'welcome'));
  const [protectionTab, setProtectionTab] = useState<ProtectionTab>('pest');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  const persistFarmer = (profile: FarmerProfile | null) => {
    setFarmer(profile);
    try {
      if (profile) {
        localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
      } else {
        localStorage.removeItem(STORAGE_KEY_PROFILE);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const handleLogin = (phone: string, customName?: string) => {
    const loggedIn: FarmerProfile = {
      ...DEFAULT_DEMO_FARMER,
      id: `farmer-${phone}`,
      fullName: customName || DEFAULT_DEMO_FARMER.fullName,
      phone,
      preferredLanguage: lang,
      isDemoAccount: !customName,
    };
    persistFarmer(loggedIn);
    setScreen('dashboard');
  };

  const handleUseDemoFarmer = () => {
    const demo: FarmerProfile = {
      ...DEFAULT_DEMO_FARMER,
      preferredLanguage: lang,
      isDemoAccount: true,
    };
    persistFarmer(demo);
    setScreen('dashboard');
  };

  const handleCompleteRegistration = (profile: FarmerProfile) => {
    persistFarmer(profile);
    setScreen('dashboard');
  };

  const handleNavigate = (targetScreen: ScreenId, nextProtectionTab?: ProtectionTab) => {
    if (nextProtectionTab) {
      setProtectionTab(nextProtectionTab);
    }
    setScreen(targetScreen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    persistFarmer(null);
    setScreen('welcome');
  };

  if (screen === 'welcome' || (!farmer && screen !== 'register')) {
    return (
      <WelcomeLoginScreen
        lang={lang}
        onChangeLang={setLang}
        onLogin={handleLogin}
        onUseDemoFarmer={handleUseDemoFarmer}
        onGoToRegister={() => setScreen('register')}
      />
    );
  }

  if (screen === 'register') {
    return (
      <RegistrationScreen
        lang={lang}
        onChangeLang={setLang}
        onCompleteRegistration={handleCompleteRegistration}
        onBackToLogin={() => setScreen('welcome')}
      />
    );
  }

  const activeFarmer = farmer || DEFAULT_DEMO_FARMER;

  return (
    <AppShell
      lang={lang}
      onChangeLang={setLang}
      activeScreen={screen}
      onNavigate={(next) => handleNavigate(next)}
      farmer={activeFarmer}
    >
      {screen === 'dashboard' && (
        <DashboardScreen
          lang={lang}
          farmer={activeFarmer}
          onNavigate={handleNavigate}
        />
      )}

      {screen === 'crop-recommendation' && (
        <CropRecommendationScreen lang={lang} farmer={activeFarmer} />
      )}

      {screen === 'market-prices' && (
        <MarketPricesScreen lang={lang} defaultState={activeFarmer.state} />
      )}

      {screen === 'disease-detection' && <DiseaseDetectionScreen lang={lang} />}

      {screen === 'protection' && (
        <ProtectionScreen
          lang={lang}
          activeTab={protectionTab}
          onChangeTab={setProtectionTab}
        />
      )}

      {screen === 'chatbot' && <ChatbotScreen lang={lang} farmer={activeFarmer} />}

      {screen === 'weather' && <WeatherScreen lang={lang} farmer={activeFarmer} />}

      {screen === 'schemes' && <SchemesScreen lang={lang} />}

      {screen === 'profile' && (
        <ProfileScreen
          lang={lang}
          farmer={activeFarmer}
          onUpdateProfile={persistFarmer}
          onChangeLang={setLang}
          onLogout={handleLogout}
        />
      )}
    </AppShell>
  );
}
