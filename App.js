import React, { useEffect, useState } from 'react';
import { BackHandler, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { selecionarHorta, selecionarPlanta } from './src/actions';
import { useStore } from './src/flux';
import {
  AvisosScreen,
  CriarHortaScreen,
  CriarPlantaScreen,
  DetalhePlantaScreen,
  DiarioPlantaScreen,
  HortasScreen,
  MenuScreen,
  PlantasHortaPlaceholderScreen,
} from './src/screens';
import {
  getHortaSelecionada,
  getPlantaSelecionada,
  getStores,
  iniciarStores,
} from './src/stores';

const COR_FUNDO = '#000000';

const ECRAS = Object.freeze({
  MENU: 'MENU',
  HORTAS: 'HORTAS',
  CRIAR_HORTA: 'CRIAR_HORTA',
  PLANTAS: 'PLANTAS',
  CRIAR_PLANTA: 'CRIAR_PLANTA',
  DETALHE_PLANTA: 'DETALHE_PLANTA',
  DIARIO_PLANTA: 'DIARIO_PLANTA',
  AVISOS: 'AVISOS',
});

iniciarStores();

function navegarParaTras(ecraAtual, setEcra) {
  if (ecraAtual === ECRAS.DIARIO_PLANTA) {
    setEcra(ECRAS.DETALHE_PLANTA);
    return true;
  }

  if (ecraAtual === ECRAS.DETALHE_PLANTA) {
    selecionarPlanta(null);
    setEcra(ECRAS.PLANTAS);
    return true;
  }

  if (ecraAtual === ECRAS.PLANTAS) {
    selecionarPlanta(null);
    selecionarHorta(null);
    setEcra(ECRAS.HORTAS);
    return true;
  }

  if (ecraAtual === ECRAS.CRIAR_HORTA) {
    setEcra(ECRAS.HORTAS);
    return true;
  }

  if (ecraAtual === ECRAS.CRIAR_PLANTA) {
    setEcra(ECRAS.PLANTAS);
    return true;
  }

  setEcra(ECRAS.MENU);
  return true;
}

function AppContent() {
  const hortaState = useStore(getStores().horta);
  const plantaState = useStore(getStores().planta);
  const hortaSelecionada = getHortaSelecionada(hortaState);
  const plantaSelecionada = getPlantaSelecionada(plantaState);
  const [ecra, setEcra] = useState(ECRAS.MENU);

  function voltarAtras() {
    return navegarParaTras(ecra, setEcra);
  }

  useEffect(
    function tratarBotaoFisico() {
      if (ecra === ECRAS.MENU) {
        return undefined;
      }

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        function aoPremirBotaoFisico() {
          return navegarParaTras(ecra, setEcra);
        },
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

  function abrirCriarPlanta() {
    setEcra(ECRAS.CRIAR_PLANTA);
  }

  function voltarAPlantas() {
    setEcra(ECRAS.PLANTAS);
  }

  function abrirDetalhePlanta() {
    setEcra(ECRAS.DETALHE_PLANTA);
  }

  function abrirDiarioPlanta() {
    setEcra(ECRAS.DIARIO_PLANTA);
  }

  function aoApagarPlanta() {
    selecionarPlanta(null);
    setEcra(ECRAS.PLANTAS);
  }

  function abrirAvisos() {
    setEcra(ECRAS.AVISOS);
  }

  let conteudo = null;

  if (ecra === ECRAS.MENU) {
    conteudo = (
      <MenuScreen onAbrirHortas={abrirHortas} onAbrirAvisos={abrirAvisos} />
    );
  } else if (ecra === ECRAS.AVISOS) {
    conteudo = <AvisosScreen onVoltar={voltarAtras} />;
  } else if (ecra === ECRAS.CRIAR_HORTA) {
    conteudo = (
      <CriarHortaScreen onCancelar={voltarAtras} onConcluir={voltarAtras} />
    );
  } else if (ecra === ECRAS.PLANTAS && hortaSelecionada !== null) {
    conteudo = (
      <PlantasHortaPlaceholderScreen
        horta={hortaSelecionada}
        onCriarPlanta={abrirCriarPlanta}
        onAbrirPlanta={abrirDetalhePlanta}
        onVoltar={voltarAtras}
      />
    );
  } else if (ecra === ECRAS.DIARIO_PLANTA && plantaSelecionada !== null) {
    conteudo = (
      <DiarioPlantaScreen
        planta={plantaSelecionada}
        onVoltar={voltarAtras}
      />
    );
  } else if (ecra === ECRAS.DETALHE_PLANTA && plantaSelecionada !== null) {
    conteudo = (
      <DetalhePlantaScreen
        planta={plantaSelecionada}
        onVoltar={voltarAtras}
        onApagada={aoApagarPlanta}
        onAbrirDiario={abrirDiarioPlanta}
      />
    );
  } else if (ecra === ECRAS.DETALHE_PLANTA && hortaSelecionada !== null) {
    conteudo = (
      <PlantasHortaPlaceholderScreen
        horta={hortaSelecionada}
        onCriarPlanta={abrirCriarPlanta}
        onAbrirPlanta={abrirDetalhePlanta}
        onVoltar={voltarAtras}
      />
    );
  } else if (ecra === ECRAS.CRIAR_PLANTA && hortaSelecionada !== null) {
    conteudo = (
      <CriarPlantaScreen
        horta={hortaSelecionada}
        onCancelar={voltarAPlantas}
        onConcluir={voltarAPlantas}
      />
    );
  } else {
    conteudo = (
      <HortasScreen
        onCriarHorta={abrirCriarHorta}
        onAbrirHorta={abrirPlantas}
        onVoltar={voltarAtras}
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
