import React, { useEffect } from 'react';
import {
  BackHandler,
  StatusBar,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { selecionarHorta } from './src/actions';
import { useStore } from './src/flux';
import { HortasScreen, PlantasHortaPlaceholderScreen } from './src/screens';
import { getHortaSelecionada, HortaStore } from './src/stores';

function AppContent() {
  const isDarkMode = useColorScheme() === 'dark';
  const hortaState = useStore(HortaStore);
  const hortaSelecionada = getHortaSelecionada(hortaState);

  useEffect(() => {
    if (!hortaSelecionada) {
      return undefined;
    }

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        selecionarHorta(null);
        return true;
      },
    );

    return () => subscription.remove();
  }, [hortaSelecionada]);

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        isDarkMode ? styles.safeAreaDark : styles.safeAreaLight,
      ]}>
      {hortaSelecionada ? (
        <PlantasHortaPlaceholderScreen horta={hortaSelecionada} />
      ) : (
        <HortasScreen />
      )}
    </SafeAreaView>
  );
}

export default function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  safeAreaLight: {
    backgroundColor: '#F4F8F4',
  },
  safeAreaDark: {
    backgroundColor: '#101612',
  },
});
