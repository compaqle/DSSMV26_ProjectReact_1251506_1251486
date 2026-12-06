import React, { useEffect } from 'react';
import { BackHandler, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { selecionarHorta } from './src/actions';
import { selectHortaSelecionada } from './src/reducers';
import {
  HortasScreen,
  PlantasHortaPlaceholderScreen,
} from './src/screens';
import store from './src/store';

function AppContent() {
  const dispatch = useDispatch();
  const hortaSelecionada = useSelector(selectHortaSelecionada);

  useEffect(() => {
    if (!hortaSelecionada) {
      return undefined;
    }

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        dispatch(selecionarHorta(null));
        return true;
      },
    );

    return () => subscription.remove();
  }, [dispatch, hortaSelecionada]);

  return (
    <SafeAreaView style={styles.safeArea}>
      {hortaSelecionada ? (
        <PlantasHortaPlaceholderScreen horta={hortaSelecionada} />
      ) : (
        <HortasScreen />
      )}
    </SafeAreaView>
  );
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
