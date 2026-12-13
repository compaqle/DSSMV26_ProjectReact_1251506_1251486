import React, { useEffect, useState } from 'react';
import { BackHandler, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { selecionarHorta } from './src/actions';
import { useStore } from './src/flux';
import {
  AvisosScreen,
  CriarHortaScreen,
  HortasScreen,
  MenuScreen,
  PlantasHortaPlaceholderScreen,
} from './src/screens';
import { getStores, getHortaSelecionada, iniciarStores } from './src/stores';

const COR_FUNDO = '#000000';

const ECRAS = Object.freeze({
  MENU: 'MENU',
  HORTAS: 'HORTAS',
  CRIAR_HORTA: 'CRIAR_HORTA',
  PLANTAS: 'PLANTAS',
  AVISOS: 'AVISOS',
});

function AppContent() {
  iniciarStores();
  const hortaState = useStore(getStores().horta);
  const hortaSelecionada = getHortaSelecionada(hortaState);
  const [ecra, setEcra] = useState(ECRAS.MENU);

  useEffect(
    function tratarBotaoFisico() {
      if (ecra === ECRAS.MENU) {
        return undefined;
      }

      function voltarAtras() {
        if (ecra === ECRAS.PLANTAS) {
          selecionarHorta(null);
          setEcra(ECRAS.HORTAS);
          return true;
        }

        if (ecra === ECRAS.CRIAR_HORTA) {
          setEcra(ECRAS.HORTAS);
          return true;
        }

        setEcra(ECRAS.MENU);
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
    [ecra],
  );

  function abrirHortas() {
    setEcra(ECRAS.HORTAS);
  }

  function abrirCriarHorta() {
    setEcra(ECRAS.CRIAR_HORTA);
  }

  function abrirPlantas() {
    setEcra(ECRAS.PLANTAS);
  }

  function abrirAvisos() {
    setEcra(ECRAS.AVISOS);
  }

  function abrirMenu() {
    setEcra(ECRAS.MENU);
  }

  function voltarAHortas() {
    selecionarHorta(null);
    setEcra(ECRAS.HORTAS);
  }

  let conteudo = null;

  if (ecra === ECRAS.MENU) {
    conteudo = (
      <MenuScreen onAbrirHortas={abrirHortas} onAbrirAvisos={abrirAvisos} />
    );
  } else if (ecra === ECRAS.AVISOS) {
    conteudo = <AvisosScreen onVoltar={abrirMenu} />;
  } else if (ecra === ECRAS.CRIAR_HORTA) {
    conteudo = (
      <CriarHortaScreen onCancelar={voltarAHortas} onConcluir={voltarAHortas} />
    );
  } else if (ecra === ECRAS.PLANTAS && hortaSelecionada !== null) {
    conteudo = (
      <PlantasHortaPlaceholderScreen
        horta={hortaSelecionada}
        onVoltar={voltarAHortas}
      />
    );
  } else {
    conteudo = (
      <HortasScreen
        onCriarHorta={abrirCriarHorta}
        onAbrirHorta={abrirPlantas}
        onVoltar={abrirMenu}
      />
    );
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
