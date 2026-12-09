import React, { useEffect, useState } from 'react';
import { BackHandler, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { selecionarHorta } from './src/actions';
import { useStore } from './src/flux';
import {
  CriarHortaScreen,
  HortasScreen,
  PlantasHortaPlaceholderScreen,
} from './src/screens';
import { getHortaSelecionada, HortaStore } from './src/stores';

const COR_FUNDO = '#000000';

function AppContent() {
  const hortaState = useStore(HortaStore);
  const hortaSelecionada = getHortaSelecionada(hortaState);
  const [aCriarHorta, setACriarHorta] = useState(false);

  useEffect(
    function tratarBotaoFisico() {
      if (!hortaSelecionada && !aCriarHorta) {
        return undefined;
      }

      function voltarAtras() {
        if (aCriarHorta) {
          setACriarHorta(false);
          return true;
        }

        selecionarHorta(null);
        return true;
      }

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        voltarAtras,
      );

      return function cancelarSubscricao() {
        subscription.remove();
      };
    },
    [hortaSelecionada, aCriarHorta],
  );

  function abrirCriarHorta() {
    setACriarHorta(true);
  }

  function fecharCriarHorta() {
    setACriarHorta(false);
  }

  let conteudo = <HortasScreen onCriarHorta={abrirCriarHorta} />;

  if (aCriarHorta) {
    conteudo = (
      <CriarHortaScreen
        onCancelar={fecharCriarHorta}
        onConcluir={fecharCriarHorta}
      />
    );
  } else if (hortaSelecionada) {
    conteudo = <PlantasHortaPlaceholderScreen horta={hortaSelecionada} />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={COR_FUNDO} />
      {conteudo}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COR_FUNDO,
  },
});
