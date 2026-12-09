import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BotaoVoltar } from '../components';

const COR_FUNDO = '#000000';
const COR_TEXTO = '#FFFFFF';

export function AvisosScreen({ onVoltar }) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <BotaoVoltar onPress={onVoltar} />
        <Text style={styles.titulo}>Avisos Meteorológicos</Text>
      </View>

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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  titulo: {
    color: COR_TEXTO,
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 12,
  },
  estado: {
    color: COR_TEXTO,
    fontSize: 15,
  },
});
