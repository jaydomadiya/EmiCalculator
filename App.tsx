/**
 * EMI Calculator
 *
 * @format
 */

import { useEffect, useState } from 'react';
import { StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BootSplash from 'react-native-bootsplash';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import './src/i18n';
import { DEFAULT_LANGUAGE_CODE } from './src/i18n/languages';
import HomeScreen from './src/screens/HomeScreen';
import LanguageScreen from './src/screens/LanguageScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';

const LANGUAGE_STORAGE_KEY = 'emi_calculator_selected_language';

type Screen = 'loading' | 'onboarding' | 'language' | 'home';

function App() {
  const { i18n } = useTranslation();
  const [screen, setScreen] = useState<Screen>('loading');

  useEffect(() => {
    const bootstrap = async () => {
      const savedLanguage = await AsyncStorage.getItem(LANGUAGE_STORAGE_KEY);

      if (savedLanguage) {
        await i18n.changeLanguage(savedLanguage);
        setScreen('home');
      } else {
        await i18n.changeLanguage(DEFAULT_LANGUAGE_CODE);
        setScreen('onboarding');
      }

      await BootSplash.hide({ fade: true });
    };

    bootstrap();
  }, [i18n]);

  const handleLanguageSelected = async (languageCode: string) => {
    await AsyncStorage.setItem(LANGUAGE_STORAGE_KEY, languageCode);
    await i18n.changeLanguage(languageCode);
    setScreen('home');
  };

  const isOnboardingScreen = screen === 'onboarding';

  return (
    <SafeAreaProvider>
      <StatusBar
        barStyle={isOnboardingScreen ? 'dark-content' : 'light-content'}
        backgroundColor={isOnboardingScreen ? '#FBFCFB' : '#0B3D2E'}
      />
      {screen === 'onboarding' && (
        <OnboardingScreen onFinish={() => setScreen('language')} />
      )}
      {screen === 'language' && (
        <LanguageScreen onContinue={handleLanguageSelected} />
      )}
      {screen === 'home' && <HomeScreen />}
    </SafeAreaProvider>
  );
}

export default App;
