import React, { useEffect, useState } from 'react';
import {
  BackHandler,
  StatusBar,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { selecionarHorta } from './src/actions';
import { useStore } from './src/flux';
import {
  CriarHortaScreen,
  HortasScreen,
  PlantasHortaPlaceholderScreen,
} from './src/screens';
import { getHortaSelecionada, HortaStore } from './src/stores';

function AppContent() {
  const isDarkMode = useColorScheme() === 'dark';
  const hortaState = useStore(HortaStore);
  const hortaSelecionada = getHortaSelecionada(hortaState);
  const [aCriarHorta, setACriarHorta] = useState(false);

  useEffect(() => {
    if (!hortaSelecionada && !aCriarHorta) {
      return undefined;
    }

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (aCriarHorta) {
          setACriarHorta(false);
          return true;
        }
        selecionarHorta(null);
        return true;
      },
    );

    return () => subscription.remove();
  }, [hortaSelecionada, aCriarHorta]);

  let conteudo = <HortasScreen onCriarHorta={() => setACriarHorta(true)} />;
  if (aCriarHorta) {
    conteudo = (
      <CriarHortaScreen
        onCancelar={() => setACriarHorta(false)}
        onConcluir={() => setACriarHorta(false)}
      />
    );
  } else if (hortaSelecionada) {
    conteudo = <PlantasHortaPlaceholderScreen horta={hortaSelecionada} />;
  }

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        isDarkMode ? styles.safeAreaDark : styles.safeAreaLight,
      ]}>
      {conteudo}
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
