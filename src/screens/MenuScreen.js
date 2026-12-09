import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BotaoAcao } from '../components';

const COR_FUNDO = '#000000';
const COR_TEXTO = '#FFFFFF';

export function MenuScreen({ onAbrirHortas, onAbrirAvisos }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>PlantKeep</Text>

      <View style={styles.botoes}>
        <BotaoAcao
          titulo="Ver hortas"
          onPress={onAbrirHortas}
          desativado={false}
        />
        <BotaoAcao
          titulo="Ver avisos meteorológicos"
          onPress={onAbrirAvisos}
          desativado={false}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    backgroundColor: COR_FUNDO,
  },
  titulo: {
    color: COR_TEXTO,
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 32,
  },
  botoes: {
    alignSelf: 'stretch',
    gap: 12,
  },
});
