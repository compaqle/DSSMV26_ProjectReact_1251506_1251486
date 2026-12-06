import React, { useEffect } from 'react';
import { BackHandler, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { fecharCriarHorta, selecionarHorta } from './src/actions';
import { selectHortaSelecionada } from './src/reducers';
import {
  CriarHortaScreen,
  HortasScreen,
  PlantasHortaPlaceholderScreen,
} from './src/screens';
import store from './src/store';

function AppContent() {
  const dispatch = useDispatch();
  const aCriarHorta = useSelector(state => state.horta.aCriarHorta);
  const hortaSelecionada = useSelector(selectHortaSelecionada);

  useEffect(() => {
    if (!hortaSelecionada && !aCriarHorta) {
      return undefined;
    }

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (aCriarHorta) {
          dispatch(fecharCriarHorta());
          return true;
        }
        dispatch(selecionarHorta(null));
        return true;
      },
    );

    return () => subscription.remove();
  }, [dispatch, hortaSelecionada, aCriarHorta]);

  let conteudo = <HortasScreen />;
  if (aCriarHorta) {
    conteudo = <CriarHortaScreen />;
  } else if (hortaSelecionada) {
    conteudo = <PlantasHortaPlaceholderScreen horta={hortaSelecionada} />;
  }

  return <SafeAreaView style={styles.safeArea}>{conteudo}</SafeAreaView>;
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />
        <AppContent />
      </SafeAreaProvider>
    </Provider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F8F4',
  },
});
