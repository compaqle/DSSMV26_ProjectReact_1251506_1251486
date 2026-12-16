import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CabecalhoEcra } from '../components';

const COR_FUNDO = '#000000';
const COR_TEXTO = '#FFFFFF';

export function AvisosScreen(props) {
  return (
    <View style={styles.container}>
      <CabecalhoEcra
        titulo="Avisos Meteorológicos"
        onVoltar={props.onVoltar}
      />

      <Text style={styles.estado}>Ainda não há avisos calculados.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: COR_FUNDO,
  },
  estado: {
    color: COR_TEXTO,
    fontSize: 15,
  },
});
